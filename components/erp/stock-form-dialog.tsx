"use client";

import { useEffect, useMemo, useState } from "react";
import { toast } from "sonner";

import { Button } from "@/components/ui/button";
import { Dialog, DialogContent, DialogDescription, DialogFooter, DialogHeader, DialogTitle } from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import type { InventoryItem, Product, Warehouse } from "@/lib/types";

type StockFormDialogProps = {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  stockItem?: InventoryItem | null;
  products: Product[];
  warehouses: Warehouse[];
  onSaved: () => Promise<void> | void;
};

const initialForm = {
  productId: "",
  warehouseId: "",
  stockQuantity: "",
  reorderLevel: "",
};

export function StockFormDialog({ open, onOpenChange, stockItem, products, warehouses, onSaved }: StockFormDialogProps) {
  const [form, setForm] = useState(initialForm);
  const [isSaving, setIsSaving] = useState(false);
  const mode = useMemo(() => (stockItem ? "edit" : "create"), [stockItem]);

  useEffect(() => {
    if (!open) {
      return;
    }

    if (stockItem) {
      setForm({
        productId: stockItem.productId,
        warehouseId: stockItem.warehouseId,
        stockQuantity: String(stockItem.stockQuantity),
        reorderLevel: String(stockItem.reorderLevel),
      });
      return;
    }

    setForm({
      productId: products[0]?.id ?? "",
      warehouseId: warehouses[0]?.id ?? "",
      stockQuantity: "",
      reorderLevel: "50",
    });
  }, [open, stockItem, products, warehouses]);

  async function handleSubmit() {
    if (!form.productId || !form.warehouseId || !form.stockQuantity || !form.reorderLevel) {
      toast.error("Complete all fields", {
        description: "Product, warehouse, stock quantity, and reorder level are required.",
      });
      return;
    }

    setIsSaving(true);

    try {
      const endpoint = stockItem ? `/api/inventory/${stockItem.id}` : "/api/inventory";
      const method = stockItem ? "PATCH" : "POST";
      const response = await fetch(endpoint, {
        method,
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          productId: form.productId,
          warehouseId: form.warehouseId,
          stockQuantity: Number(form.stockQuantity),
          reorderLevel: Number(form.reorderLevel),
        }),
      });

      const payload = await response.json();

      if (!response.ok) {
        throw new Error(payload.error ?? "Unable to save stock record.");
      }

      await onSaved();

      toast.success(stockItem ? "Stock updated" : "Stock record created", {
        description: `${payload.data.productName} is synced for ${payload.data.warehouseName}.`,
      });

      onOpenChange(false);
      setForm(initialForm);
    } catch (error) {
      toast.error("Stock record not saved", {
        description: error instanceof Error ? error.message : "Unable to save stock record.",
      });
    } finally {
      setIsSaving(false);
    }
  }

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="border-slate-200 bg-white text-slate-900">
        <DialogHeader>
          <DialogTitle>{mode === "edit" ? "Update Stock" : "Add Stock"}</DialogTitle>
          <DialogDescription className="text-slate-500">
            Create new inventory records, adjust stock quantity, and tune reorder settings by warehouse.
          </DialogDescription>
        </DialogHeader>
        <div className="grid gap-4 py-2">
          <div className="grid gap-4 md:grid-cols-2">
            <Select value={form.productId} onValueChange={(value) => setForm((current) => ({ ...current, productId: value ?? "" }))}>
              <SelectTrigger className="border-slate-200 bg-white">
                <SelectValue placeholder="Product" />
              </SelectTrigger>
              <SelectContent>
                {products.map((product) => (
                  <SelectItem key={product.id} value={product.id}>
                    {product.name}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
            <Select value={form.warehouseId} onValueChange={(value) => setForm((current) => ({ ...current, warehouseId: value ?? "" }))}>
              <SelectTrigger className="border-slate-200 bg-white">
                <SelectValue placeholder="Warehouse" />
              </SelectTrigger>
              <SelectContent>
                {warehouses.map((warehouse) => (
                  <SelectItem key={warehouse.id} value={warehouse.id}>
                    {warehouse.name}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>
          <div className="grid gap-4 md:grid-cols-2">
            <Input placeholder="Stock quantity" type="number" value={form.stockQuantity} onChange={(event) => setForm((current) => ({ ...current, stockQuantity: event.target.value }))} className="border-slate-200 bg-white" />
            <Input placeholder="Reorder level" type="number" value={form.reorderLevel} onChange={(event) => setForm((current) => ({ ...current, reorderLevel: event.target.value }))} className="border-slate-200 bg-white" />
          </div>
        </div>
        <DialogFooter>
          <Button variant="outline" className="border-slate-200 bg-white text-slate-700 hover:bg-slate-100" onClick={() => onOpenChange(false)} disabled={isSaving}>
            Cancel
          </Button>
          <Button className="bg-blue-600 text-white hover:bg-blue-700" onClick={handleSubmit} disabled={isSaving}>
            {isSaving ? "Saving..." : mode === "edit" ? "Save Changes" : "Save Stock"}
          </Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
}

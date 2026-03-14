"use client";

import { useEffect, useState } from "react";
import { toast } from "sonner";

import { Button } from "@/components/ui/button";
import { Dialog, DialogContent, DialogDescription, DialogFooter, DialogHeader, DialogTitle } from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import type { Product, Warehouse } from "@/lib/types";

type TransferStockDialogProps = {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  products: Product[];
  warehouses: Warehouse[];
  onTransferred: () => Promise<void> | void;
};

export function TransferStockDialog({ open, onOpenChange, products, warehouses, onTransferred }: TransferStockDialogProps) {
  const [productId, setProductId] = useState("");
  const [fromWarehouseId, setFromWarehouseId] = useState("");
  const [toWarehouseId, setToWarehouseId] = useState("");
  const [quantity, setQuantity] = useState("");
  const [isSaving, setIsSaving] = useState(false);

  useEffect(() => {
    if (!open) {
      return;
    }

    setProductId(products[0]?.id ?? "");
    setFromWarehouseId(warehouses[0]?.id ?? "");
    setToWarehouseId(warehouses[1]?.id ?? warehouses[0]?.id ?? "");
    setQuantity("");
  }, [open, products, warehouses]);

  async function handleSubmit() {
    if (!productId || !fromWarehouseId || !toWarehouseId || !quantity) {
      toast.error("Complete all fields", {
        description: "Product, source warehouse, destination warehouse, and quantity are required.",
      });
      return;
    }

    setIsSaving(true);

    try {
      const response = await fetch("/api/inventory/transfer", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          productId,
          fromWarehouseId,
          toWarehouseId,
          quantity: Number(quantity),
        }),
      });

      const payload = await response.json();

      if (!response.ok) {
        throw new Error(payload.error ?? "Unable to transfer stock.");
      }

      await onTransferred();

      toast.success("Stock transferred", {
        description: `${payload.data.transferred} units have been moved between warehouses.`,
      });

      onOpenChange(false);
    } catch (error) {
      toast.error("Transfer failed", {
        description: error instanceof Error ? error.message : "Unable to transfer stock.",
      });
    } finally {
      setIsSaving(false);
    }
  }

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="border-slate-200 bg-white text-slate-900">
        <DialogHeader>
          <DialogTitle>Transfer Stock</DialogTitle>
          <DialogDescription className="text-slate-500">
            Move stock between warehouses and keep inventory balances aligned instantly.
          </DialogDescription>
        </DialogHeader>
        <div className="grid gap-4 py-2">
          <Select value={productId} onValueChange={(value) => setProductId(value ?? "")}>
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
          <div className="grid gap-4 md:grid-cols-2">
            <Select value={fromWarehouseId} onValueChange={(value) => setFromWarehouseId(value ?? "")}>
              <SelectTrigger className="border-slate-200 bg-white">
                <SelectValue placeholder="From warehouse" />
              </SelectTrigger>
              <SelectContent>
                {warehouses.map((warehouse) => (
                  <SelectItem key={warehouse.id} value={warehouse.id}>
                    {warehouse.name}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
            <Select value={toWarehouseId} onValueChange={(value) => setToWarehouseId(value ?? "")}>
              <SelectTrigger className="border-slate-200 bg-white">
                <SelectValue placeholder="To warehouse" />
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
          <Input placeholder="Quantity" type="number" value={quantity} onChange={(event) => setQuantity(event.target.value)} className="border-slate-200 bg-white" />
        </div>
        <DialogFooter>
          <Button variant="outline" className="border-slate-200 bg-white text-slate-700 hover:bg-slate-100" onClick={() => onOpenChange(false)} disabled={isSaving}>
            Cancel
          </Button>
          <Button className="bg-blue-600 text-white hover:bg-blue-700" onClick={handleSubmit} disabled={isSaving}>
            {isSaving ? "Transferring..." : "Transfer Stock"}
          </Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
}

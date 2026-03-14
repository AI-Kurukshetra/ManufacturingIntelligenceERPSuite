"use client";

import { useEffect, useMemo, useState } from "react";
import { toast } from "sonner";

import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import type { Product, Warehouse } from "@/lib/types";

type AddProductDialogProps = {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  product?: Product | null;
  warehouses: Warehouse[];
  onSaved: (product: Product, mode: "create" | "edit") => void | Promise<void>;
};

const initialForm = {
  name: "",
  sku: "",
  unitCost: "",
  category: "",
  warehouseId: "",
};

export function AddProductDialog({ open, onOpenChange, product, warehouses, onSaved }: AddProductDialogProps) {
  const [form, setForm] = useState(initialForm);
  const [isSaving, setIsSaving] = useState(false);

  const mode = useMemo(() => (product ? "edit" : "create"), [product]);

  useEffect(() => {
    if (!open) {
      return;
    }

    if (product) {
      setForm({
        name: product.name,
        sku: product.sku,
        unitCost: String(product.unitCost),
        category: product.category,
        warehouseId: product.warehouseId,
      });
      return;
    }

    setForm({
      ...initialForm,
      warehouseId: warehouses[0]?.id ?? "",
    });
  }, [open, product, warehouses]);

  async function handleSubmit() {
    if (!form.name || !form.sku || !form.unitCost || !form.category || !form.warehouseId) {
      toast.error("Complete all fields", {
        description: "Product name, SKU, category, default warehouse, and unit cost are required.",
      });
      return;
    }

    setIsSaving(true);

    try {
      const endpoint = mode === "edit" && product ? `/api/products/${product.id}` : "/api/products";
      const method = mode === "edit" ? "PATCH" : "POST";

      const response = await fetch(endpoint, {
        method,
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          name: form.name,
          sku: form.sku,
          category: form.category,
          warehouseId: form.warehouseId,
          unitCost: Number(form.unitCost),
        }),
      });

      const payload = await response.json();

      if (!response.ok) {
        throw new Error(payload.error ?? "Unable to save product.");
      }

      await onSaved(payload.data, mode);

      toast.success(mode === "edit" ? "Product updated" : "Product created", {
        description:
          mode === "edit"
            ? `${payload.data.name} has been updated in Product Master.`
            : `${payload.data.name} is now available in Product Master.`,
      });

      onOpenChange(false);
      setForm(initialForm);
    } catch (error) {
      toast.error("Product not saved", {
        description: error instanceof Error ? error.message : "Unable to save product.",
      });
    } finally {
      setIsSaving(false);
    }
  }

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="border-slate-200 bg-white text-slate-900">
        <DialogHeader>
          <DialogTitle>{mode === "edit" ? "Edit Product" : "Add Product"}</DialogTitle>
          <DialogDescription className="text-slate-500">
            {mode === "edit"
              ? "Update this product and refresh Product Master immediately."
              : "Create a new product and add an initial stock record in the selected warehouse."}
          </DialogDescription>
        </DialogHeader>
        <div className="grid gap-4 py-2">
          <Input
            placeholder="Product name"
            value={form.name}
            onChange={(event) => setForm((current) => ({ ...current, name: event.target.value }))}
            className="border-slate-200 bg-white"
          />
          <div className="grid gap-4 md:grid-cols-2">
            <Input
              placeholder="SKU"
              value={form.sku}
              onChange={(event) => setForm((current) => ({ ...current, sku: event.target.value }))}
              className="border-slate-200 bg-white"
            />
            <Input
              placeholder="Unit cost"
              type="number"
              value={form.unitCost}
              onChange={(event) => setForm((current) => ({ ...current, unitCost: event.target.value }))}
              className="border-slate-200 bg-white"
            />
          </div>
          <div className="grid gap-4 md:grid-cols-2">
            <Select value={form.category} onValueChange={(value) => setForm((current) => ({ ...current, category: value ?? "" }))}>
              <SelectTrigger className="border-slate-200 bg-white">
                <SelectValue placeholder="Category" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="Automation">Automation</SelectItem>
                <SelectItem value="Electronics">Electronics</SelectItem>
                <SelectItem value="Assemblies">Assemblies</SelectItem>
                <SelectItem value="Packaging">Packaging</SelectItem>
              </SelectContent>
            </Select>
            <Select value={form.warehouseId} onValueChange={(value) => setForm((current) => ({ ...current, warehouseId: value ?? "" }))}>
              <SelectTrigger className="border-slate-200 bg-white">
                <SelectValue placeholder="Default warehouse" />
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
        </div>
        <DialogFooter>
          <Button
            variant="outline"
            className="border-slate-200 bg-white text-slate-700 hover:bg-slate-100"
            onClick={() => onOpenChange(false)}
            disabled={isSaving}
          >
            Cancel
          </Button>
          <Button className="bg-blue-600 text-white hover:bg-blue-700" onClick={handleSubmit} disabled={isSaving}>
            {isSaving ? "Saving..." : mode === "edit" ? "Save Changes" : "Save Product"}
          </Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
}

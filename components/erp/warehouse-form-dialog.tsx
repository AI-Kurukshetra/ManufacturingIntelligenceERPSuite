"use client";

import { useEffect, useMemo, useState } from "react";
import { toast } from "sonner";

import { Button } from "@/components/ui/button";
import { Dialog, DialogContent, DialogDescription, DialogFooter, DialogHeader, DialogTitle } from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";
import type { Warehouse } from "@/lib/types";

type WarehouseFormDialogProps = {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  warehouse?: Warehouse | null;
  onSaved: () => Promise<void> | void;
};

const initialForm = {
  name: "",
  city: "",
  capacity: "",
  managerName: "",
};

export function WarehouseFormDialog({ open, onOpenChange, warehouse, onSaved }: WarehouseFormDialogProps) {
  const [form, setForm] = useState(initialForm);
  const [isSaving, setIsSaving] = useState(false);
  const mode = useMemo(() => (warehouse ? "edit" : "create"), [warehouse]);

  useEffect(() => {
    if (!open) {
      return;
    }

    if (warehouse) {
      setForm({
        name: warehouse.name,
        city: warehouse.city,
        capacity: String(warehouse.capacity),
        managerName: warehouse.managerName,
      });
      return;
    }

    setForm(initialForm);
  }, [open, warehouse]);

  async function handleSubmit() {
    if (!form.name || !form.city || !form.capacity || !form.managerName) {
      toast.error("Complete all fields", {
        description: "Warehouse name, city, capacity, and manager are required.",
      });
      return;
    }

    setIsSaving(true);

    try {
      const endpoint = warehouse ? `/api/warehouses/${warehouse.id}` : "/api/warehouses";
      const method = warehouse ? "PATCH" : "POST";
      const response = await fetch(endpoint, {
        method,
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          name: form.name,
          city: form.city,
          capacity: Number(form.capacity),
          managerName: form.managerName,
        }),
      });

      const payload = await response.json();

      if (!response.ok) {
        throw new Error(payload.error ?? "Unable to save warehouse.");
      }

      await onSaved();

      toast.success(warehouse ? "Warehouse updated" : "Warehouse created", {
        description: `${payload.data.name} is now available in the warehouse network.`,
      });

      onOpenChange(false);
      setForm(initialForm);
    } catch (error) {
      toast.error("Warehouse not saved", {
        description: error instanceof Error ? error.message : "Unable to save warehouse.",
      });
    } finally {
      setIsSaving(false);
    }
  }

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="border-slate-200 bg-white text-slate-900">
        <DialogHeader>
          <DialogTitle>{mode === "edit" ? "Edit Warehouse" : "Add Warehouse"}</DialogTitle>
          <DialogDescription className="text-slate-500">
            Create or update warehouse capacity and management details for the inventory network.
          </DialogDescription>
        </DialogHeader>
        <div className="grid gap-4 py-2">
          <Input placeholder="Warehouse name" value={form.name} onChange={(event) => setForm((current) => ({ ...current, name: event.target.value }))} className="border-slate-200 bg-white" />
          <div className="grid gap-4 md:grid-cols-2">
            <Input placeholder="City" value={form.city} onChange={(event) => setForm((current) => ({ ...current, city: event.target.value }))} className="border-slate-200 bg-white" />
            <Input placeholder="Capacity" type="number" value={form.capacity} onChange={(event) => setForm((current) => ({ ...current, capacity: event.target.value }))} className="border-slate-200 bg-white" />
          </div>
          <Input placeholder="Manager name" value={form.managerName} onChange={(event) => setForm((current) => ({ ...current, managerName: event.target.value }))} className="border-slate-200 bg-white" />
        </div>
        <DialogFooter>
          <Button variant="outline" className="border-slate-200 bg-white text-slate-700 hover:bg-slate-100" onClick={() => onOpenChange(false)} disabled={isSaving}>
            Cancel
          </Button>
          <Button className="bg-blue-600 text-white hover:bg-blue-700" onClick={handleSubmit} disabled={isSaving}>
            {isSaving ? "Saving..." : mode === "edit" ? "Save Changes" : "Save Warehouse"}
          </Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
}

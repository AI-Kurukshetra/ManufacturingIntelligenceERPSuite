"use client";

import { useEffect, useMemo, useState } from "react";
import { Pencil, Plus, Search, Trash2 } from "lucide-react";

import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import type { Warehouse } from "@/lib/types";
import { cn } from "@/lib/utils";

type WarehouseGridProps = {
  warehouses: Warehouse[];
  onAdd: () => void;
  onEdit: (warehouseId: string) => void;
  onDelete: (warehouseId: string) => void;
};

const PAGE_SIZE = 8;

export function WarehouseGrid({ warehouses, onAdd, onEdit, onDelete }: WarehouseGridProps) {
  const [page, setPage] = useState(1);
  const [query, setQuery] = useState("");

  const filteredWarehouses = useMemo(() => {
    const normalizedQuery = query.trim().toLowerCase();

    if (!normalizedQuery) {
      return warehouses;
    }

    return warehouses.filter((warehouse) =>
      [warehouse.name, warehouse.city, warehouse.managerName].some((value) =>
        value.toLowerCase().includes(normalizedQuery)
      )
    );
  }, [query, warehouses]);

  const totalPages = Math.max(1, Math.ceil(filteredWarehouses.length / PAGE_SIZE));

  useEffect(() => {
    setPage((current) => Math.min(current, totalPages));
  }, [totalPages]);

  const pagedWarehouses = useMemo(() => {
    const start = (page - 1) * PAGE_SIZE;
    return filteredWarehouses.slice(start, start + PAGE_SIZE);
  }, [filteredWarehouses, page]);

  return (
    <Card className="w-full max-w-none border-slate-200 bg-white text-slate-900 shadow-lg shadow-slate-200/60">
      <CardHeader className="space-y-4">
        <div className="flex flex-col gap-3 xl:flex-row xl:items-center xl:justify-between">
          <div className="space-y-1">
            <CardTitle>Warehouses</CardTitle>
            <CardDescription className="text-slate-500">
              Manage warehouse footprint, capacity, and operating ownership from one place.
            </CardDescription>
          </div>
          <div className="flex flex-col gap-3 sm:flex-row">
            <div className="relative w-full sm:w-72">
              <Search className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400" />
              <Input value={query} onChange={(event) => setQuery(event.target.value)} placeholder="Search warehouses..." className="border-slate-200 bg-white pl-9" />
            </div>
            <Button className="bg-blue-600 text-white hover:bg-blue-700" onClick={onAdd}>
              <Plus className="mr-2 h-4 w-4" />
              Add Warehouse
            </Button>
          </div>
        </div>
      </CardHeader>
      <CardContent>
        <div className="overflow-hidden rounded-2xl border border-slate-200 bg-white">
          <div className="max-h-[540px] overflow-auto">
            <Table className="min-w-full">
              <TableHeader className="sticky top-0 z-10 bg-white/95 backdrop-blur [&_tr]:border-slate-200">
                <TableRow className="border-slate-200 hover:bg-transparent">
                  <TableHead className="bg-white/95 text-xs uppercase tracking-[0.18em] text-slate-500">Name</TableHead>
                  <TableHead className="bg-white/95 text-xs uppercase tracking-[0.18em] text-slate-500">City</TableHead>
                  <TableHead className="bg-white/95 text-xs uppercase tracking-[0.18em] text-slate-500">Capacity</TableHead>
                  <TableHead className="bg-white/95 text-xs uppercase tracking-[0.18em] text-slate-500">Manager</TableHead>
                  <TableHead className="bg-white/95 text-right text-xs uppercase tracking-[0.18em] text-slate-500">Actions</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {pagedWarehouses.map((warehouse, index) => (
                  <TableRow key={warehouse.id} className={cn("border-slate-200 transition-all duration-200 hover:bg-slate-50", index % 2 === 0 ? "bg-slate-50/60" : "bg-white")}>
                    <TableCell className="font-medium text-slate-900">{warehouse.name}</TableCell>
                    <TableCell className="text-slate-600">{warehouse.city}</TableCell>
                    <TableCell className="text-slate-600">{warehouse.capacity.toLocaleString()}</TableCell>
                    <TableCell className="text-slate-600">{warehouse.managerName}</TableCell>
                    <TableCell className="text-right">
                      <div className="flex justify-end gap-2">
                        <Button type="button" variant="ghost" size="icon-sm" className="border border-slate-200 bg-white text-slate-600 hover:bg-slate-100" onClick={() => onEdit(warehouse.id)}>
                          <Pencil className="h-4 w-4" />
                        </Button>
                        <Button type="button" variant="ghost" size="icon-sm" className="border border-slate-200 bg-white text-rose-600 hover:bg-rose-50" onClick={() => onDelete(warehouse.id)}>
                          <Trash2 className="h-4 w-4" />
                        </Button>
                      </div>
                    </TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          </div>
        </div>
      </CardContent>
      <CardFooter className="flex flex-col gap-3 border-slate-200 bg-slate-50 sm:flex-row sm:items-center sm:justify-between">
        <p className="text-sm text-slate-500">
          Showing {filteredWarehouses.length === 0 ? 0 : (page - 1) * PAGE_SIZE + 1}-{Math.min(page * PAGE_SIZE, filteredWarehouses.length)} of {filteredWarehouses.length} warehouses
        </p>
        <div className="flex items-center gap-2">
          <Button type="button" variant="outline" className="border-slate-200 bg-white text-slate-700 hover:bg-slate-100" disabled={page === 1} onClick={() => setPage((current) => Math.max(1, current - 1))}>
            Previous
          </Button>
          <div className="rounded-xl border border-slate-200 bg-white px-3 py-2 text-sm text-slate-500">
            Page {page} / {totalPages}
          </div>
          <Button type="button" variant="outline" className="border-slate-200 bg-white text-slate-700 hover:bg-slate-100" disabled={page === totalPages} onClick={() => setPage((current) => Math.min(totalPages, current + 1))}>
            Next
          </Button>
        </div>
      </CardFooter>
    </Card>
  );
}

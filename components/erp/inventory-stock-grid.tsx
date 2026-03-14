"use client";

import { useEffect, useMemo, useState } from "react";
import { ArrowRightLeft, Pencil, Plus, Search, Trash2 } from "lucide-react";

import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import type { InventoryItem } from "@/lib/types";
import { cn } from "@/lib/utils";

type InventoryStockGridProps = {
  inventoryItems: InventoryItem[];
  onAdd: () => void;
  onEdit: (inventoryId: string) => void;
  onDelete: (inventoryId: string) => void;
  onTransfer: () => void;
};

const PAGE_SIZE = 8;

export function InventoryStockGrid({ inventoryItems, onAdd, onEdit, onDelete, onTransfer }: InventoryStockGridProps) {
  const [page, setPage] = useState(1);
  const [query, setQuery] = useState("");

  const filteredItems = useMemo(() => {
    const normalizedQuery = query.trim().toLowerCase();

    if (!normalizedQuery) {
      return inventoryItems;
    }

    return inventoryItems.filter((item) =>
      [item.productName, item.productSku, item.warehouseName].some((value) =>
        value.toLowerCase().includes(normalizedQuery)
      )
    );
  }, [inventoryItems, query]);

  const totalPages = Math.max(1, Math.ceil(filteredItems.length / PAGE_SIZE));

  useEffect(() => {
    setPage((current) => Math.min(current, totalPages));
  }, [totalPages]);

  const pagedItems = useMemo(() => {
    const start = (page - 1) * PAGE_SIZE;
    return filteredItems.slice(start, start + PAGE_SIZE);
  }, [filteredItems, page]);

  return (
    <Card className="w-full max-w-none border-slate-200 bg-white text-slate-900 shadow-lg shadow-slate-200/60">
      <CardHeader className="space-y-4">
        <div className="flex flex-col gap-3 xl:flex-row xl:items-center xl:justify-between">
          <div className="space-y-1">
            <CardTitle>Inventory Stock</CardTitle>
            <CardDescription className="text-slate-500">
              Create stock records, adjust on-hand balances, and transfer material between warehouses.
            </CardDescription>
          </div>
          <div className="flex flex-col gap-3 sm:flex-row">
            <div className="relative w-full sm:w-72">
              <Search className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400" />
              <Input value={query} onChange={(event) => setQuery(event.target.value)} placeholder="Search stock..." className="border-slate-200 bg-white pl-9" />
            </div>
            <Button variant="outline" className="border-slate-200 bg-white text-slate-700 hover:bg-slate-100" onClick={onTransfer}>
              <ArrowRightLeft className="mr-2 h-4 w-4" />
              Transfer Stock
            </Button>
            <Button className="bg-blue-600 text-white hover:bg-blue-700" onClick={onAdd}>
              <Plus className="mr-2 h-4 w-4" />
              Add Stock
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
                  <TableHead className="bg-white/95 text-xs uppercase tracking-[0.18em] text-slate-500">Product</TableHead>
                  <TableHead className="bg-white/95 text-xs uppercase tracking-[0.18em] text-slate-500">Warehouse</TableHead>
                  <TableHead className="bg-white/95 text-xs uppercase tracking-[0.18em] text-slate-500">Stock Qty</TableHead>
                  <TableHead className="bg-white/95 text-xs uppercase tracking-[0.18em] text-slate-500">Reorder Level</TableHead>
                  <TableHead className="bg-white/95 text-xs uppercase tracking-[0.18em] text-slate-500">Status</TableHead>
                  <TableHead className="bg-white/95 text-xs uppercase tracking-[0.18em] text-slate-500">Last Updated</TableHead>
                  <TableHead className="bg-white/95 text-right text-xs uppercase tracking-[0.18em] text-slate-500">Actions</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {pagedItems.map((item, index) => (
                  <TableRow key={item.id} className={cn("border-slate-200 transition-all duration-200 hover:bg-slate-50", index % 2 === 0 ? "bg-slate-50/60" : "bg-white")}>
                    <TableCell>
                      <div>
                        <p className="font-medium text-slate-900">{item.productName}</p>
                        <p className="text-xs text-slate-500">{item.productSku}</p>
                      </div>
                    </TableCell>
                    <TableCell className="text-slate-600">{item.warehouseName}</TableCell>
                    <TableCell className="text-slate-600">{item.stockQuantity}</TableCell>
                    <TableCell className="text-slate-600">{item.reorderLevel}</TableCell>
                    <TableCell>
                      <Badge className={item.status === "Healthy" ? "bg-emerald-50 text-emerald-700" : "bg-amber-50 text-amber-700"}>{item.status}</Badge>
                    </TableCell>
                    <TableCell className="text-slate-500">{new Date(item.lastUpdated).toLocaleDateString()}</TableCell>
                    <TableCell className="text-right">
                      <div className="flex justify-end gap-2">
                        <Button type="button" variant="ghost" size="icon-sm" className="border border-slate-200 bg-white text-slate-600 hover:bg-slate-100" onClick={() => onEdit(item.id)}>
                          <Pencil className="h-4 w-4" />
                        </Button>
                        <Button type="button" variant="ghost" size="icon-sm" className="border border-slate-200 bg-white text-rose-600 hover:bg-rose-50" onClick={() => onDelete(item.id)}>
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
          Showing {filteredItems.length === 0 ? 0 : (page - 1) * PAGE_SIZE + 1}-{Math.min(page * PAGE_SIZE, filteredItems.length)} of {filteredItems.length} stock records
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

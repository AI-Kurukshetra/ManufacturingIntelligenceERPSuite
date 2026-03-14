"use client";

import { useCallback, useEffect, useMemo, useState } from "react";
import { AlertTriangle, Building2, PackageSearch, WarehouseIcon } from "lucide-react";
import { toast } from "sonner";

import { AddProductDialog } from "@/components/erp/add-product-dialog";
import { ConfirmActionDialog } from "@/components/erp/confirm-action-dialog";
import { InventoryStockGrid } from "@/components/erp/inventory-stock-grid";
import { KpiCard } from "@/components/erp/kpi-card";
import { PageHeader } from "@/components/erp/page-header";
import { ProductMasterGrid } from "@/components/erp/product-master-grid";
import { StockFormDialog } from "@/components/erp/stock-form-dialog";
import { TransferStockDialog } from "@/components/erp/transfer-stock-dialog";
import { WarehouseFormDialog } from "@/components/erp/warehouse-form-dialog";
import { WarehouseGrid } from "@/components/erp/warehouse-grid";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import type { InventoryItem, Product, Warehouse } from "@/lib/types";

type InventoryResponse = {
  data: {
    products: Product[];
    warehouses: Warehouse[];
    inventory: InventoryItem[];
    reorderAlerts: InventoryItem[];
    totalStockOnHand: number;
  };
};

type DeleteTarget =
  | { type: "product"; id: string; title: string; description: string }
  | { type: "warehouse"; id: string; title: string; description: string }
  | { type: "inventory"; id: string; title: string; description: string }
  | null;

export default function InventoryPage() {
  const [products, setProducts] = useState<Product[]>([]);
  const [warehouses, setWarehouses] = useState<Warehouse[]>([]);
  const [inventoryItems, setInventoryItems] = useState<InventoryItem[]>([]);
  const [totalStockOnHand, setTotalStockOnHand] = useState(0);
  const [isLoading, setIsLoading] = useState(true);

  const [productDialogOpen, setProductDialogOpen] = useState(false);
  const [activeProduct, setActiveProduct] = useState<Product | null>(null);

  const [warehouseDialogOpen, setWarehouseDialogOpen] = useState(false);
  const [activeWarehouse, setActiveWarehouse] = useState<Warehouse | null>(null);

  const [stockDialogOpen, setStockDialogOpen] = useState(false);
  const [activeStockItem, setActiveStockItem] = useState<InventoryItem | null>(null);

  const [transferDialogOpen, setTransferDialogOpen] = useState(false);
  const [deleteTarget, setDeleteTarget] = useState<DeleteTarget>(null);
  const [isDeleting, setIsDeleting] = useState(false);

  const loadInventory = useCallback(async () => {
    const response = await fetch("/api/inventory", { cache: "no-store" });
    const payload: InventoryResponse = await response.json();

    setProducts(payload.data.products);
    setWarehouses(payload.data.warehouses);
    setInventoryItems(payload.data.inventory);
    setTotalStockOnHand(payload.data.totalStockOnHand);
    setIsLoading(false);
  }, []);

  useEffect(() => {
    void loadInventory();
  }, [loadInventory]);

  const reorderAlerts = useMemo(
    () => inventoryItems.filter((item) => item.stockQuantity < item.reorderLevel),
    [inventoryItems]
  );

  function openCreateProductDialog() {
    setActiveProduct(null);
    setProductDialogOpen(true);
  }

  function openEditProductDialog(productId: string) {
    const product = products.find((entry) => entry.id === productId);

    if (!product) {
      toast.error("Product unavailable", {
        description: "We couldn't load that product from the current Product Master list.",
      });
      return;
    }

    setActiveProduct(product);
    setProductDialogOpen(true);
  }

  function openCreateWarehouseDialog() {
    setActiveWarehouse(null);
    setWarehouseDialogOpen(true);
  }

  function openEditWarehouseDialog(warehouseId: string) {
    const warehouse = warehouses.find((entry) => entry.id === warehouseId);

    if (!warehouse) {
      toast.error("Warehouse unavailable", {
        description: "We couldn't load that warehouse from the current network list.",
      });
      return;
    }

    setActiveWarehouse(warehouse);
    setWarehouseDialogOpen(true);
  }

  function openCreateStockDialog() {
    setActiveStockItem(null);
    setStockDialogOpen(true);
  }

  function openEditStockDialog(inventoryId: string) {
    const stockItem = inventoryItems.find((entry) => entry.id === inventoryId);

    if (!stockItem) {
      toast.error("Stock record unavailable", {
        description: "We couldn't load that inventory record from the current stock grid.",
      });
      return;
    }

    setActiveStockItem(stockItem);
    setStockDialogOpen(true);
  }

  function openDeleteProduct(productId: string) {
    const product = products.find((entry) => entry.id === productId);

    if (!product) {
      return;
    }

    setDeleteTarget({
      type: "product",
      id: product.id,
      title: "Delete product?",
      description: `This will permanently remove ${product.name} (${product.sku}) and all related stock records.`,
    });
  }

  function openDeleteWarehouse(warehouseId: string) {
    const warehouse = warehouses.find((entry) => entry.id === warehouseId);

    if (!warehouse) {
      return;
    }

    setDeleteTarget({
      type: "warehouse",
      id: warehouse.id,
      title: "Delete warehouse?",
      description: `This will remove ${warehouse.name}. Transfer or delete stock records first if inventory still exists there.`,
    });
  }

  function openDeleteStock(inventoryId: string) {
    const stockItem = inventoryItems.find((entry) => entry.id === inventoryId);

    if (!stockItem) {
      return;
    }

    setDeleteTarget({
      type: "inventory",
      id: stockItem.id,
      title: "Delete stock record?",
      description: `This will remove the ${stockItem.productName} stock record from ${stockItem.warehouseName}.`,
    });
  }

  async function handleDeleteConfirm() {
    if (!deleteTarget) {
      return;
    }

    setIsDeleting(true);

    try {
      const endpoint =
        deleteTarget.type === "product"
          ? `/api/products/${deleteTarget.id}`
          : deleteTarget.type === "warehouse"
            ? `/api/warehouses/${deleteTarget.id}`
            : `/api/inventory/${deleteTarget.id}`;

      const response = await fetch(endpoint, { method: "DELETE" });
      const payload = await response.json();

      if (!response.ok) {
        throw new Error(payload.error ?? "Unable to delete record.");
      }

      await loadInventory();

      toast.success("Deleted successfully", {
        description:
          deleteTarget.type === "product"
            ? `${payload.data.name} has been removed from Product Master.`
            : deleteTarget.type === "warehouse"
              ? `${payload.data.name} has been removed from the warehouse network.`
              : `${payload.data.productName} stock in ${payload.data.warehouseName} has been removed.`,
      });

      setDeleteTarget(null);
    } catch (error) {
      toast.error("Delete failed", {
        description: error instanceof Error ? error.message : "Unable to delete the selected record.",
      });
    } finally {
      setIsDeleting(false);
    }
  }

  return (
    <div className="space-y-6">
      <PageHeader
        eyebrow="Inventory intelligence"
        title="Inventory module"
        description="Manage products, warehouse locations, stock positions, and inventory transfers across the network."
      />

      <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-4">
        <KpiCard title="Products" value={String(products.length)} delta={`${inventoryItems.length} stock records`} detail="Cataloged SKUs" icon={PackageSearch} />
        <KpiCard title="Stock On Hand" value={totalStockOnHand.toLocaleString()} delta={`${reorderAlerts.length} alerts`} detail="Units available" icon={WarehouseIcon} />
        <KpiCard title="Warehouses" value={String(warehouses.length)} delta={`${warehouses.length} active`} detail="Distribution nodes" icon={Building2} />
        <KpiCard title="Reorder Alerts" value={String(reorderAlerts.length)} delta={reorderAlerts.length === 0 ? "All healthy" : "Needs action"} detail="Below reorder level" icon={AlertTriangle} />
      </div>

      <Tabs defaultValue="product-master" className="w-full space-y-3">
        <TabsList className="grid h-auto w-full max-w-none grid-cols-1 gap-1 border border-slate-200 bg-white p-1 sm:w-fit sm:grid-cols-3">
          <TabsTrigger value="product-master">Products</TabsTrigger>
          <TabsTrigger value="inventory-stock">Inventory Stock</TabsTrigger>
          <TabsTrigger value="warehouses">Warehouses</TabsTrigger>
        </TabsList>

        <TabsContent value="product-master" className="mt-0 w-full">
          <ProductMasterGrid
            products={products}
            onAdd={openCreateProductDialog}
            onEdit={openEditProductDialog}
            onDelete={openDeleteProduct}
          />
        </TabsContent>

        <TabsContent value="inventory-stock" className="mt-0 w-full">
          <InventoryStockGrid
            inventoryItems={inventoryItems}
            onAdd={openCreateStockDialog}
            onEdit={openEditStockDialog}
            onDelete={openDeleteStock}
            onTransfer={() => setTransferDialogOpen(true)}
          />
        </TabsContent>

        <TabsContent value="warehouses" className="mt-0 w-full">
          <WarehouseGrid
            warehouses={warehouses}
            onAdd={openCreateWarehouseDialog}
            onEdit={openEditWarehouseDialog}
            onDelete={openDeleteWarehouse}
          />
        </TabsContent>
      </Tabs>

      {!isLoading ? (
        <>
          <AddProductDialog
            open={productDialogOpen}
            onOpenChange={setProductDialogOpen}
            product={activeProduct}
            warehouses={warehouses}
            onSaved={loadInventory}
          />

          <WarehouseFormDialog
            open={warehouseDialogOpen}
            onOpenChange={setWarehouseDialogOpen}
            warehouse={activeWarehouse}
            onSaved={loadInventory}
          />

          <StockFormDialog
            open={stockDialogOpen}
            onOpenChange={setStockDialogOpen}
            stockItem={activeStockItem}
            products={products}
            warehouses={warehouses}
            onSaved={loadInventory}
          />

          <TransferStockDialog
            open={transferDialogOpen}
            onOpenChange={setTransferDialogOpen}
            products={products}
            warehouses={warehouses}
            onTransferred={loadInventory}
          />

          <ConfirmActionDialog
            open={Boolean(deleteTarget)}
            onOpenChange={(open) => {
              if (!open) {
                setDeleteTarget(null);
              }
            }}
            title={deleteTarget?.title ?? "Delete record?"}
            description={deleteTarget?.description ?? "This action cannot be undone."}
            confirmLabel="Delete"
            loading={isDeleting}
            onConfirm={handleDeleteConfirm}
          />
        </>
      ) : null}
    </div>
  );
}

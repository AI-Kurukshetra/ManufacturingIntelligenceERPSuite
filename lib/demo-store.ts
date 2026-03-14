import {
  buildInventoryItems,
  buildProductsFromInventory,
  inventoryRecords as seedInventoryRecords,
  products as seedProducts,
  warehouses as seedWarehouses,
} from "@/lib/demo-data";
import type { InventoryItem, InventoryRecord, Product, Warehouse } from "@/lib/types";

export type ProductInput = {
  name: string;
  sku: string;
  category: string;
  unitCost: number;
  warehouseId: string;
};

export type WarehouseInput = {
  name: string;
  city: string;
  capacity: number;
  managerName: string;
};

export type InventoryInput = {
  productId: string;
  warehouseId: string;
  stockQuantity: number;
  reorderLevel: number;
};

export type TransferInput = {
  productId: string;
  fromWarehouseId: string;
  toWarehouseId: string;
  quantity: number;
};

type ProductBase = Omit<Product, "stock" | "reorderPoint" | "status" | "warehouse">;

const productStore: ProductBase[] = seedProducts.map((product) => ({
  id: product.id,
  sku: product.sku,
  name: product.name,
  category: product.category,
  unitCost: product.unitCost,
  warehouseId: product.warehouseId,
}));
const warehouseStore: Warehouse[] = [...seedWarehouses];
const inventoryStore: InventoryRecord[] = [...seedInventoryRecords];

function nowIso() {
  return new Date().toISOString();
}

function nextId(prefix: string, collectionSize: number) {
  return `${prefix}-${String(collectionSize + 1).padStart(4, "0")}`;
}

function productExists(productId: string) {
  return productStore.some((product) => product.id === productId);
}

function warehouseExists(warehouseId: string) {
  return warehouseStore.some((warehouse) => warehouse.id === warehouseId);
}

function resolveWarehouseName(warehouseId: string) {
  return warehouseStore.find((warehouse) => warehouse.id === warehouseId)?.name ?? "Unknown warehouse";
}

function buildProducts() {
  return buildProductsFromInventory(inventoryStore, warehouseStore).map((product) => {
    const base = productStore.find((entry) => entry.id === product.id);

    return {
      ...product,
      category: base?.category ?? product.category,
      name: base?.name ?? product.name,
      sku: base?.sku ?? product.sku,
      unitCost: base?.unitCost ?? product.unitCost,
      warehouseId: base?.warehouseId ?? product.warehouseId,
      warehouse: resolveWarehouseName(base?.warehouseId ?? product.warehouseId),
    };
  });
}

function buildInventory() {
  const productMap = new Map(productStore.map((product) => [product.id, product]));

  return buildInventoryItems(inventoryStore, warehouseStore).map((item) => {
    const product = productMap.get(item.productId);

    return {
      ...item,
      productName: product?.name ?? item.productName,
      productSku: product?.sku ?? item.productSku,
    } satisfies InventoryItem;
  });
}

export function getProducts() {
  return buildProducts();
}

export function getProductById(id: string) {
  return getProducts().find((product) => product.id === id) ?? null;
}

export function getWarehouses() {
  return [...warehouseStore];
}

export function getInventoryItems() {
  return buildInventory();
}

export function addProduct(input: ProductInput) {
  const normalizedSku = input.sku.trim().toUpperCase();

  if (!warehouseExists(input.warehouseId)) {
    throw new Error("Select a valid warehouse.");
  }

  if (productStore.some((product) => product.sku.toUpperCase() === normalizedSku)) {
    throw new Error("A product with this SKU already exists.");
  }

  const product: ProductBase = {
    id: nextId("PRD", productStore.length),
    sku: normalizedSku,
    name: input.name.trim(),
    category: input.category,
    unitCost: input.unitCost,
    warehouseId: input.warehouseId,
  };

  productStore.unshift(product);

  inventoryStore.unshift({
    id: nextId("INV", inventoryStore.length),
    productId: product.id,
    warehouseId: input.warehouseId,
    stockQuantity: 0,
    reorderLevel: 50,
    createdAt: nowIso(),
    lastUpdated: nowIso(),
  });

  return getProductById(product.id)!;
}

export function updateProduct(id: string, input: ProductInput) {
  const index = productStore.findIndex((product) => product.id === id);

  if (index === -1) {
    throw new Error("Product not found.");
  }

  if (!warehouseExists(input.warehouseId)) {
    throw new Error("Select a valid warehouse.");
  }

  const normalizedSku = input.sku.trim().toUpperCase();

  if (productStore.some((product) => product.id !== id && product.sku.toUpperCase() === normalizedSku)) {
    throw new Error("A product with this SKU already exists.");
  }

  const current = productStore[index];
  productStore[index] = {
    ...current,
    sku: normalizedSku,
    name: input.name.trim(),
    category: input.category,
    unitCost: input.unitCost,
    warehouseId: input.warehouseId,
  };

  const productInventory = inventoryStore.filter((record) => record.productId === id);
  const currentPrimary = productInventory.find((record) => record.warehouseId === current.warehouseId) ?? productInventory[0];

  if (currentPrimary && currentPrimary.warehouseId !== input.warehouseId) {
    const duplicate = productInventory.find((record) => record.warehouseId === input.warehouseId);

    if (duplicate && duplicate.id !== currentPrimary.id) {
      duplicate.stockQuantity += currentPrimary.stockQuantity;
      duplicate.reorderLevel = Math.max(duplicate.reorderLevel, currentPrimary.reorderLevel);
      duplicate.lastUpdated = nowIso();
      const currentIndex = inventoryStore.findIndex((record) => record.id === currentPrimary.id);

      inventoryStore.splice(currentIndex, 1);
    } else {
      currentPrimary.warehouseId = input.warehouseId;
      currentPrimary.lastUpdated = nowIso();
    }
  }

  return getProductById(id)!;
}

export function deleteProduct(id: string) {
  const index = productStore.findIndex((product) => product.id === id);

  if (index === -1) {
    throw new Error("Product not found.");
  }

  const product = getProductById(id);
  productStore.splice(index, 1);

  for (let inventoryIndex = inventoryStore.length - 1; inventoryIndex >= 0; inventoryIndex -= 1) {
    if (inventoryStore[inventoryIndex].productId === id) {
      inventoryStore.splice(inventoryIndex, 1);
    }
  }

  return product;
}

export function addWarehouse(input: WarehouseInput) {
  const normalizedName = input.name.trim();

  if (warehouseStore.some((warehouse) => warehouse.name.toLowerCase() === normalizedName.toLowerCase())) {
    throw new Error("A warehouse with this name already exists.");
  }

  const warehouse: Warehouse = {
    id: nextId("WH", warehouseStore.length),
    name: normalizedName,
    city: input.city.trim(),
    capacity: input.capacity,
    managerName: input.managerName.trim(),
  };

  warehouseStore.push(warehouse);
  return warehouse;
}

export function updateWarehouse(id: string, input: WarehouseInput) {
  const index = warehouseStore.findIndex((warehouse) => warehouse.id === id);

  if (index === -1) {
    throw new Error("Warehouse not found.");
  }

  if (
    warehouseStore.some(
      (warehouse) => warehouse.id !== id && warehouse.name.toLowerCase() === input.name.trim().toLowerCase()
    )
  ) {
    throw new Error("A warehouse with this name already exists.");
  }

  warehouseStore[index] = {
    ...warehouseStore[index],
    name: input.name.trim(),
    city: input.city.trim(),
    capacity: input.capacity,
    managerName: input.managerName.trim(),
  };

  return warehouseStore[index];
}

export function deleteWarehouse(id: string) {
  const index = warehouseStore.findIndex((warehouse) => warehouse.id === id);

  if (index === -1) {
    throw new Error("Warehouse not found.");
  }

  if (inventoryStore.some((record) => record.warehouseId === id)) {
    throw new Error("Remove or transfer stock before deleting this warehouse.");
  }

  const [deleted] = warehouseStore.splice(index, 1);
  return deleted;
}

export function addInventoryRecord(input: InventoryInput) {
  if (!productExists(input.productId)) {
    throw new Error("Select a valid product.");
  }

  if (!warehouseExists(input.warehouseId)) {
    throw new Error("Select a valid warehouse.");
  }

  if (inventoryStore.some((record) => record.productId === input.productId && record.warehouseId === input.warehouseId)) {
    throw new Error("A stock record for this product and warehouse already exists.");
  }

  const inventoryRecord: InventoryRecord = {
    id: nextId("INV", inventoryStore.length),
    productId: input.productId,
    warehouseId: input.warehouseId,
    stockQuantity: input.stockQuantity,
    reorderLevel: input.reorderLevel,
    createdAt: nowIso(),
    lastUpdated: nowIso(),
  };

  inventoryStore.unshift(inventoryRecord);
  return getInventoryItems().find((item) => item.id === inventoryRecord.id)!;
}

export function updateInventoryRecord(id: string, input: InventoryInput) {
  const index = inventoryStore.findIndex((record) => record.id === id);

  if (index === -1) {
    throw new Error("Stock record not found.");
  }

  if (!productExists(input.productId)) {
    throw new Error("Select a valid product.");
  }

  if (!warehouseExists(input.warehouseId)) {
    throw new Error("Select a valid warehouse.");
  }

  if (
    inventoryStore.some(
      (record) => record.id !== id && record.productId === input.productId && record.warehouseId === input.warehouseId
    )
  ) {
    throw new Error("A stock record for this product and warehouse already exists.");
  }

  inventoryStore[index] = {
    ...inventoryStore[index],
    productId: input.productId,
    warehouseId: input.warehouseId,
    stockQuantity: input.stockQuantity,
    reorderLevel: input.reorderLevel,
    lastUpdated: nowIso(),
  };

  const item = getInventoryItems().find((entry) => entry.id === id);

  if (!item) {
    throw new Error("Stock record not found.");
  }

  return item;
}

export function deleteInventoryRecord(id: string) {
  const item = getInventoryItems().find((entry) => entry.id === id);
  const index = inventoryStore.findIndex((record) => record.id === id);

  if (index === -1 || !item) {
    throw new Error("Stock record not found.");
  }

  inventoryStore.splice(index, 1);
  return item;
}

export function transferStock(input: TransferInput) {
  if (input.fromWarehouseId === input.toWarehouseId) {
    throw new Error("Choose a different destination warehouse.");
  }

  if (input.quantity <= 0) {
    throw new Error("Transfer quantity must be greater than zero.");
  }

  const source = inventoryStore.find(
    (record) => record.productId === input.productId && record.warehouseId === input.fromWarehouseId
  );

  if (!source) {
    throw new Error("Source stock record not found.");
  }

  if (source.stockQuantity < input.quantity) {
    throw new Error("Transfer quantity exceeds available stock.");
  }

  let destination = inventoryStore.find(
    (record) => record.productId === input.productId && record.warehouseId === input.toWarehouseId
  );

  source.stockQuantity -= input.quantity;
  source.lastUpdated = nowIso();

  if (!destination) {
    destination = {
      id: nextId("INV", inventoryStore.length),
      productId: input.productId,
      warehouseId: input.toWarehouseId,
      stockQuantity: 0,
      reorderLevel: source.reorderLevel,
      createdAt: nowIso(),
      lastUpdated: nowIso(),
    };
    inventoryStore.unshift(destination);
  }

  destination.stockQuantity += input.quantity;
  destination.lastUpdated = nowIso();

  return {
    transferred: input.quantity,
    productId: input.productId,
    fromWarehouseId: input.fromWarehouseId,
    toWarehouseId: input.toWarehouseId,
  };
}

export function getInventorySnapshot() {
  const products = getProducts();
  const inventory = getInventoryItems();

  return {
    products,
    warehouses: getWarehouses(),
    inventory,
    reorderAlerts: inventory.filter((item) => item.stockQuantity < item.reorderLevel),
    totalStockOnHand: inventory.reduce((sum, item) => sum + item.stockQuantity, 0),
  };
}

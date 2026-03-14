export type Kpi = {
  label: string;
  value: string;
  delta: string;
  detail: string;
};

export type InventoryStatus = "Healthy" | "Low Stock" | "Critical";

export type Product = {
  id: string;
  sku: string;
  name: string;
  category: string;
  unitCost: number;
  warehouseId: string;
  warehouse: string;
  stock: number;
  reorderPoint: number;
  status: InventoryStatus;
};

export type Warehouse = {
  id: string;
  name: string;
  city: string;
  capacity: number;
  managerName: string;
};

export type InventoryRecord = {
  id: string;
  productId: string;
  warehouseId: string;
  stockQuantity: number;
  reorderLevel: number;
  createdAt: string;
  lastUpdated: string;
};

export type InventoryItem = InventoryRecord & {
  productName: string;
  productSku: string;
  warehouseName: string;
  status: "Healthy" | "Low Stock";
};

export type Supplier = {
  id: string;
  name: string;
  rating: number;
  onTimeRate: number;
  leadTimeDays: number;
  spend: number;
  status: "Preferred" | "Standard" | "Watchlist";
};

export type Customer = {
  id: string;
  name: string;
  segment: string;
  region: string;
  accountValue: number;
  health: "Expanding" | "Stable" | "Attention";
};

export type PurchaseOrder = {
  id: string;
  supplier: string;
  status: "Draft" | "In Transit" | "Received";
  expectedDate: string;
  total: number;
  items: number;
};

export type SalesOrder = {
  id: string;
  customer: string;
  status: "Booked" | "Picking" | "Shipped";
  orderDate: string;
  total: number;
  fulfillment: number;
};

export type WorkOrder = {
  id: string;
  product: string;
  machine: string;
  quantity: number;
  startDate: string;
  status: "Planned" | "Running" | "Completed";
  efficiency: number;
};

export type Machine = {
  id: string;
  name: string;
  line: string;
  status: "Available" | "Busy" | "Maintenance";
  utilization: number;
};

export type QualityInspection = {
  id: string;
  product: string;
  batch: string;
  inspectionStatus: "Passed" | "Review" | "Blocked";
  defects: number;
  date: string;
};

export type TrendPoint = {
  label: string;
  value: number;
  secondary?: number;
};

export type DemandPoint = {
  date: string;
  actual?: number;
  forecast?: number;
};

export type Transaction = {
  id: string;
  type: "Sale" | "Purchase" | "Adjustment";
  reference: string;
  amount: number;
  date: string;
  facility: string;
};

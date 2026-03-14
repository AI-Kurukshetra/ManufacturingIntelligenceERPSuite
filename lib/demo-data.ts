import { format, subDays } from "date-fns";

import { forecastDemand } from "@/lib/forecasting";
import type {
  Customer,
  DemandPoint,
  InventoryItem,
  InventoryRecord,
  InventoryStatus,
  Kpi,
  Machine,
  Product,
  PurchaseOrder,
  QualityInspection,
  SalesOrder,
  Supplier,
  Transaction,
  TrendPoint,
  Warehouse,
  WorkOrder,
} from "@/lib/types";

type ProductSeed = {
  id: string;
  sku: string;
  name: string;
  category: string;
  unitCost: number;
  warehouseId: string;
};

const productFamilies = [
  "Servo Drive",
  "Control Panel",
  "Hydraulic Pump",
  "Sensor Array",
  "Precision Valve",
  "Packaging Unit",
  "Thermal Module",
  "Gear Assembly",
  "Conveyor Cell",
  "Power Module",
];

const supplierPrefixes = ["Atlas", "Nova", "Summit", "Forge", "Helix", "Apex", "Vector", "Delta", "Meridian", "Everline"];
const customerPrefixes = ["Orion", "Titan", "Vertex", "Automa", "Nexa", "Sterling", "Prime", "Optima", "Pulse", "BluePeak"];
const regions = ["North America", "Europe", "Middle East", "India", "Southeast Asia"];

export const warehouses: Warehouse[] = [
  { id: "WH-001", name: "North Hub", city: "Dallas", capacity: 10000, managerName: "Olivia Chen" },
  { id: "WH-002", name: "South Hub", city: "Pune", capacity: 12000, managerName: "Nitin Rao" },
  { id: "WH-003", name: "Export DC", city: "Hamburg", capacity: 13500, managerName: "Marta Klein" },
  { id: "WH-004", name: "Spare Parts", city: "Chennai", capacity: 9000, managerName: "Rahul Iyer" },
  { id: "WH-005", name: "Cold Storage", city: "Rotterdam", capacity: 8000, managerName: "Lars de Vries" },
];

const productSeeds: ProductSeed[] = Array.from({ length: 50 }, (_, index) => ({
  id: `PRD-${String(index + 1).padStart(3, "0")}`,
  sku: `MIE-${String(index + 1).padStart(4, "0")}`,
  name: `${productFamilies[index % productFamilies.length]} ${index + 1}`,
  category: ["Automation", "Electronics", "Assemblies", "Packaging"][index % 4],
  unitCost: 140 + (index % 9) * 38,
  warehouseId: warehouses[index % warehouses.length].id,
}));

export const inventoryRecords: InventoryRecord[] = productSeeds.flatMap((product, index) => {
  const primaryStock = 75 + ((index * 19) % 165);
  const reorderLevel = 55 + ((index * 7) % 50);
  const createdAt = format(subDays(new Date(), 60 - index), "yyyy-MM-dd'T'HH:mm:ssxxx");
  const lastUpdated = format(subDays(new Date(), index % 14), "yyyy-MM-dd'T'HH:mm:ssxxx");

  const records: InventoryRecord[] = [
    {
      id: `INV-${String(index + 1).padStart(4, "0")}`,
      productId: product.id,
      warehouseId: product.warehouseId,
      stockQuantity: primaryStock,
      reorderLevel,
      createdAt,
      lastUpdated,
    },
  ];

  if (index % 4 === 0) {
    const secondaryWarehouse = warehouses[(index + 2) % warehouses.length];
    records.push({
      id: `INV-${String(500 + index + 1).padStart(4, "0")}`,
      productId: product.id,
      warehouseId: secondaryWarehouse.id,
      stockQuantity: 18 + ((index * 5) % 42),
      reorderLevel: Math.max(20, reorderLevel - 12),
      createdAt,
      lastUpdated,
    });
  }

  return records;
});

function computeProductStatus(stock: number, reorderPoint: number): InventoryStatus {
  if (stock < reorderPoint * 0.7) {
    return "Critical";
  }

  if (stock < reorderPoint) {
    return "Low Stock";
  }

  return "Healthy";
}

export function buildProductsFromInventory(records: InventoryRecord[], warehouseList: Warehouse[]) {
  return productSeeds.map((productSeed) => {
    const matchingRecords = records.filter((record) => record.productId === productSeed.id);
    const stock = matchingRecords.reduce((sum, record) => sum + record.stockQuantity, 0);
    const reorderPoint = matchingRecords.reduce((sum, record) => sum + record.reorderLevel, 0);
    const primaryRecord =
      matchingRecords.find((record) => record.warehouseId === productSeed.warehouseId) ?? matchingRecords[0];
    const warehouseName =
      warehouseList.find((warehouse) => warehouse.id === (primaryRecord?.warehouseId ?? productSeed.warehouseId))?.name ?? "Unassigned";

    return {
      id: productSeed.id,
      sku: productSeed.sku,
      name: productSeed.name,
      category: productSeed.category,
      unitCost: productSeed.unitCost,
      warehouseId: primaryRecord?.warehouseId ?? productSeed.warehouseId,
      warehouse: warehouseName,
      stock,
      reorderPoint,
      status: computeProductStatus(stock, reorderPoint || 1),
    } satisfies Product;
  });
}

export function buildInventoryItems(records: InventoryRecord[], warehouseList: Warehouse[]) {
  const productMap = new Map(productSeeds.map((product) => [product.id, product]));
  const warehouseMap = new Map(warehouseList.map((warehouse) => [warehouse.id, warehouse]));

  return records.map((record) => {
    const product = productMap.get(record.productId);
    const warehouse = warehouseMap.get(record.warehouseId);

    return {
      ...record,
      productName: product?.name ?? "Unknown product",
      productSku: product?.sku ?? "N/A",
      warehouseName: warehouse?.name ?? "Unknown warehouse",
      status: record.stockQuantity < record.reorderLevel ? "Low Stock" : "Healthy",
    } satisfies InventoryItem;
  });
}

export const products: Product[] = buildProductsFromInventory(inventoryRecords, warehouses);

export const kpis: Kpi[] = [
  { label: "Inventory Value", value: "$8.24M", delta: "+12.4%", detail: "Across 4 facilities" },
  { label: "Production Orders", value: "148", delta: "+9.1%", detail: "38 running now" },
  { label: "Revenue", value: "$3.82M", delta: "+16.8%", detail: "Month-to-date shipments" },
  { label: "Purchase Orders", value: "64", delta: "-3.2%", detail: "14 awaiting receipt" },
];

export const suppliers: Supplier[] = Array.from({ length: 10 }, (_, index) => ({
  id: `SUP-${String(index + 1).padStart(3, "0")}`,
  name: `${supplierPrefixes[index]} Supply Co.`,
  rating: Number((4.1 + (index % 4) * 0.2).toFixed(1)),
  onTimeRate: 88 + (index % 5) * 2,
  leadTimeDays: 7 + (index % 6) * 3,
  spend: 120000 + index * 42000,
  status: index < 4 ? "Preferred" : index < 8 ? "Standard" : "Watchlist",
}));

export const customers: Customer[] = Array.from({ length: 20 }, (_, index) => ({
  id: `CUS-${String(index + 1).padStart(3, "0")}`,
  name: `${customerPrefixes[index % customerPrefixes.length]} Manufacturing ${index + 1}`,
  segment: ["Enterprise", "Mid-Market", "OEM", "Aftermarket"][index % 4],
  region: regions[index % regions.length],
  accountValue: 90000 + index * 18000,
  health: index % 7 === 0 ? "Attention" : index % 3 === 0 ? "Stable" : "Expanding",
}));

export const purchaseOrders: PurchaseOrder[] = Array.from({ length: 20 }, (_, index) => ({
  id: `PO-${String(index + 1).padStart(4, "0")}`,
  supplier: suppliers[index % suppliers.length].name,
  status: index % 4 === 0 ? "Draft" : index % 3 === 0 ? "Received" : "In Transit",
  expectedDate: format(subDays(new Date(), -index - 2), "yyyy-MM-dd"),
  total: 14000 + index * 2300,
  items: 4 + (index % 7),
}));

export const salesOrders: SalesOrder[] = Array.from({ length: 30 }, (_, index) => ({
  id: `SO-${String(index + 1).padStart(4, "0")}`,
  customer: customers[index % customers.length].name,
  status: index % 5 === 0 ? "Shipped" : index % 3 === 0 ? "Picking" : "Booked",
  orderDate: format(subDays(new Date(), index), "yyyy-MM-dd"),
  total: 18000 + index * 2900,
  fulfillment: 52 + (index % 8) * 6,
}));

export const machines: Machine[] = Array.from({ length: 8 }, (_, index) => ({
  id: `MC-${String(index + 1).padStart(2, "0")}`,
  name: `Line ${String.fromCharCode(65 + index)}-${index + 1}`,
  line: ["Assembly", "Machining", "Finishing", "Packaging"][index % 4],
  status: index % 6 === 0 ? "Maintenance" : index % 2 === 0 ? "Busy" : "Available",
  utilization: 58 + index * 4,
}));

export const workOrders: WorkOrder[] = Array.from({ length: 15 }, (_, index) => ({
  id: `WO-${String(index + 1).padStart(4, "0")}`,
  product: products[index].name,
  machine: machines[index % machines.length].name,
  quantity: 120 + index * 25,
  startDate: format(subDays(new Date(), index - 2), "yyyy-MM-dd"),
  status: index < 4 ? "Planned" : index < 10 ? "Running" : "Completed",
  efficiency: 72 + (index % 6) * 4,
}));

export const qualityInspections: QualityInspection[] = Array.from({ length: 18 }, (_, index) => ({
  id: `QI-${String(index + 1).padStart(4, "0")}`,
  product: products[index].name,
  batch: `BT-${2400 + index}`,
  inspectionStatus: index % 7 === 0 ? "Blocked" : index % 3 === 0 ? "Review" : "Passed",
  defects: index % 7 === 0 ? 6 : index % 3 === 0 ? 2 : 0,
  date: format(subDays(new Date(), index), "yyyy-MM-dd"),
}));

export const transactions: Transaction[] = Array.from({ length: 16 }, (_, index) => ({
  id: `TX-${String(index + 1).padStart(4, "0")}`,
  type: index % 5 === 0 ? "Adjustment" : index % 2 === 0 ? "Sale" : "Purchase",
  reference: index % 2 === 0 ? salesOrders[index % salesOrders.length].id : purchaseOrders[index % purchaseOrders.length].id,
  amount: 8000 + index * 1700,
  date: format(subDays(new Date(), index), "yyyy-MM-dd"),
  facility: ["Dallas Plant", "Pune Plant", "Hamburg Plant", "Chennai Plant"][index % 4],
}));

export const productionOutput: TrendPoint[] = [
  { label: "Mon", value: 920, secondary: 880 },
  { label: "Tue", value: 980, secondary: 910 },
  { label: "Wed", value: 1040, secondary: 950 },
  { label: "Thu", value: 1010, secondary: 970 },
  { label: "Fri", value: 1120, secondary: 990 },
  { label: "Sat", value: 890, secondary: 840 },
];

export const inventoryTrend: TrendPoint[] = [
  { label: "Jan", value: 7.1, secondary: 6.8 },
  { label: "Feb", value: 7.4, secondary: 6.9 },
  { label: "Mar", value: 7.6, secondary: 7.2 },
  { label: "Apr", value: 7.7, secondary: 7.3 },
  { label: "May", value: 8.0, secondary: 7.5 },
  { label: "Jun", value: 8.2, secondary: 7.8 },
];

export const salesPerformance: TrendPoint[] = [
  { label: "Week 1", value: 420, secondary: 380 },
  { label: "Week 2", value: 465, secondary: 395 },
  { label: "Week 3", value: 510, secondary: 430 },
  { label: "Week 4", value: 560, secondary: 460 },
];

export const efficiencyTrend: TrendPoint[] = [
  { label: "Line A", value: 91 },
  { label: "Line B", value: 86 },
  { label: "Line C", value: 88 },
  { label: "Line D", value: 84 },
  { label: "Line E", value: 93 },
];

export const supplierPerformance: TrendPoint[] = suppliers.slice(0, 6).map((supplier) => ({
  label: supplier.name.replace(" Supply Co.", ""),
  value: supplier.onTimeRate,
  secondary: supplier.leadTimeDays,
}));

const lastThirtyDaysSales: DemandPoint[] = Array.from({ length: 30 }, (_, index) => {
  const actual = Math.round(128 + Math.sin(index / 3) * 22 + index * 1.8 + (index % 5) * 4);

  return {
    date: format(subDays(new Date(), 29 - index), "yyyy-MM-dd"),
    actual,
  };
});

export const demandForecast: DemandPoint[] = [
  ...lastThirtyDaysSales.map((point) => ({
    date: format(new Date(point.date), "MMM d"),
    actual: point.actual,
  })),
  ...forecastDemand(lastThirtyDaysSales),
];

export const trustedCompanies = [
  "Apex Motion",
  "North Forge",
  "Quantum Parts",
  "Titan Assembly",
  "Meridian Foods",
  "VoltEdge Auto",
];

export const featureHighlights = [
  {
    title: "Production Planning",
    description: "Sequence work orders, balance machine loads, and surface bottlenecks before they hit throughput.",
  },
  {
    title: "Inventory Intelligence",
    description: "Monitor stock health, aging inventory, and reorder thresholds across facilities in one place.",
  },
  {
    title: "Supply Chain Management",
    description: "Track supplier performance, purchase order delivery windows, and material availability in real time.",
  },
  {
    title: "AI Analytics",
    description: "Forecast demand from the last 30 days of sales and turn operational signals into action.",
  },
  {
    title: "Shop Floor Control",
    description: "Coordinate machines, work centers, quality checks, and live production statuses from a single control room.",
  },
];

export const industrySolutions = [
  "Manufacturing",
  "Automotive",
  "Electronics",
  "Food & Beverage",
];

import { ArrowRightLeft, FileClock, Truck } from "lucide-react";

import { CreateOrderDialog } from "@/components/erp/create-order-dialog";
import { KpiCard } from "@/components/erp/kpi-card";
import { PageHeader } from "@/components/erp/page-header";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { purchaseOrders, salesOrders } from "@/lib/demo-data";

export default function OrdersPage() {
  return (
    <div className="space-y-6">
      <PageHeader
        eyebrow="Order orchestration"
        title="Purchase and sales orders"
        description="Create orders, track fulfillment, generate invoices, and monitor supplier delivery commitments."
        action={<CreateOrderDialog />}
      />

      <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-4">
        <KpiCard title="Sales Orders" value={String(salesOrders.length)} delta="+7.4%" detail="Open customer orders" icon={ArrowRightLeft} />
        <KpiCard title="Purchase Orders" value={String(purchaseOrders.length)} delta="+4 new" detail="Material replenishment" icon={Truck} />
        <KpiCard title="Fulfillment Rate" value="94.8%" delta="+2.1%" detail="On-time shipment promise" icon={FileClock} />
        <KpiCard title="Invoices" value="$1.28M" delta="+10.9%" detail="Billable this cycle" icon={ArrowRightLeft} />
      </div>

      <Tabs defaultValue="purchase" className="space-y-4">
        <TabsList className="grid w-full grid-cols-2 border border-slate-200 bg-white md:w-[320px]">
          <TabsTrigger value="purchase">Purchase Orders</TabsTrigger>
          <TabsTrigger value="sales">Sales Orders</TabsTrigger>
        </TabsList>

        <TabsContent value="purchase">
          <Card className="border-slate-200 bg-white text-slate-900 shadow-lg shadow-slate-200/60">
            <CardHeader>
              <CardTitle>Supplier orders</CardTitle>
            </CardHeader>
            <CardContent>
              <Table>
                <TableHeader>
                  <TableRow className="border-slate-200">
                    <TableHead>PO</TableHead>
                    <TableHead>Supplier</TableHead>
                    <TableHead>Expected</TableHead>
                    <TableHead>Items</TableHead>
                    <TableHead>Total</TableHead>
                    <TableHead>Status</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {purchaseOrders.map((order) => (
                    <TableRow key={order.id} className="border-slate-200">
                      <TableCell className="text-slate-600">{order.id}</TableCell>
                      <TableCell className="font-medium text-slate-900">{order.supplier}</TableCell>
                      <TableCell className="text-slate-600">{order.expectedDate}</TableCell>
                      <TableCell className="text-slate-600">{order.items}</TableCell>
                      <TableCell className="text-slate-600">${order.total.toLocaleString()}</TableCell>
                      <TableCell>
                        <Badge className={order.status === "Received" ? "bg-emerald-50 text-emerald-700" : order.status === "In Transit" ? "bg-blue-50 text-blue-700" : "bg-amber-50 text-amber-700"}>
                          {order.status}
                        </Badge>
                      </TableCell>
                    </TableRow>
                  ))}
                </TableBody>
              </Table>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="sales">
          <Card className="border-slate-200 bg-white text-slate-900 shadow-lg shadow-slate-200/60">
            <CardHeader>
              <CardTitle>Customer orders</CardTitle>
            </CardHeader>
            <CardContent>
              <Table>
                <TableHeader>
                  <TableRow className="border-slate-200">
                    <TableHead>SO</TableHead>
                    <TableHead>Customer</TableHead>
                    <TableHead>Order Date</TableHead>
                    <TableHead>Fulfillment</TableHead>
                    <TableHead>Total</TableHead>
                    <TableHead>Status</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {salesOrders.map((order) => (
                    <TableRow key={order.id} className="border-slate-200">
                      <TableCell className="text-slate-600">{order.id}</TableCell>
                      <TableCell className="font-medium text-slate-900">{order.customer}</TableCell>
                      <TableCell className="text-slate-600">{order.orderDate}</TableCell>
                      <TableCell className="text-slate-600">{order.fulfillment}%</TableCell>
                      <TableCell className="text-slate-600">${order.total.toLocaleString()}</TableCell>
                      <TableCell>
                        <Badge className={order.status === "Shipped" ? "bg-emerald-50 text-emerald-700" : order.status === "Picking" ? "bg-blue-50 text-blue-700" : "bg-amber-50 text-amber-700"}>
                          {order.status}
                        </Badge>
                      </TableCell>
                    </TableRow>
                  ))}
                </TableBody>
              </Table>
            </CardContent>
          </Card>
        </TabsContent>
      </Tabs>
    </div>
  );
}

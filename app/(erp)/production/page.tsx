import { Factory, PlayCircle, Settings2, SquareCheckBig } from "lucide-react";

import { KpiCard } from "@/components/erp/kpi-card";
import { PageHeader } from "@/components/erp/page-header";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { machines, workOrders } from "@/lib/demo-data";

const statusBoard = ["Planned", "Running", "Completed"] as const;

export default function ProductionPage() {
  return (
    <div className="space-y-6">
      <PageHeader
        eyebrow="Production control"
        title="Work orders"
        description="Coordinate machines, schedule execution, and monitor the live production board."
      />

      <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-4">
        <KpiCard title="Planned" value="4" delta="+1 today" detail="Queued work orders" icon={Factory} />
        <KpiCard title="Running" value="6" delta="+3.9%" detail="In progress now" icon={PlayCircle} />
        <KpiCard title="Completed" value="5" delta="+11.2%" detail="Finished this cycle" icon={SquareCheckBig} />
        <KpiCard title="Machines" value={String(machines.length)} delta="1 maintenance" detail="Connected equipment" icon={Settings2} />
      </div>

      <div className="grid gap-4 xl:grid-cols-3">
        {statusBoard.map((status) => (
          <Card key={status} className="border-slate-200 bg-white text-slate-900 shadow-lg shadow-slate-200/60">
            <CardHeader>
              <CardTitle className="text-base">{status}</CardTitle>
            </CardHeader>
            <CardContent className="space-y-3">
              {workOrders
                .filter((order) => order.status === status)
                .map((order) => (
                  <div key={order.id} className="rounded-2xl border border-slate-200 bg-slate-50 p-4">
                    <div className="flex items-start justify-between gap-3">
                      <div>
                        <p className="text-sm font-medium text-slate-900">{order.product}</p>
                        <p className="text-xs text-slate-500">
                          {order.machine} · Start {order.startDate}
                        </p>
                      </div>
                      <Badge className="bg-blue-50 text-blue-700">Qty {order.quantity}</Badge>
                    </div>
                  </div>
                ))}
            </CardContent>
          </Card>
        ))}
      </div>

      <Card className="border-slate-200 bg-white text-slate-900 shadow-lg shadow-slate-200/60">
        <CardHeader>
          <CardTitle>Work order table</CardTitle>
        </CardHeader>
        <CardContent>
          <Table>
            <TableHeader>
              <TableRow className="border-slate-200">
                <TableHead>Work Order</TableHead>
                <TableHead>Product</TableHead>
                <TableHead>Machine</TableHead>
                <TableHead>Quantity</TableHead>
                <TableHead>Start Date</TableHead>
                <TableHead>Status</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {workOrders.map((order) => (
                <TableRow key={order.id} className="border-slate-200">
                  <TableCell className="text-slate-600">{order.id}</TableCell>
                  <TableCell className="font-medium text-slate-900">{order.product}</TableCell>
                  <TableCell className="text-slate-600">{order.machine}</TableCell>
                  <TableCell className="text-slate-600">{order.quantity}</TableCell>
                  <TableCell className="text-slate-600">{order.startDate}</TableCell>
                  <TableCell>
                    <Badge className={order.status === "Completed" ? "bg-emerald-50 text-emerald-700" : order.status === "Running" ? "bg-blue-50 text-blue-700" : "bg-amber-50 text-amber-700"}>
                      {order.status}
                    </Badge>
                  </TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </CardContent>
      </Card>
    </div>
  );
}

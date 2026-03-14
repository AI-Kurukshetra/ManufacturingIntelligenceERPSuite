import { Star, TimerReset, Truck } from "lucide-react";

import { KpiCard } from "@/components/erp/kpi-card";
import { PageHeader } from "@/components/erp/page-header";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { suppliers } from "@/lib/demo-data";

export default function SuppliersPage() {
  return (
    <div className="space-y-6">
      <PageHeader
        eyebrow="Supplier network"
        title="Suppliers"
        description="Track delivery performance, supplier ratings, purchase order velocity, and sourcing risk."
      />

      <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-4">
        <KpiCard title="Suppliers" value={String(suppliers.length)} delta="+1 onboarded" detail="Approved vendors" icon={Truck} />
        <KpiCard title="Average Rating" value="4.5" delta="+0.2" detail="Quality and service score" icon={Star} />
        <KpiCard title="On-time Rate" value="93%" delta="+1.7%" detail="Average delivery performance" icon={TimerReset} />
        <KpiCard title="Preferred Partners" value="4" delta="+1 this quarter" detail="Strategic suppliers" icon={Star} />
      </div>

      <Card className="border-slate-200 bg-white text-slate-900 shadow-lg shadow-slate-200/60">
        <CardHeader>
          <CardTitle>Supplier performance</CardTitle>
        </CardHeader>
        <CardContent>
          <Table>
            <TableHeader>
              <TableRow className="border-slate-200">
                <TableHead>Supplier</TableHead>
                <TableHead>Rating</TableHead>
                <TableHead>On-time Rate</TableHead>
                <TableHead>Lead Time</TableHead>
                <TableHead>Annual Spend</TableHead>
                <TableHead>Status</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {suppliers.map((supplier) => (
                <TableRow key={supplier.id} className="border-slate-200">
                  <TableCell className="font-medium text-slate-900">{supplier.name}</TableCell>
                  <TableCell className="text-slate-600">{supplier.rating}</TableCell>
                  <TableCell className="text-slate-600">{supplier.onTimeRate}%</TableCell>
                  <TableCell className="text-slate-600">{supplier.leadTimeDays} days</TableCell>
                  <TableCell className="text-slate-600">${supplier.spend.toLocaleString()}</TableCell>
                  <TableCell>
                    <Badge className={supplier.status === "Preferred" ? "bg-emerald-50 text-emerald-700" : supplier.status === "Standard" ? "bg-blue-50 text-blue-700" : "bg-amber-50 text-amber-700"}>
                      {supplier.status}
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

import { Handshake, Receipt, Users } from "lucide-react";

import { KpiCard } from "@/components/erp/kpi-card";
import { PageHeader } from "@/components/erp/page-header";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { customers } from "@/lib/demo-data";

export default function CustomersPage() {
  return (
    <div className="space-y-6">
      <PageHeader
        eyebrow="Commercial workspace"
        title="Customers"
        description="Manage customer accounts, fulfillment health, account growth, and invoice readiness."
      />

      <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-4">
        <KpiCard title="Customers" value={String(customers.length)} delta="+2 this month" detail="Active accounts" icon={Users} />
        <KpiCard title="Enterprise Mix" value="55%" delta="+3.4%" detail="Large account share" icon={Handshake} />
        <KpiCard title="Invoice Pipeline" value="$2.6M" delta="+8.7%" detail="Open billable orders" icon={Receipt} />
        <KpiCard title="Retention Health" value="91%" delta="+1.1%" detail="Top account stability" icon={Handshake} />
      </div>

      <Card className="border-slate-200 bg-white text-slate-900 shadow-lg shadow-slate-200/60">
        <CardHeader>
          <CardTitle>Customer accounts</CardTitle>
        </CardHeader>
        <CardContent>
          <Table>
            <TableHeader>
              <TableRow className="border-slate-200">
                <TableHead>Customer</TableHead>
                <TableHead>Segment</TableHead>
                <TableHead>Region</TableHead>
                <TableHead>Account Value</TableHead>
                <TableHead>Health</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {customers.map((customer) => (
                <TableRow key={customer.id} className="border-slate-200">
                  <TableCell className="font-medium text-slate-900">{customer.name}</TableCell>
                  <TableCell className="text-slate-600">{customer.segment}</TableCell>
                  <TableCell className="text-slate-600">{customer.region}</TableCell>
                  <TableCell className="text-slate-600">${customer.accountValue.toLocaleString()}</TableCell>
                  <TableCell>
                    <Badge className={customer.health === "Expanding" ? "bg-emerald-50 text-emerald-700" : customer.health === "Stable" ? "bg-blue-50 text-blue-700" : "bg-amber-50 text-amber-700"}>
                      {customer.health}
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

import { AlertTriangle, ShieldCheck, TestTubeDiagonal } from "lucide-react";

import { KpiCard } from "@/components/erp/kpi-card";
import { PageHeader } from "@/components/erp/page-header";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { qualityInspections } from "@/lib/demo-data";

export default function QualityPage() {
  return (
    <div className="space-y-6">
      <PageHeader
        eyebrow="Quality control"
        title="Inspection records"
        description="Capture batch-level inspections, review defect trends, and escalate blocked material before it reaches the line."
      />

      <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-4">
        <KpiCard title="Inspections" value={String(qualityInspections.length)} delta="+5 today" detail="Recorded checks" icon={TestTubeDiagonal} />
        <KpiCard title="Passed" value="78%" delta="+2.8%" detail="First-pass yield" icon={ShieldCheck} />
        <KpiCard title="Review" value="4" delta="-1 today" detail="Needs QA decision" icon={AlertTriangle} />
        <KpiCard title="Blocked" value="2" delta="0 change" detail="Containment batches" icon={AlertTriangle} />
      </div>

      <Card className="border-slate-200 bg-white text-slate-900 shadow-lg shadow-slate-200/60">
        <CardHeader>
          <CardTitle>Quality inspections</CardTitle>
        </CardHeader>
        <CardContent>
          <Table>
            <TableHeader>
              <TableRow className="border-slate-200">
                <TableHead>Inspection</TableHead>
                <TableHead>Product</TableHead>
                <TableHead>Batch</TableHead>
                <TableHead>Status</TableHead>
                <TableHead>Defects</TableHead>
                <TableHead>Date</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {qualityInspections.map((inspection) => (
                <TableRow key={inspection.id} className="border-slate-200">
                  <TableCell className="text-slate-600">{inspection.id}</TableCell>
                  <TableCell className="font-medium text-slate-900">{inspection.product}</TableCell>
                  <TableCell className="text-slate-600">{inspection.batch}</TableCell>
                  <TableCell>
                    <Badge className={inspection.inspectionStatus === "Passed" ? "bg-emerald-50 text-emerald-700" : inspection.inspectionStatus === "Review" ? "bg-blue-50 text-blue-700" : "bg-amber-50 text-amber-700"}>
                      {inspection.inspectionStatus}
                    </Badge>
                  </TableCell>
                  <TableCell className="text-slate-600">{inspection.defects}</TableCell>
                  <TableCell className="text-slate-600">{inspection.date}</TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </CardContent>
      </Card>
    </div>
  );
}

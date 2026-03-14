import Link from "next/link";
import { ArrowRight, BadgeCheck, CircuitBoard, Factory, Globe2, ShieldCheck, Sparkles, Warehouse } from "lucide-react";

import { featureHighlights, industrySolutions, kpis, trustedCompanies } from "@/lib/demo-data";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";

const featureIcons = [Factory, Warehouse, Globe2, Sparkles, ShieldCheck];

export function LandingPage() {
  return (
    <main className="relative overflow-hidden bg-slate-950 text-white">
      <div className="hero-orb left-[-140px] top-16" />
      <div className="hero-orb bottom-[-100px] right-[-80px]" />
      <section className="relative mx-auto max-w-7xl px-6 pb-24 pt-10 lg:px-8">
        <div className="grid gap-12 lg:grid-cols-[1.2fr_0.8fr] lg:items-center">
          <div className="space-y-8">
            <Badge className="border border-cyan-300/20 bg-cyan-300/10 text-cyan-100 hover:bg-cyan-300/10">
              Manufacturing ERP SaaS
            </Badge>
            <div className="space-y-5">
              <h1 className="max-w-3xl text-5xl font-semibold tracking-tight text-white sm:text-6xl">
                Smarter Manufacturing ERP for Modern Factories
              </h1>
              <p className="max-w-2xl text-lg leading-8 text-slate-300">
                AI-powered production planning, inventory intelligence and supply chain visibility.
              </p>
            </div>
            <div className="flex flex-col gap-3 sm:flex-row">
              <a
                href="mailto:demo@manufacturing-intelligence.example"
                className="inline-flex h-11 items-center justify-center rounded-lg bg-cyan-300 px-5 text-sm font-medium text-slate-950 transition hover:bg-cyan-200"
              >
                Request Demo
              </a>
              <Link
                href="/dashboard"
                className="inline-flex h-11 items-center justify-center rounded-lg border border-white/15 bg-white/5 px-5 text-sm font-medium text-white transition hover:bg-white/10"
              >
                View Dashboard
                <ArrowRight className="ml-2 h-4 w-4" />
              </Link>
            </div>
            <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
              {kpis.map((kpi) => (
                <Card key={kpi.label} className="border-white/10 bg-white/[0.04] backdrop-blur">
                  <CardContent className="p-5">
                    <p className="text-sm text-slate-400">{kpi.label}</p>
                    <p className="mt-2 text-2xl font-semibold text-white">{kpi.value}</p>
                    <p className="mt-1 text-xs text-emerald-300">{kpi.delta}</p>
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>
          <Card className="grid-surface border-white/10 bg-slate-900/70 shadow-2xl shadow-cyan-950/20">
            <CardHeader>
              <CardTitle className="flex items-center gap-2 text-white">
                <CircuitBoard className="h-5 w-5 text-cyan-200" />
                Unified plant control tower
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-6">
              <div className="grid gap-4 sm:grid-cols-2">
                <div className="rounded-3xl border border-white/10 bg-white/[0.04] p-4">
                  <p className="text-sm text-slate-400">OEE Uplift</p>
                  <p className="mt-2 text-3xl font-semibold text-white">+18%</p>
                  <p className="text-xs text-slate-400">Through smarter machine sequencing</p>
                </div>
                <div className="rounded-3xl border border-white/10 bg-white/[0.04] p-4">
                  <p className="text-sm text-slate-400">Forecast Confidence</p>
                  <p className="mt-2 text-3xl font-semibold text-white">94%</p>
                  <p className="text-xs text-slate-400">Demand planning from live order data</p>
                </div>
              </div>
              <div className="space-y-4 rounded-3xl border border-white/10 bg-slate-950/70 p-5">
                {[
                  { label: "Production schedule adherence", value: "97.2%" },
                  { label: "Supplier OTIF", value: "93.8%" },
                  { label: "Inventory turns", value: "8.4x" },
                ].map((item) => (
                  <div key={item.label} className="flex items-center justify-between border-b border-white/5 pb-3 last:border-0 last:pb-0">
                    <span className="text-sm text-slate-300">{item.label}</span>
                    <span className="text-sm font-medium text-cyan-100">{item.value}</span>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        </div>
      </section>
      <section className="border-y border-white/10 bg-black/20">
        <div className="mx-auto flex max-w-7xl flex-wrap items-center justify-center gap-6 px-6 py-6 text-sm text-slate-400 lg:px-8">
          <span className="w-full text-center text-xs uppercase tracking-[0.24em] text-slate-500">Trusted by digital manufacturers</span>
          {trustedCompanies.map((company) => (
            <div key={company} className="rounded-full border border-white/10 bg-white/[0.03] px-4 py-2">
              {company}
            </div>
          ))}
        </div>
      </section>
      <section className="mx-auto max-w-7xl px-6 py-24 lg:px-8">
        <div className="mb-10 space-y-3">
          <Badge variant="secondary" className="bg-amber-300/10 text-amber-100">
            Platform Capabilities
          </Badge>
          <h2 className="text-3xl font-semibold tracking-tight">Built for high-velocity operations teams</h2>
          <p className="max-w-2xl text-slate-300">
            Connect planning, warehouse execution, suppliers, customers, and plant analytics in one modern operating system.
          </p>
        </div>
        <div className="grid gap-5 md:grid-cols-2 xl:grid-cols-5">
          {featureHighlights.map((feature, index) => {
            const Icon = featureIcons[index];

            return (
              <Card key={feature.title} className="border-white/10 bg-white/[0.04]">
                <CardHeader className="space-y-4">
                  <div className="w-fit rounded-2xl border border-white/10 bg-white/5 p-3">
                    <Icon className="h-5 w-5 text-cyan-200" />
                  </div>
                  <CardTitle className="text-white">{feature.title}</CardTitle>
                </CardHeader>
                <CardContent className="text-sm leading-6 text-slate-300">{feature.description}</CardContent>
              </Card>
            );
          })}
        </div>
      </section>
      <section className="mx-auto max-w-7xl px-6 pb-24 lg:px-8">
        <div className="rounded-[2rem] border border-white/10 bg-gradient-to-br from-slate-900 to-slate-950 p-8">
          <div className="mb-8 flex flex-col gap-3 md:flex-row md:items-end md:justify-between">
            <div>
              <Badge variant="secondary" className="bg-cyan-300/10 text-cyan-100">
                Industry Solutions
              </Badge>
              <h2 className="mt-4 text-3xl font-semibold">Purpose-built for complex manufacturing footprints</h2>
            </div>
            <p className="max-w-xl text-slate-300">
              Support discrete, batch, and high-mix environments with one ERP backbone across plants and regions.
            </p>
          </div>
          <div className="grid gap-5 md:grid-cols-2 xl:grid-cols-4">
            {industrySolutions.map((industry) => (
              <div key={industry} className="rounded-3xl border border-white/10 bg-white/[0.03] p-6">
                <div className="mb-4 flex h-12 w-12 items-center justify-center rounded-2xl border border-white/10 bg-white/5">
                  <BadgeCheck className="h-5 w-5 text-amber-200" />
                </div>
                <h3 className="text-xl font-medium text-white">{industry}</h3>
                <p className="mt-2 text-sm text-slate-300">
                  Configure workflows, traceability, and KPI views for {industry.toLowerCase()} operations.
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>
      <footer className="border-t border-white/10 bg-black/30">
        <div className="mx-auto flex max-w-7xl flex-col gap-6 px-6 py-10 text-sm text-slate-400 lg:flex-row lg:items-center lg:justify-between lg:px-8">
          <div>
            <p className="font-medium text-white">ManuCore ERP</p>
            <p className="mt-1">Modern SaaS ERP for production, inventory, quality, and supply chain teams.</p>
          </div>
          <div className="flex flex-wrap gap-5">
            <Link href="/" className="hover:text-white">Platform</Link>
            <Link href="/dashboard" className="hover:text-white">Dashboard</Link>
            <Link href="/analytics" className="hover:text-white">Analytics</Link>
            <Link href="/settings" className="hover:text-white">Security</Link>
          </div>
        </div>
      </footer>
    </main>
  );
}

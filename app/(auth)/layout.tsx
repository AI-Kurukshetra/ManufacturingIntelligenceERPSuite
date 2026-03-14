import type { ReactNode } from "react";

export default function AuthLayout({ children }: { children: ReactNode }) {
  return (
    <div className="min-h-screen bg-slate-50">
      <div className="grid min-h-screen grid-cols-1 lg:grid-cols-2">
        <section className="relative flex min-h-[42vh] overflow-hidden bg-gradient-to-br from-slate-900 to-blue-900 lg:min-h-screen">
          <div className="absolute -left-24 top-12 h-64 w-64 rounded-full bg-blue-500/20 blur-3xl" />
          <div className="absolute bottom-0 right-0 h-72 w-72 rounded-full bg-cyan-400/10 blur-3xl" />
          <div className="absolute left-10 top-24 hidden h-40 w-72 rounded-[28px] border border-white/10 bg-white/5 backdrop-blur lg:block" />
          <div className="absolute left-24 top-40 hidden h-24 w-24 rounded-3xl border border-cyan-300/20 bg-cyan-300/10 lg:block" />
          <div className="absolute right-16 top-24 hidden w-72 rounded-[28px] border border-white/10 bg-slate-950/25 p-5 shadow-2xl shadow-slate-950/20 backdrop-blur lg:block">
            <div className="mb-5 flex items-center justify-between">
              <div>
                <p className="text-sm text-blue-100/70">Production throughput</p>
                <p className="mt-1 text-2xl font-semibold text-white">92.4%</p>
              </div>
              <div className="rounded-2xl border border-white/10 bg-white/10 px-3 py-1 text-xs font-medium text-blue-100">
                Live
              </div>
            </div>
            <div className="flex h-28 items-end gap-2">
              <div className="h-10 w-8 rounded-t-xl bg-blue-300/35" />
              <div className="h-16 w-8 rounded-t-xl bg-blue-300/45" />
              <div className="h-20 w-8 rounded-t-xl bg-cyan-300/55" />
              <div className="h-14 w-8 rounded-t-xl bg-blue-300/40" />
              <div className="h-24 w-8 rounded-t-xl bg-cyan-300/70" />
              <div className="h-[4.5rem] w-8 rounded-t-xl bg-blue-300/50" />
            </div>
          </div>
          <div className="absolute bottom-16 right-24 hidden w-80 rounded-[30px] border border-white/10 bg-white/5 p-5 backdrop-blur lg:block">
            <div className="space-y-3">
              <div className="flex items-center justify-between">
                <span className="text-sm text-blue-100/75">Demand signal</span>
                <span className="text-sm font-medium text-white">30 days</span>
              </div>
              <div className="h-2 rounded-full bg-white/10">
                <div className="h-2 w-3/4 rounded-full bg-gradient-to-r from-cyan-300 to-blue-400" />
              </div>
              <div className="grid grid-cols-4 gap-2 pt-2">
                <div className="h-16 rounded-2xl bg-white/10" />
                <div className="h-12 rounded-2xl bg-white/10" />
                <div className="h-20 rounded-2xl bg-cyan-300/20" />
                <div className="h-10 rounded-2xl bg-white/10" />
              </div>
            </div>
          </div>
          <div className="relative z-10 flex h-full w-full items-center justify-start pl-6 pr-6 sm:pl-8 sm:pr-8 lg:pl-16 lg:pr-12">
            <div className="max-w-xl space-y-5 text-left animate-in fade-in-0 slide-in-from-left-6 duration-700">
              <div className="inline-flex w-fit rounded-full border border-white/15 bg-white/10 px-4 py-1.5 text-sm font-medium text-white shadow-lg shadow-blue-950/20 backdrop-blur">
                ManuCore ERP
              </div>
              <h1 className="text-4xl font-semibold tracking-tight text-white sm:text-5xl">
                Welcome to ManuCore ERP
              </h1>
              <p className="text-xl font-medium tracking-tight text-blue-100 sm:text-2xl">
                Smart Manufacturing. Smarter Management.
              </p>
              <p className="text-base leading-7 text-blue-100/80 sm:text-lg">
                Manage production, suppliers, quality checks, and AI demand forecasts from a single ERP workspace.
              </p>
            </div>
          </div>
        </section>
        <section className="flex min-h-[58vh] items-center justify-center bg-white px-6 py-10 sm:px-8 lg:min-h-screen lg:px-12">
          <div className="w-full max-w-md animate-in fade-in-0 slide-in-from-bottom-6 duration-700">
            {children}
          </div>
        </section>
      </div>
    </div>
  );
}

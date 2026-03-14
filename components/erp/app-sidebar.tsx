"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  BarChart3,
  Boxes,
  Factory,
  Gauge,
  LayoutDashboard,
  Settings,
  ShieldCheck,
  ShoppingCart,
  Truck,
  Users,
} from "lucide-react";

import { useUserProfile } from "@/components/providers/user-profile-provider";
import { Badge } from "@/components/ui/badge";
import { Separator } from "@/components/ui/separator";
import { Sheet, SheetContent, SheetDescription, SheetHeader, SheetTitle } from "@/components/ui/sheet";
import { cn } from "@/lib/utils";

const navigation = [
  { title: "Dashboard", href: "/dashboard", icon: LayoutDashboard },
  { title: "Inventory", href: "/inventory", icon: Boxes },
  { title: "Production", href: "/production", icon: Factory },
  { title: "Orders", href: "/orders", icon: ShoppingCart },
  { title: "Suppliers", href: "/suppliers", icon: Truck },
  { title: "Customers", href: "/customers", icon: Users },
  { title: "Quality", href: "/quality", icon: ShieldCheck },
  { title: "Analytics", href: "/analytics", icon: BarChart3 },
  { title: "Settings", href: "/settings", icon: Settings },
];

type AppSidebarProps = {
  mobileOpen: boolean;
  onMobileOpenChange: (open: boolean) => void;
};

function SidebarContentView({
  onNavigate,
}: {
  onNavigate?: () => void;
}) {
  const pathname = usePathname();
  const { profile } = useUserProfile();

  return (
    <div className="flex h-full flex-col bg-white text-slate-900">
      <div className="p-4">
        <div className="flex items-center gap-3 rounded-3xl border border-slate-200 bg-gradient-to-br from-blue-50 to-cyan-50 p-4">
          <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-blue-600 text-white">
            <Gauge className="h-[18px] w-[18px]" />
          </div>
          <div className="min-w-0">
            <p className="truncate text-sm font-semibold text-slate-900">ManuCore ERP</p>
            <p className="text-xs text-slate-500">Cloud-native factory operations</p>
          </div>
        </div>
      </div>

      <Separator className="bg-slate-200" />

      <div className="flex-1 overflow-y-auto p-4">
        <div className="mb-3 px-2">
          <p className="text-xs font-medium uppercase tracking-[0.24em] text-slate-400">Operations</p>
        </div>

        <nav className="space-y-1">
          {navigation.map((item) => {
            const isActive = pathname === item.href;

            return (
              <Link
                key={item.href}
                href={item.href}
                onClick={onNavigate}
                className={cn(
                  "flex items-center gap-3 rounded-2xl px-3 py-3 text-sm font-medium transition",
                  isActive
                    ? "bg-blue-50 text-blue-700 ring-1 ring-blue-200"
                    : "text-slate-600 hover:bg-slate-100 hover:text-slate-900"
                )}
              >
                <item.icon className={cn("h-4 w-4", isActive ? "text-blue-600" : "text-slate-400")} />
                <span>{item.title}</span>
              </Link>
            );
          })}
        </nav>
      </div>

      <div className="p-4">
        <div className="rounded-3xl border border-slate-200 bg-slate-50 p-4">
          <p className="text-xs uppercase tracking-[0.22em] text-slate-500">Factory Pulse</p>
          <div className="mt-3 flex items-center gap-3">
            <div className="h-2.5 w-2.5 rounded-full bg-emerald-500 shadow-[0_0_12px_rgba(34,197,94,0.35)]" />
            <p className="text-sm text-slate-900">92.4% line availability</p>
          </div>
          <p className="mt-2 text-xs text-slate-500">2 plants are on target for today&apos;s takt time.</p>
          <div className="mt-4 rounded-2xl border border-slate-200 bg-white px-3 py-2">
            <p className="text-sm font-medium text-slate-900">{profile.name}</p>
            <p className="truncate text-xs text-slate-500">{profile.email}</p>
          </div>
        </div>
        <Badge variant="secondary" className="mt-4 w-full justify-center bg-emerald-50 py-1.5 text-emerald-700">
          AI planning synced
        </Badge>
      </div>
    </div>
  );
}

export function AppSidebar({ mobileOpen, onMobileOpenChange }: AppSidebarProps) {
  return (
    <>
      <aside
        className="fixed inset-y-0 left-0 z-40 hidden w-[260px] border-r border-slate-200 bg-white/95 backdrop-blur md:flex"
        aria-label="Primary navigation"
      >
        <div className="flex h-screen w-full flex-col">
          <SidebarContentView />
        </div>
      </aside>

      <Sheet open={mobileOpen} onOpenChange={onMobileOpenChange}>
        <SheetContent
          side="left"
          className="w-[260px] border-r border-slate-200 bg-white p-0 text-slate-900 sm:max-w-none"
        >
          <SheetHeader className="sr-only">
            <SheetTitle>ERP navigation</SheetTitle>
            <SheetDescription>Navigate between ManuCore ERP modules.</SheetDescription>
          </SheetHeader>
          <SidebarContentView
            onNavigate={() => onMobileOpenChange(false)}
          />
        </SheetContent>
      </Sheet>
    </>
  );
}

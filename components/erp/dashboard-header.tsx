"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { Bell, ChevronDown, Menu, Search, Sparkles } from "lucide-react";
import { toast } from "sonner";

import { ConfirmActionDialog } from "@/components/erp/confirm-action-dialog";
import { useUserProfile } from "@/components/providers/user-profile-provider";
import { UserAvatar } from "@/components/ui/avatar";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { Input } from "@/components/ui/input";
import { createSupabaseBrowserClient } from "@/lib/supabase/client";

export function DashboardHeader({ onMenuClick }: { onMenuClick: () => void }) {
  const router = useRouter();
  const { profile, resetProfile } = useUserProfile();
  const [isSigningOut, setIsSigningOut] = useState(false);
  const [logoutOpen, setLogoutOpen] = useState(false);

  async function handleSignOut() {
    setIsSigningOut(true);

    try {
      const supabase = createSupabaseBrowserClient();

      if (!supabase) {
        throw new Error("Supabase environment variables are missing.");
      }

      const { error } = await supabase.auth.signOut();

      if (error) {
        throw error;
      }

      resetProfile();

      toast.success("Signed out", {
        description: "You have been securely signed out of the ERP workspace.",
      });
      window.localStorage.removeItem("sb-access-token");
      window.localStorage.removeItem("sb-refresh-token");
      window.location.replace("/login");
    } catch (error) {
      toast.error("Unable to sign out", {
        description: error instanceof Error ? error.message : "Please try again.",
      });
    } finally {
      setIsSigningOut(false);
      setLogoutOpen(false);
    }
  }

  return (
    <>
      <header className="sticky top-0 z-30 border-b border-slate-200/80 bg-white/90 backdrop-blur-xl dark:border-slate-800/80 dark:bg-slate-950/90">
        <div className="flex flex-col gap-3 px-4 py-4 sm:px-6 lg:flex-row lg:items-center lg:justify-between">
          <div className="flex items-center gap-3">
            <Button
              type="button"
              variant="ghost"
              size="icon"
              onClick={onMenuClick}
              className="border border-slate-200 bg-white text-slate-700 hover:bg-slate-100 dark:border-slate-800 dark:bg-slate-900 dark:text-slate-100 dark:hover:bg-slate-800 md:hidden"
            >
              <Menu className="h-4 w-4" />
              <span className="sr-only">Open navigation</span>
            </Button>
            <div className="relative hidden min-w-[320px] md:block">
              <Search className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400 dark:text-slate-500" />
              <Input
                placeholder="Search SKUs, suppliers, orders..."
                className="h-10 border-slate-200 bg-white pl-9 placeholder:text-slate-400 dark:border-slate-800 dark:bg-slate-900 dark:text-slate-100 dark:placeholder:text-slate-500"
              />
            </div>
          </div>
          <div className="flex items-center gap-3">
            <Badge variant="secondary" className="hidden bg-emerald-50 text-emerald-700 dark:bg-emerald-950/40 dark:text-emerald-300 md:flex">
              <Sparkles className="mr-1 h-3.5 w-3.5" />
              AI demand forecast active
            </Badge>
            <Button variant="ghost" size="icon" className="border border-slate-200 bg-white text-slate-700 hover:bg-slate-100 dark:border-slate-800 dark:bg-slate-900 dark:text-slate-100 dark:hover:bg-slate-800">
              <Bell className="h-4 w-4" />
            </Button>
            <DropdownMenu>
              <DropdownMenuTrigger
                render={
                  <button
                    type="button"
                    className="flex items-center gap-3 rounded-full border border-slate-200 bg-white px-2 py-1.5 transition hover:bg-slate-100 dark:border-slate-800 dark:bg-slate-900 dark:hover:bg-slate-800"
                  />
                }
              >
                <UserAvatar name={profile.name} src={profile.avatarUrl} className="h-9 w-9 rounded-full" />
                <span className="hidden text-left sm:block">
                  <span className="block text-sm font-medium text-slate-900 dark:text-slate-100">{profile.name}</span>
                </span>
                <ChevronDown className="hidden h-4 w-4 text-slate-400 sm:block" />
              </DropdownMenuTrigger>
              <DropdownMenuContent align="end" className="w-64 border-slate-200 bg-white p-2 text-slate-900 shadow-xl shadow-slate-200/70 dark:border-slate-800 dark:bg-slate-950 dark:text-slate-100 dark:shadow-black/40">
                <DropdownMenuLabel className="rounded-xl px-2 py-2">
                  <div className="flex items-center gap-3">
                    <UserAvatar name={profile.name} src={profile.avatarUrl} className="h-9 w-9 rounded-full" />
                    <div className="min-w-0">
                      <p className="truncate text-sm font-semibold text-slate-900 dark:text-slate-100">{profile.name}</p>
                      <p className="truncate text-xs text-slate-500 dark:text-slate-400">{profile.email}</p>
                    </div>
                  </div>
                </DropdownMenuLabel>
                <DropdownMenuSeparator className="bg-slate-200 dark:bg-slate-800" />
                <DropdownMenuItem className="rounded-lg" onClick={() => router.push("/profile")}>
                  Profile
                </DropdownMenuItem>
                <DropdownMenuItem className="rounded-lg" onClick={() => router.push("/settings")}>
                  Settings
                </DropdownMenuItem>
                <DropdownMenuSeparator className="bg-slate-200 dark:bg-slate-800" />
                <DropdownMenuItem variant="destructive" className="rounded-lg" onClick={() => setLogoutOpen(true)}>
                  Logout
                </DropdownMenuItem>
              </DropdownMenuContent>
            </DropdownMenu>
          </div>
        </div>
      </header>
      <ConfirmActionDialog
        open={logoutOpen}
        onOpenChange={setLogoutOpen}
        title="Confirm Logout"
        description="Are you sure you want to logout?"
        confirmLabel={isSigningOut ? "Logging out..." : "Logout"}
        loading={isSigningOut}
        onConfirm={handleSignOut}
      />
    </>
  );
}

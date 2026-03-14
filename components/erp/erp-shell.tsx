"use client";

import { useState, type ReactNode } from "react";

import { AppSidebar } from "@/components/erp/app-sidebar";
import { DashboardHeader } from "@/components/erp/dashboard-header";
import { UserProfileProvider } from "@/components/providers/user-profile-provider";

type ErpShellProps = {
  children: ReactNode;
  userEmail: string;
  userName: string;
};

export function ErpShell({ children, userEmail, userName }: ErpShellProps) {
  const [mobileOpen, setMobileOpen] = useState(false);

  return (
    <UserProfileProvider
      initialProfile={{
        name: userName,
        email: userEmail,
        role: "Operations Admin",
        avatarUrl: "/praveen-mali-avatar.svg",
        notificationsEnabled: true,
      }}
    >
      <div className="min-h-screen bg-transparent">
        <div className="flex min-h-screen">
          <AppSidebar
            mobileOpen={mobileOpen}
            onMobileOpenChange={setMobileOpen}
          />
          <div className="flex min-h-screen min-w-0 flex-1 flex-col md:ml-[260px]">
            <DashboardHeader onMenuClick={() => setMobileOpen(true)} />
            <main className="flex-1 px-4 py-6 sm:px-6 lg:px-8">{children}</main>
          </div>
        </div>
      </div>
    </UserProfileProvider>
  );
}

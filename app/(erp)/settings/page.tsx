"use client";

import { useState } from "react";
import { useTheme } from "next-themes";
import { BellRing, KeyRound, Moon, Sun } from "lucide-react";
import { toast } from "sonner";

import { PageHeader } from "@/components/erp/page-header";
import { useUserProfile } from "@/components/providers/user-profile-provider";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { createSupabaseBrowserClient } from "@/lib/supabase/client";

export default function SettingsPage() {
  const { profile, setNotificationsEnabled } = useUserProfile();
  const { theme, setTheme } = useTheme();
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [isUpdatingPassword, setIsUpdatingPassword] = useState(false);

  async function handlePasswordUpdate() {
    if (!password || !confirmPassword) {
      toast.error("Enter both password fields", {
        description: "Provide your new password and confirm it before saving.",
      });
      return;
    }

    if (password !== confirmPassword) {
      toast.error("Passwords do not match", {
        description: "Make sure both password fields are identical.",
      });
      return;
    }

    setIsUpdatingPassword(true);

    try {
      const supabase = createSupabaseBrowserClient();

      if (!supabase) {
        throw new Error("Supabase environment variables are missing.");
      }

      const { error } = await supabase.auth.updateUser({ password });

      if (error) {
        throw error;
      }

      setPassword("");
      setConfirmPassword("");

      toast.success("Password updated", {
        description: "Your ERP account password has been changed successfully.",
      });
    } catch (error) {
      toast.error("Password update failed", {
        description: error instanceof Error ? error.message : "Please try again.",
      });
    } finally {
      setIsUpdatingPassword(false);
    }
  }

  return (
    <div className="space-y-6">
      <PageHeader
        eyebrow="Workspace settings"
        title="Settings"
        description="Control account security, notifications, and visual theme preferences for the ERP workspace."
      />

      <div className="grid gap-4 xl:grid-cols-3">
        <Card className="border-slate-200 bg-white text-slate-900 shadow-lg shadow-slate-200/60 xl:col-span-2">
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <KeyRound className="h-5 w-5 text-blue-600" />
              Change password
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="grid gap-4 md:grid-cols-2">
              <div className="space-y-2">
                <Label htmlFor="new-password">New password</Label>
                <Input id="new-password" type="password" value={password} onChange={(event) => setPassword(event.target.value)} className="border-slate-200 bg-white" />
              </div>
              <div className="space-y-2">
                <Label htmlFor="confirm-password">Confirm password</Label>
                <Input id="confirm-password" type="password" value={confirmPassword} onChange={(event) => setConfirmPassword(event.target.value)} className="border-slate-200 bg-white" />
              </div>
            </div>
            <Button className="bg-blue-600 text-white hover:bg-blue-700" onClick={handlePasswordUpdate} disabled={isUpdatingPassword}>
              {isUpdatingPassword ? "Updating..." : "Update Password"}
            </Button>
          </CardContent>
        </Card>

        <Card className="border-slate-200 bg-white text-slate-900 shadow-lg shadow-slate-200/60">
          <CardHeader>
            <CardTitle>Account</CardTitle>
          </CardHeader>
          <CardContent className="space-y-3">
            <div className="rounded-2xl border border-slate-200 bg-slate-50 p-4">
              <p className="text-sm font-medium text-slate-900">{profile.name}</p>
              <p className="text-sm text-slate-500">{profile.email}</p>
              <Badge className="mt-3 bg-blue-50 text-blue-700">{profile.role}</Badge>
            </div>
          </CardContent>
        </Card>
      </div>

      <div className="grid gap-4 xl:grid-cols-2">
        <Card className="border-slate-200 bg-white text-slate-900 shadow-lg shadow-slate-200/60">
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <BellRing className="h-5 w-5 text-blue-600" />
              Notifications
            </CardTitle>
          </CardHeader>
          <CardContent className="flex items-center justify-between gap-4">
            <div>
              <p className="text-sm font-medium text-slate-900">Operational alerts</p>
              <p className="text-sm text-slate-500">Receive low-stock, quality, and order exception notifications.</p>
            </div>
            <Button
              type="button"
              variant={profile.notificationsEnabled ? "default" : "outline"}
              className={profile.notificationsEnabled ? "bg-blue-600 text-white hover:bg-blue-700" : "border-slate-200 bg-white text-slate-700 hover:bg-slate-100"}
              onClick={() => {
                setNotificationsEnabled(!profile.notificationsEnabled);
                toast.success("Notification preference updated", {
                  description: !profile.notificationsEnabled ? "Notifications enabled." : "Notifications muted.",
                });
              }}
            >
              {profile.notificationsEnabled ? "On" : "Off"}
            </Button>
          </CardContent>
        </Card>

        <Card className="border-slate-200 bg-white text-slate-900 shadow-lg shadow-slate-200/60">
          <CardHeader>
            <CardTitle>Theme</CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <p className="text-sm text-slate-500">Choose how the ERP workspace should appear for your account.</p>
            <div className="flex gap-3">
              <Button
                type="button"
                variant={theme === "light" ? "default" : "outline"}
                className={theme === "light" ? "bg-blue-600 text-white hover:bg-blue-700" : "border-slate-200 bg-white text-slate-700 hover:bg-slate-100"}
                onClick={() => setTheme("light")}
              >
                <Sun className="mr-2 h-4 w-4" />
                Light
              </Button>
              <Button
                type="button"
                variant={theme === "dark" ? "default" : "outline"}
                className={theme === "dark" ? "bg-blue-600 text-white hover:bg-blue-700" : "border-slate-200 bg-white text-slate-700 hover:bg-slate-100"}
                onClick={() => setTheme("dark")}
              >
                <Moon className="mr-2 h-4 w-4" />
                Dark
              </Button>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}

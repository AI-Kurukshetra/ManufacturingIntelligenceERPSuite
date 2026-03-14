"use client";

import { useState } from "react";
import { Camera, Save } from "lucide-react";
import { toast } from "sonner";

import { PageHeader } from "@/components/erp/page-header";
import { useUserProfile } from "@/components/providers/user-profile-provider";
import { UserAvatar } from "@/components/ui/avatar";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";

export default function ProfilePage() {
  const { profile, updateProfile } = useUserProfile();
  const [name, setName] = useState(profile.name);
  const [avatarUrl, setAvatarUrl] = useState(profile.avatarUrl ?? "");
  const [isSaving, setIsSaving] = useState(false);

  function handleFileChange(event: React.ChangeEvent<HTMLInputElement>) {
    const file = event.target.files?.[0];

    if (!file) {
      return;
    }

    const reader = new FileReader();
    reader.onload = () => {
      setAvatarUrl(typeof reader.result === "string" ? reader.result : "");
    };
    reader.readAsDataURL(file);
  }

  function handleSave() {
    setIsSaving(true);

    updateProfile({
      name,
      avatarUrl: avatarUrl || null,
    });

    toast.success("Profile updated", {
      description: "Your name and profile picture have been saved.",
    });

    setTimeout(() => {
      setIsSaving(false);
    }, 300);
  }

  return (
    <div className="space-y-6">
      <PageHeader
        eyebrow="Personal profile"
        title="Profile"
        description="Manage your display name, profile photo, and account details used across the ERP workspace."
      />

      <div className="grid gap-4 xl:grid-cols-[0.9fr_1.1fr]">
        <Card className="border-slate-200 bg-white text-slate-900 shadow-lg shadow-slate-200/60">
          <CardHeader>
            <CardTitle>Account overview</CardTitle>
          </CardHeader>
          <CardContent className="space-y-5">
            <div className="flex flex-col items-center gap-4 rounded-3xl border border-slate-200 bg-slate-50 px-6 py-8 text-center">
              <UserAvatar name={name} src={avatarUrl || null} className="h-24 w-24 text-2xl" />
              <div>
                <p className="text-xl font-semibold text-slate-900">{name}</p>
                <p className="text-sm text-slate-500">{profile.email}</p>
                <p className="mt-1 text-xs uppercase tracking-[0.18em] text-slate-400">{profile.role}</p>
              </div>
            </div>
          </CardContent>
        </Card>

        <Card className="border-slate-200 bg-white text-slate-900 shadow-lg shadow-slate-200/60">
          <CardHeader>
            <CardTitle>Edit profile</CardTitle>
          </CardHeader>
          <CardContent className="space-y-5">
            <div className="space-y-2">
              <Label htmlFor="profile-name">Name</Label>
              <Input id="profile-name" value={name} onChange={(event) => setName(event.target.value)} className="border-slate-200 bg-white" />
            </div>
            <div className="space-y-2">
              <Label htmlFor="profile-email">Email</Label>
              <Input id="profile-email" value={profile.email} disabled className="border-slate-200 bg-slate-50 text-slate-500" />
            </div>
            <div className="space-y-2">
              <Label htmlFor="profile-role">Role</Label>
              <Input id="profile-role" value={profile.role} disabled className="border-slate-200 bg-slate-50 text-slate-500" />
            </div>
            <div className="space-y-3">
              <Label htmlFor="profile-picture">Profile picture</Label>
              <div className="flex flex-col gap-3 sm:flex-row sm:items-center">
                <Input
                  id="profile-picture"
                  type="file"
                  accept="image/*"
                  onChange={handleFileChange}
                  className="border-slate-200 bg-white file:mr-3 file:rounded-md file:border-0 file:bg-blue-50 file:px-3 file:py-1.5 file:text-sm file:font-medium file:text-blue-700"
                />
                <Button type="button" variant="outline" className="border-slate-200 bg-white text-slate-700 hover:bg-slate-100" onClick={() => setAvatarUrl("")}>
                  <Camera className="mr-2 h-4 w-4" />
                  Remove photo
                </Button>
              </div>
            </div>
            <Button className="bg-blue-600 text-white hover:bg-blue-700" onClick={handleSave} disabled={isSaving}>
              <Save className="mr-2 h-4 w-4" />
              {isSaving ? "Saving..." : "Save Profile"}
            </Button>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}

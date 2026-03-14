"use client";

import Link from "next/link";

import { AuthCardShell } from "@/components/auth/auth-card-shell";
import { buttonVariants } from "@/components/ui/button";
import { cn } from "@/lib/utils";

export function ResetPasswordSuccess() {
  return (
    <AuthCardShell
      title="Password Reset Successful"
      description="Your password has been updated. Return to the login screen to access your ERP workspace."
    >
      <Link
        href="/login"
        className={cn(
          buttonVariants({ variant: "default" }),
          "h-11 w-full rounded-lg bg-blue-600 text-white hover:bg-blue-700",
        )}
      >
        Go to Login
      </Link>
    </AuthCardShell>
  );
}

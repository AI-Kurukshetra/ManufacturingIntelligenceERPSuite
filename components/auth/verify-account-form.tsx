"use client";

import type { EmailOtpType } from "@supabase/supabase-js";
import Link from "next/link";
import { useMemo, useState } from "react";
import { useRouter } from "next/navigation";
import { Loader2 } from "lucide-react";
import { toast } from "sonner";

import { AuthCardShell } from "@/components/auth/auth-card-shell";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { createSupabaseBrowserClient } from "@/lib/supabase/client";

const OTP_LENGTH = 6;

type VerifyAccountFormProps = {
  email?: string;
  type?: EmailOtpType;
};

export function VerifyAccountForm({ email, type = "signup" }: VerifyAccountFormProps) {
  const router = useRouter();
  const [digits, setDigits] = useState<string[]>(Array(OTP_LENGTH).fill(""));
  const [error, setError] = useState("");
  const [isSubmitting, setIsSubmitting] = useState(false);

  const token = useMemo(() => digits.join(""), [digits]);

  async function handleVerify() {
    setError("");

    if (!email) {
      setError("Verification email is missing. Open the code entry link from your inbox or sign up again.");
      return;
    }

    if (token.length !== OTP_LENGTH) {
      setError("Enter the full 6-digit verification code.");
      return;
    }

    const supabase = createSupabaseBrowserClient();

    if (!supabase) {
      setError("Supabase environment variables are missing. Set them before verifying your account.");
      return;
    }

    setIsSubmitting(true);

    const { error: verifyError } = await supabase.auth.verifyOtp({
      email,
      token,
      type,
    });

    setIsSubmitting(false);

    if (verifyError) {
      setError(verifyError.message);
      return;
    }

    toast.success("Account verified", {
      description: "Your manufacturing workspace is ready.",
    });
    router.replace("/dashboard");
    router.refresh();
  }

  return (
    <AuthCardShell
      title="Verify your account"
      description="Enter the 6-digit code sent to your email to finish setting up your ERP workspace."
    >
      <div className="space-y-4">
        <div className="grid grid-cols-6 gap-2">
          {digits.map((digit, index) => (
            <Input
              key={index}
              inputMode="numeric"
              maxLength={1}
              value={digit}
              onChange={(event) => {
                const nextValue = event.target.value.replace(/\D/g, "").slice(-1);
                setDigits((current) => {
                  const next = [...current];
                  next[index] = nextValue;
                  return next;
                });

                if (nextValue) {
                  const nextInput = document.querySelector<HTMLInputElement>(`input[data-otp-index="${index + 1}"]`);
                  nextInput?.focus();
                }
              }}
              onKeyDown={(event) => {
                if (event.key === "Backspace" && !digits[index] && index > 0) {
                  const previousInput = document.querySelector<HTMLInputElement>(`input[data-otp-index="${index - 1}"]`);
                  previousInput?.focus();
                }
              }}
              data-otp-index={index}
              className="h-12 rounded-lg border-slate-300 bg-white px-0 text-center text-lg font-semibold"
            />
          ))}
        </div>
        {email ? <p className="text-sm text-slate-500">Verification code sent to {email}</p> : null}
        {error ? <p className="text-sm font-medium text-rose-600">{error}</p> : null}
        <Button
          type="button"
          className="h-11 w-full rounded-lg bg-blue-600 text-white hover:bg-blue-700"
          onClick={handleVerify}
          disabled={isSubmitting}
        >
          {isSubmitting ? <Loader2 className="h-4 w-4 animate-spin" /> : null}
          Verify
        </Button>
      </div>
      <p className="text-sm text-slate-500">
        Need a different account?{" "}
        <Link href="/signup" className="font-medium text-blue-600 hover:text-blue-700">
          Create Account
        </Link>
      </p>
    </AuthCardShell>
  );
}

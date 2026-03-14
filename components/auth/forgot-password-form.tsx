"use client";

import Link from "next/link";
import { zodResolver } from "@hookform/resolvers/zod";
import { Loader2 } from "lucide-react";
import { useForm } from "react-hook-form";
import { toast } from "sonner";
import { z } from "zod";

import { AuthCardShell } from "@/components/auth/auth-card-shell";
import { Button } from "@/components/ui/button";
import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage } from "@/components/ui/form";
import { Input } from "@/components/ui/input";
import { createSupabaseBrowserClient } from "@/lib/supabase/client";

const forgotPasswordSchema = z.object({
  email: z.string().email("Enter a valid email address."),
});

type ForgotPasswordValues = z.infer<typeof forgotPasswordSchema>;

export function ForgotPasswordForm() {
  const form = useForm<ForgotPasswordValues>({
    resolver: zodResolver(forgotPasswordSchema),
    defaultValues: {
      email: "",
    },
  });

  async function onSubmit(values: ForgotPasswordValues) {
    form.clearErrors("root");

    const supabase = createSupabaseBrowserClient();

    if (!supabase) {
      form.setError("root", {
        message: "Supabase environment variables are missing. Set them before sending reset links.",
      });
      return;
    }

    const redirectTo =
      typeof window !== "undefined" ? `${window.location.origin}/reset-password` : undefined;

    const { error } = await supabase.auth.resetPasswordForEmail(values.email, {
      redirectTo,
    });

    if (error) {
      form.setError("root", { message: error.message });
      return;
    }

    toast.success("Reset link sent", {
      description: "Check your inbox for password reset instructions.",
    });
    form.reset();
  }

  return (
    <AuthCardShell
      title="Forgot Password"
      description="Enter your account email and we’ll send you a secure password reset link."
    >
      <Form {...form}>
        <form className="space-y-4" onSubmit={form.handleSubmit(onSubmit)}>
          <FormField
            control={form.control}
            name="email"
            render={({ field }) => (
              <FormItem>
                <FormLabel>Email</FormLabel>
                <FormControl>
                  <Input type="email" placeholder="ops@factoryco.com" className="h-11 rounded-lg border-slate-300 bg-white" {...field} />
                </FormControl>
                <FormMessage />
              </FormItem>
            )}
          />
          {form.formState.errors.root ? (
            <p className="text-sm font-medium text-rose-600">{form.formState.errors.root.message}</p>
          ) : null}
          <Button
            type="submit"
            className="h-11 w-full rounded-lg bg-blue-600 text-white hover:bg-blue-700"
            disabled={form.formState.isSubmitting}
          >
            {form.formState.isSubmitting ? <Loader2 className="h-4 w-4 animate-spin" /> : null}
            Send Reset Link
          </Button>
        </form>
      </Form>
      <p className="text-sm text-slate-500">
        Remembered your password?{" "}
        <Link href="/login" className="font-medium text-blue-600 hover:text-blue-700">
          Back to Sign In
        </Link>
      </p>
    </AuthCardShell>
  );
}

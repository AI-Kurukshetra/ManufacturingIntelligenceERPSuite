"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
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

const loginSchema = z.object({
  email: z.string().email("Enter a valid email address."),
  password: z.string().min(8, "Password must be at least 8 characters."),
});

type LoginValues = z.infer<typeof loginSchema>;

function GoogleIcon() {
  return (
    <svg aria-hidden="true" viewBox="0 0 24 24" className="h-4 w-4">
      <path
        d="M21.8 12.23c0-.77-.07-1.5-.2-2.2H12v4.17h5.5a4.7 4.7 0 0 1-2.04 3.08v2.56h3.3c1.93-1.78 3.04-4.4 3.04-7.61Z"
        fill="#4285F4"
      />
      <path
        d="M12 22c2.75 0 5.07-.91 6.76-2.46l-3.3-2.56c-.91.61-2.08.98-3.46.98-2.66 0-4.92-1.8-5.72-4.22H2.87v2.63A10.2 10.2 0 0 0 12 22Z"
        fill="#34A853"
      />
      <path
        d="M6.28 13.74A6.14 6.14 0 0 1 5.96 12c0-.61.11-1.19.32-1.74V7.63H2.87A10.02 10.02 0 0 0 1.8 12c0 1.61.39 3.13 1.07 4.37l3.41-2.63Z"
        fill="#FBBC05"
      />
      <path
        d="M12 6.04c1.49 0 2.82.51 3.87 1.5l2.9-2.9C17.06 3.03 14.75 2 12 2a10.2 10.2 0 0 0-9.13 5.63l3.41 2.63C7.08 7.84 9.34 6.04 12 6.04Z"
        fill="#EA4335"
      />
    </svg>
  );
}

export function LoginForm() {
  const router = useRouter();
  const form = useForm<LoginValues>({
    resolver: zodResolver(loginSchema),
    defaultValues: {
      email: "",
      password: "",
    },
  });

  async function signInWithGoogle() {
    form.clearErrors("root");

    const supabase = createSupabaseBrowserClient();

    if (!supabase) {
      form.setError("root", {
        message: "Supabase environment variables are missing. Set them before signing in.",
      });
      return;
    }

    const { error } = await supabase.auth.signInWithOAuth({
      provider: "google",
      options: {
        redirectTo: `${window.location.origin}/dashboard`,
      },
    });

    if (error) {
      form.setError("root", { message: error.message });
    }
  }

  async function onSubmit(values: LoginValues) {
    form.clearErrors("root");

    const supabase = createSupabaseBrowserClient();

    if (!supabase) {
      form.setError("root", {
        message: "Supabase environment variables are missing. Set them before signing in.",
      });
      return;
    }

    const { error } = await supabase.auth.signInWithPassword({
      email: values.email,
      password: values.password,
    });

    if (error) {
      form.setError("root", { message: error.message });
      return;
    }

    toast.success("Signed in", {
      description: "Redirecting you to the ERP dashboard.",
    });
    router.replace("/dashboard");
    router.refresh();
  }

  return (
    <AuthCardShell
      title="Sign In"
      description="Access your manufacturing workspace, production control, and inventory analytics."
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
                  <Input
                    type="email"
                    autoComplete="email"
                    placeholder="ops@factoryco.com"
                    className="h-11 rounded-lg border-slate-300 bg-white"
                    {...field}
                  />
                </FormControl>
                <FormMessage />
              </FormItem>
            )}
          />
          <FormField
            control={form.control}
            name="password"
            render={({ field }) => (
              <FormItem>
                <div className="flex items-center justify-between">
                  <FormLabel>Password</FormLabel>
                  <Link href="/forgot-password" className="text-sm font-medium text-blue-600 hover:text-blue-700">
                    Forgot Password
                  </Link>
                </div>
                <FormControl>
                  <Input
                    type="password"
                    autoComplete="current-password"
                    placeholder="Enter your password"
                    className="h-11 rounded-lg border-slate-300 bg-white"
                    {...field}
                  />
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
            Sign In
          </Button>
        </form>
      </Form>
      <div className="relative">
        <div className="absolute inset-0 flex items-center">
          <span className="w-full border-t border-slate-200" />
        </div>
        <div className="relative flex justify-center text-xs font-medium uppercase tracking-[0.24em] text-slate-400">
          <span className="bg-white px-3">OR</span>
        </div>
      </div>
      <Button
        type="button"
        variant="outline"
        className="h-11 w-full rounded-lg border-slate-300 bg-white text-slate-700 hover:bg-slate-50"
        onClick={signInWithGoogle}
        disabled={form.formState.isSubmitting}
      >
        <GoogleIcon />
        Continue with Google
      </Button>
      <p className="text-sm text-slate-500">
        New to ManuCore ERP?{" "}
        <Link href="/signup" className="font-medium text-blue-600 hover:text-blue-700">
          Create Account
        </Link>
      </p>
    </AuthCardShell>
  );
}

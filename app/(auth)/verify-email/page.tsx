import type { EmailOtpType } from "@supabase/supabase-js";

import { VerifyAccountForm } from "@/components/auth/verify-account-form";

type VerifyEmailPageProps = {
  searchParams: Promise<{
    email?: string;
    type?: EmailOtpType;
  }>;
};

export default async function VerifyEmailPage({ searchParams }: VerifyEmailPageProps) {
  const params = await searchParams;

  return <VerifyAccountForm email={params.email} type={params.type ?? "signup"} />;
}

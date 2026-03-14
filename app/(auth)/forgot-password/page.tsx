import { redirectAuthenticatedUser } from "@/lib/auth";
import { ForgotPasswordForm } from "@/components/auth/forgot-password-form";

export default async function ForgotPasswordPage() {
  await redirectAuthenticatedUser();
  return <ForgotPasswordForm />;
}

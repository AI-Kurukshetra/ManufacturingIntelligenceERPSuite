import { redirectAuthenticatedUser } from "@/lib/auth";
import { LoginForm } from "@/components/auth/login-form";

export default async function LoginPage() {
  await redirectAuthenticatedUser();
  return <LoginForm />;
}

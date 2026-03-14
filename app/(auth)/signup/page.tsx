import { redirectAuthenticatedUser } from "@/lib/auth";
import { SignupForm } from "@/components/auth/signup-form";

export default async function SignupPage() {
  await redirectAuthenticatedUser();
  return <SignupForm />;
}

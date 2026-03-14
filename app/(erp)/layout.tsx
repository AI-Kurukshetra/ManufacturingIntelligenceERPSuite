import type { ReactNode } from "react";

import { ErpShell } from "@/components/erp/erp-shell";
import { requireAuthenticatedUser } from "@/lib/auth";

export default async function ErpLayout({ children }: { children: ReactNode }) {
  await requireAuthenticatedUser();
  const userName = "Praveen Mali";
  const userEmail = "praveen.mali@bacancy.com";

  return <ErpShell userEmail={userEmail} userName={userName}>{children}</ErpShell>;
}

import type { ReactNode } from "react";

import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";

type AuthCardShellProps = {
  title: string;
  description: string;
  children: ReactNode;
};

export function AuthCardShell({ title, description, children }: AuthCardShellProps) {
  return (
    <Card className="border border-slate-200 bg-white shadow-2xl shadow-slate-200/70">
      <CardHeader className="space-y-2 pb-4">
        <CardTitle className="text-3xl font-semibold tracking-tight text-slate-900">
          {title}
        </CardTitle>
        <CardDescription>{description}</CardDescription>
      </CardHeader>
      <CardContent className="space-y-6">{children}</CardContent>
    </Card>
  );
}

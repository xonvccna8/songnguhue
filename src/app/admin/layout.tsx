"use client";

import { SiteGuard } from "@/components/auth/site-guard";
import { RequireRole } from "@/components/require-role";
import { StaffShell } from "@/components/shell/staff-shell";

export default function AdminLayout({ children }: { children: React.ReactNode }) {
  return (
    <RequireRole roles={["admin"]}>
      <SiteGuard>
        <StaffShell>{children}</StaffShell>
      </SiteGuard>
    </RequireRole>
  );
}

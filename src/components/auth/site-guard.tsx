"use client";

// Chặn tài khoản đã thuộc không gian/trường khác khi vào trang giáo viên của trang này
import { useEffect, useRef } from "react";
import { useRouter } from "next/navigation";
import { toast } from "sonner";
import { api } from "@/lib/api-client";
import { useAuth } from "@/lib/auth/auth-context";

export function SiteGuard({ children }: { children: React.ReactNode }) {
  const { status, role, signOut, refreshClaims } = useAuth();
  const router = useRouter();
  const checked = useRef(false);

  useEffect(() => {
    if (status !== "signed-in" || role === "student" || checked.current) return;
    checked.current = true;
    api<{ role?: string; message?: string; changed?: boolean }>("/api/auth/register", { method: "POST" })
      .then(async (r) => {
        // Quyền vừa đổi (vd chuyển sang trường riêng của trang này) → lấy token mới
        if (r.changed) await refreshClaims();
        if (r.role !== "foreign") return;
        toast.error(r.message || "Tài khoản thuộc không gian giáo viên khác.");
        await signOut();
        router.replace("/login");
      })
      .catch(() => {
        /* lỗi mạng: để trang tiếp tục; API lớp vẫn chặn */
      });
  }, [status, role, signOut, router, refreshClaims]);

  return children;
}

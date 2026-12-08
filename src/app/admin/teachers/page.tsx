"use client";

import { useCallback, useEffect, useState } from "react";
import Link from "next/link";
import { RefreshCw, Search, ShieldCheck } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { api, errorMessage } from "@/lib/api-client";
import { useAuth } from "@/lib/auth/auth-context";
import type { DirectoryAccount } from "@/lib/admin-directory";

const roles = { admin: "Quản trị", teacher: "Giáo viên", pending: "Chờ duyệt" };
const subjects: Record<string, string> = { sinh: "Sinh học", hoa: "Hóa học", ly: "Vật lý", toan: "Toán" };

export default function AllTeachersPage() {
  const { claims } = useAuth();
  const [users, setUsers] = useState<DirectoryAccount[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [search, setSearch] = useState("");
  const load = useCallback(() => api<{ users: DirectoryAccount[] }>("/api/admin/teachers")
    .then((result) => { setUsers(result.users); setError(""); })
    .catch((e) => setError(errorMessage(e)))
    .finally(() => setLoading(false)), []);
  useEffect(() => { if (claims.directoryAdmin) void load(); }, [claims.directoryAdmin, load]);
  if (!claims.directoryAdmin) return <div className="mx-auto max-w-3xl p-8"><h1 className="text-2xl font-extrabold">Tất cả giáo viên</h1><p className="mt-3">Tài khoản chưa được cấp quyền xem danh sách này.</p><Link href="/admin" className="mt-4 inline-block text-blue-dk underline">Về quản trị trường</Link></div>;
  const needle = search.trim().toLocaleLowerCase("vi");
  const filtered = users.filter((u) => `${u.displayName} ${u.email ?? ""} ${u.schoolName ?? ""} ${u.schoolId ?? ""}`.toLocaleLowerCase("vi").includes(needle));
  return (
    <div className="mx-auto max-w-7xl px-4 py-6 sm:px-8 sm:py-8">
      <div className="flex flex-wrap items-end justify-between gap-4">
        <div><p className="flex items-center gap-2 text-sm font-semibold text-ink-2"><ShieldCheck className="size-4" /> Quản trị tổng</p><h1 className="mt-1 text-3xl font-extrabold sm:text-4xl">Tất cả tài khoản giáo viên</h1><p className="mt-3 text-sm text-ink-2">Danh sách giáo viên, quản trị viên và tài khoản chờ duyệt của Lớp Song Ngữ ở tất cả các trường.</p></div>
        <Button variant="outline" onClick={() => { setLoading(true); void load(); }} disabled={loading}><RefreshCw className={loading ? "animate-spin" : ""} /> Tải lại</Button>
      </div>
      <div className="card-lsn mt-6 flex flex-wrap items-center gap-4 p-4">
        <p className="text-sm font-semibold">{users.filter((u) => u.role === "teacher").length} giáo viên · {users.length} tài khoản</p>
        <div className="relative min-w-60 flex-1"><Search className="absolute top-2.5 left-3 size-4 text-ink-2" /><Input aria-label="Tìm tài khoản" placeholder="Tìm theo tên, email hoặc trường…" value={search} onChange={(e) => setSearch(e.target.value)} className="h-9 pl-9" /></div>
      </div>
      {error && <p role="alert" className="mt-4 rounded-xl bg-red-50 p-4 text-red-700">{error}</p>}
      <div className="card-lsn mt-5 overflow-x-auto">
        <table className="w-full min-w-[900px] text-left text-sm"><thead><tr className="text-xs font-bold text-ink-2"><th className="p-4">Họ tên / email</th><th className="p-4">Vai trò</th><th className="p-4">Trường</th><th className="p-4">Phân môn</th><th className="p-4">Trạng thái</th><th className="p-4">Đăng nhập gần nhất</th></tr></thead>
          <tbody>{loading ? <tr><td colSpan={6} className="p-6 text-ink-2">Đang tải danh sách…</td></tr> : filtered.length === 0 ? <tr><td colSpan={6} className="p-6 text-ink-2">Không có tài khoản phù hợp.</td></tr> : filtered.map((u) => <tr key={u.uid} className="border-t border-line"><td className="p-4"><p className="font-bold">{u.displayName}</p><p className="mt-1 text-xs text-ink-2">{u.email ?? "Chưa có email"}</p></td><td className="p-4">{roles[u.role]}</td><td className="max-w-64 p-4">{u.schoolName ?? "Chưa gắn trường"}</td><td className="p-4">{u.subject ? subjects[u.subject] ?? u.subject : "—"}</td><td className="p-4"><span className={u.disabled ? "text-red-700" : "text-teal-700"}>{u.disabled ? "Đã khóa" : "Hoạt động"}</span></td><td className="p-4 text-xs text-ink-2">{u.lastSignInTime ? new Date(u.lastSignInTime).toLocaleString("vi-VN", { timeZone: "Asia/Ho_Chi_Minh" }) : "Chưa đăng nhập"}</td></tr>)}</tbody>
        </table>
      </div>
    </div>
  );
}

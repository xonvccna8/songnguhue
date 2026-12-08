import { adminAuth, adminDb } from "@/lib/firebase/admin";
import { buildTeacherDirectory, hasTeacherDirectoryAccess } from "@/lib/admin-directory";
import { COL } from "@/lib/namespace";
import { handle, HttpError, ok, requireAuth } from "@/lib/server/api";
import type { UserRecord } from "firebase-admin/auth";

export const GET = handle(async (req: Request) => {
  const me = await requireAuth(req, ["admin"]);
  // Xét quyền hiện tại trên máy chủ để quyền xem toàn hệ thống bị thu hồi có hiệu lực ngay.
  const auth = adminAuth();
  if (!hasTeacherDirectoryAccess((await auth.getUser(me.uid)).customClaims)) {
    throw new HttpError(403, "Tài khoản chưa được cấp quyền xem tất cả giáo viên.");
  }
  const db = adminDb();
  const [profileSnap, schoolSnap] = await Promise.all([
    db.collection(COL.users).where("role", "in", ["teacher", "admin", "pending"]).get(),
    db.collection(COL.schools).get(),
  ]);
  const accounts: UserRecord[] = [];
  let pageToken: string | undefined;
  do {
    const page = await auth.listUsers(1000, pageToken);
    accounts.push(...page.users);
    pageToken = page.pageToken;
  } while (pageToken);
  const users = buildTeacherDirectory(
    accounts,
    new Map(profileSnap.docs.map((d) => [d.id, d.data()])),
    new Map(schoolSnap.docs.map((d) => [d.id, String(d.get("name") || d.id)])),
  );
  return ok({ users }, 200);
});

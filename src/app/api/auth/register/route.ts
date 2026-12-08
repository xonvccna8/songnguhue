// Gọi sau khi GV/quản trị đăng nhập: tạo hồ sơ lsn_users/{uid}.
// Email trong ADMIN_EMAILS được cấp quyền quản trị lần đầu (Google/đã xác minh; hoặc khi trường chưa có quản trị).
// Tài khoản đã thuộc trường/khác trang → báo foreign (không vào được lớp của giáo viên khác).
import { FieldValue } from "firebase-admin/firestore";
import { adminAuth, adminDb } from "@/lib/firebase/admin";
import { COL, readClaims } from "@/lib/namespace";
import { handle, ok, requireAuth, siteSchoolId } from "@/lib/server/api";
import { setLsnClaims } from "@/lib/server/claims";

export const POST = handle(async (req: Request) => {
  const user = await requireAuth(req);
  if (user.role === "student") return ok({ role: "student", changed: false });

  const db = adminDb();
  const site = siteSchoolId();
  const ref = db.collection(COL.users).doc(user.uid);
  const snap = await ref.get();
  const displayName = user.name || user.email?.split("@")[0] || "Giáo viên";

  // Phiên đăng nhập có thể còn quyền CŨ (vd vừa được chuyển sang trường của trang này) → xét theo quyền hiện tại
  const fresh = readClaims((await adminAuth().getUser(user.uid)).customClaims);
  const stale = fresh.schoolId !== user.schoolId || fresh.role !== user.role;
  if (stale) {
    user.role = fresh.role;
    user.schoolId = fresh.schoolId;
    user.classIds = fresh.classIds;
  }
  // Đã được duyệt ở trường/trang khác → không cho vào quản lý dữ liệu trang này
  if (user.schoolId && user.schoolId !== site && (user.role === "teacher" || user.role === "admin")) {
    return ok({
      role: "foreign",
      changed: false,
      message: "Tài khoản này thuộc không gian của giáo viên khác. Mỗi giáo viên chỉ quản lý học sinh của mình trên trang của mình.",
    });
  }

  if (!snap.exists) {
    await ref.set({
      role: user.role ?? "pending",
      displayName,
      email: user.email ?? null,
      schoolId: user.schoolId ?? null,
      requestedSchoolId: site,
      classIds: [],
      createdAt: FieldValue.serverTimestamp(),
    });
  } else if (!user.role) {
    // Chờ duyệt: gắn yêu cầu vào đúng trang đang đăng nhập để quản trị trang đó duyệt
    await ref.set({ requestedSchoolId: site, displayName, email: user.email ?? null }, { merge: true });
  }

  const adminEmails = (process.env.ADMIN_EMAILS ?? "")
    .split(",")
    .map((e) => e.trim().toLowerCase())
    .filter(Boolean);
  const listed = !!user.email && adminEmails.includes(user.email.toLowerCase());
  const verified = user.emailVerified || user.signInProvider === "google.com";
  // Email chưa xác minh (đăng ký bằng mật khẩu) chỉ được lên quản trị khi trường CHƯA có quản trị nào
  const noAdminYet =
    listed && !verified
      ? (await db.collection(COL.users).where("schoolId", "==", site).where("role", "==", "admin").limit(1).get()).empty
      : false;
  const isBootstrapAdmin = listed && (verified || noAdminYet);

  if (!user.role && isBootstrapAdmin) {
    await db
      .collection(COL.schools)
      .doc(site)
      .set({ name: process.env.DEFAULT_SCHOOL_NAME || "THCS Mẫu" }, { merge: true });
    await setLsnClaims(user.uid, { role: "admin", schoolId: site, classIds: [] });
    await ref.set({ role: "admin", schoolId: site, requestedSchoolId: site }, { merge: true });
    return ok({ role: "admin", changed: true });
  }

  // KHÔNG CẦN DUYỆT: ai đăng ký trên trang này thành giáo viên ngay, chỉ quản lý lớp do mình tạo
  // (lớp chỉ mở cho người có tên trong teacherIds). Tài khoản bị quản trị "Thu hồi" (blocked) thì không tự cấp lại.
  const blocked = snap.exists && snap.data()?.blocked === true;
  if (!user.role && !blocked) {
    await setLsnClaims(user.uid, { role: "teacher", schoolId: site, classIds: [] });
    await ref.set(
      { role: "teacher", schoolId: site, requestedSchoolId: site, subject: "sinh", classIds: [], blocked: false },
      { merge: true }
    );
    return ok({ role: "teacher", changed: true });
  }

  // changed=true → trình duyệt làm mới token để nhận quyền mới
  return ok({ role: user.role ?? "pending", changed: stale });
});

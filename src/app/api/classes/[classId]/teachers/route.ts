// Mời / gỡ đồng nghiệp khỏi lớp: chỉ giáo viên đã được duyệt cùng trường mới được thêm vào teacherIds
import { FieldValue } from "firebase-admin/firestore";
import { adminDb } from "@/lib/firebase/admin";
import { COL, TEACHER_SUBJECT } from "@/lib/namespace";
import { HttpError, getClassForStaff, handle, ok, readJson, requireAuth } from "@/lib/server/api";

export const POST = handle(async (req: Request, ctx: { params: Promise<{ classId: string }> }) => {
  const { classId } = await ctx.params;
  const me = await requireAuth(req, ["teacher", "admin"]);
  const { cls, ref } = await getClassForStaff(classId, me);
  const body = await readJson<{ email?: string; uid?: string; action?: "add" | "remove" }>(req);
  const action = body.action === "remove" ? "remove" : "add";
  const db = adminDb();

  let targetUid = body.uid?.trim() || "";
  if (!targetUid && body.email) {
    const email = body.email.trim().toLowerCase();
    if (!email) throw new HttpError(400, "Nhập email giáo viên cần mời.");
    const found = await db.collection(COL.users).where("email", "==", email).limit(5).get();
    // Một số hồ sơ lưu email đúng chữ hoa/thường → quét thêm theo lower
    let hit = found.docs.find((d) => String(d.get("email") ?? "").toLowerCase() === email);
    if (!hit) {
      const all = await db.collection(COL.users).where("schoolId", "==", me.schoolId).get();
      hit = all.docs.find((d) => String(d.get("email") ?? "").toLowerCase() === email);
    }
    if (!hit) throw new HttpError(404, "Không tìm thấy giáo viên này. Họ cần đăng ký và được duyệt trước.");
    targetUid = hit.id;
  }
  if (!targetUid) throw new HttpError(400, "Thiếu email hoặc mã giáo viên.");
  if (targetUid === me.uid && action === "remove") throw new HttpError(400, "Không thể tự gỡ mình khỏi lớp. Hãy nhờ đồng nghiệp gỡ, hoặc xoá lớp.");

  const targetSnap = await db.collection(COL.users).doc(targetUid).get();
  if (!targetSnap.exists) throw new HttpError(404, "Không tìm thấy tài khoản giáo viên.");
  const target = targetSnap.data()!;
  if (target.schoolId !== me.schoolId) throw new HttpError(403, "Chỉ mời giáo viên cùng không gian/trường của bạn.");
  if (target.role !== "teacher" && target.role !== "admin") throw new HttpError(400, "Tài khoản này chưa được duyệt làm giáo viên.");
  if (target.role === "teacher" && target.subject !== TEACHER_SUBJECT) throw new HttpError(400, "Chỉ mời giáo viên phân môn Sinh đã được duyệt.");

  if (action === "add") {
    if (cls.teacherIds?.includes(targetUid)) return ok({ ok: true, already: true });
    await ref.update({ teacherIds: FieldValue.arrayUnion(targetUid) });
    await targetSnap.ref.set({ classIds: FieldValue.arrayUnion(classId) }, { merge: true });
    return ok({ ok: true, uid: targetUid, displayName: target.displayName });
  }

  if (!cls.teacherIds?.includes(targetUid)) return ok({ ok: true, already: true });
  if ((cls.teacherIds?.length ?? 0) <= 1) throw new HttpError(400, "Lớp cần ít nhất một giáo viên.");
  await ref.update({ teacherIds: FieldValue.arrayRemove(targetUid) });
  await targetSnap.ref.set({ classIds: FieldValue.arrayRemove(classId) }, { merge: true });
  return ok({ ok: true, uid: targetUid });
});

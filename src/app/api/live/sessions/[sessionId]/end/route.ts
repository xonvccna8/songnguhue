// Kết thúc tiết: khoá phiên, tóm tắt kết quả (lưu vào tài liệu phiên), cộng dồn thống kê từng em
import { adminDb } from "@/lib/firebase/admin";
import { COL } from "@/lib/namespace";
import { HttpError, getClassForStaff, handle, ok, requireAuth } from "@/lib/server/api";
import { endSession } from "@/lib/server/end-session";
import type { SessionDoc } from "@/lib/live/types";

export const POST = handle(async (req: Request, ctx: RouteContext<"/api/live/sessions/[sessionId]/end">) => {
  const { sessionId } = await ctx.params;
  const user = await requireAuth(req, ["teacher", "admin"]);
  const ref = adminDb().collection(COL.sessions).doc(sessionId);
  const snap = await ref.get();
  if (!snap.exists) throw new HttpError(404, "Không tìm thấy tiết học.");
  const sess = snap.data() as SessionDoc;
  await getClassForStaff(sess.classId, user);
  if (sess.status === "ended") return ok({ ok: true, already: true });
  await endSession(ref, sess);
  return ok({ ok: true });
});

// Thay kho bài giảng KHTN 8: xoá các tiết cũ (có sao lưu) rồi nạp 18 tiết song ngữ Bài 30–47 (src/lib/lessons/khtn8-tiet.ts).
//   npx tsx scripts/thay-bai-giang.mts --owner=<uid GV> --xoa=<id1,id2,...>            → chỉ liệt kê, không ghi
//   npx tsx scripts/thay-bai-giang.mts --owner=<uid GV> --xoa=<id1,id2,...> --apply    → sao lưu ra data-backup/ rồi mới ghi
// Tiết mới: lsn_lessons/khtn8-bai-30 … -47, trạng thái Đã duyệt, đứng tên GV --owner. Chạy lại chỉ ghi đè đúng 18 tiết này.
import { existsSync, mkdirSync, writeFileSync } from "node:fs";
import { FieldValue } from "firebase-admin/firestore";

if (existsSync(".env.local") && !process.env.FIRESTORE_EMULATOR_HOST) process.loadEnvFile(".env.local");
const { adminDb } = await import("../src/lib/firebase/admin");
const { COL } = await import("../src/lib/namespace");
const { buildAllTiet } = await import("../src/lib/lessons/khtn8-tiet");
const { problemsOf, sanitizeLesson } = await import("../src/lib/lessons/editor");
const { writeLesson } = await import("../src/lib/server/lesson-store");
const { termId } = await import("../src/lib/lessons/terms");

const arg = (k: string) => process.argv.find((a) => a.startsWith(`--${k}=`))?.split("=")[1];
const APPLY = process.argv.includes("--apply");
const ownerId = arg("owner");
const xoa = (arg("xoa") ?? "").split(",").filter(Boolean);

try {
  if (!ownerId) throw new Error("Thiếu --owner=<uid giáo viên đứng tên bài>.");
  const db = adminDb();
  const owner = await db.collection(COL.users).doc(ownerId).get();
  if (!owner.exists || !["teacher", "admin"].includes(owner.get("role"))) throw new Error(`Không tìm thấy giáo viên ${ownerId}.`);
  const ownerName = (owner.get("displayName") as string) ?? "Giáo viên";
  const schoolId = (owner.get("schoolId") as string) ?? null;

  // ---- Dựng + kiểm tra 18 tiết bằng đúng hàm kiểm tra của trình soạn bài ----
  const lessons = buildAllTiet().map((l) => {
    const clean = sanitizeLesson(JSON.parse(JSON.stringify({ meta: l.meta, slides: l.slides })));
    const problems = problemsOf(clean.meta, clean.slides);
    if (problems.length) throw new Error(`${l.id}: ${problems[0].msg}`);
    return { id: l.id, ...clean };
  });

  // ---- Tiết cũ cần xoá ----
  const old = await Promise.all(xoa.map((id) => db.collection(COL.lessons).doc(id).get()));
  const missing = old.filter((s) => !s.exists).map((s) => s.id);
  if (missing.length) throw new Error(`Không có tiết: ${missing.join(", ")}`);
  const live = await db.collection(COL.sessions).where("status", "==", "live").get();
  const busy = live.docs.filter((s) => xoa.includes(s.get("lessonId")));
  if (busy.length) throw new Error("Có lớp đang dạy một trong các tiết cần xoá, hãy đợi kết thúc tiết.");

  console.log(`GV đứng tên: ${ownerName} (${ownerId}) · trường ${schoolId}`);
  console.log(`\nXoá ${old.length} tiết cũ:`);
  for (const s of old) {
    const sess = await db.collection(COL.sessions).where("lessonId", "==", s.id).count().get();
    console.log(`   - ${s.get("title")?.vi} · ${s.get("status")} · ${(s.get("slideIds") ?? []).length} trang · ${sess.data().count} phiên đã dạy`);
  }
  console.log(`\nNạp ${lessons.length} tiết mới (Đã duyệt):`);
  lessons.forEach((l) => console.log(`   + ${l.id} · ${l.meta.title.vi} · ${l.slides.length} trang · ${l.meta.terms.length} từ khoá`));

  if (!APPLY) {
    console.log("\n(Chỉ liệt kê. Chạy lại với --apply để sao lưu rồi ghi.)");
    process.exit(0);
  }

  // ---- Sao lưu đầy đủ (tiết + từng trang + đáp án) trước khi xoá ----
  const backup = await Promise.all(
    old.map(async (s) => ({
      path: s.ref.path,
      data: s.data(),
      slides: (await s.ref.collection(COL.slides).get()).docs.map((d) => ({ id: d.id, data: d.data() })),
      teacher: (await s.ref.collection(COL.teacherKeys).get()).docs.map((d) => ({ id: d.id, data: d.data() })),
    }))
  );
  mkdirSync("data-backup", { recursive: true });
  const file = `data-backup/xoa-bai-giang-${new Date().toISOString().slice(0, 19).replace(/:/g, "-")}.json`;
  writeFileSync(file, JSON.stringify(backup, null, 1));
  console.log(`\n✔ Đã sao lưu ${backup.length} tiết cũ → ${file}`);

  // ---- Xoá tiết cũ (cùng các trang + đáp án) ----
  for (const s of old) {
    const [sl, k] = await Promise.all([s.ref.collection(COL.slides).select().get(), s.ref.collection(COL.teacherKeys).select().get()]);
    const batch = db.batch();
    [...sl.docs, ...k.docs].forEach((d) => batch.delete(d.ref));
    batch.delete(s.ref);
    await batch.commit();
  }
  if (xoa.length) {
    const linked = await db.collection(COL.terms).where("lessonIds", "array-contains-any", xoa.slice(0, 30)).get();
    const batch = db.batch();
    linked.docs.forEach((d) => batch.update(d.ref, { lessonIds: FieldValue.arrayRemove(...xoa) }));
    await batch.commit();
  }
  console.log(`✔ Đã xoá ${old.length} tiết cũ`);

  // ---- Ghi 18 tiết mới (cùng hàm ghi với trình soạn bài) ----
  for (const l of lessons) {
    const ref = db.collection(COL.lessons).doc(l.id);
    const had = (await ref.get()).exists;
    await writeLesson(ref, l.meta, l.slides, {
      status: "approved",
      ownerId,
      ownerName,
      schoolId,
      sourceId: null,
      reviewNote: null,
      approvedAt: FieldValue.serverTimestamp(),
      ...(had ? {} : { createdAt: FieldValue.serverTimestamp() }),
    });
    // Gắn tiết vào thuật ngữ đã có trong ngân hàng (thẻ từ vựng tự học dùng) — như khi quản trị duyệt bài
    const refs = l.meta.terms.map((t) => db.collection(COL.terms).doc(termId(t.en)));
    const snaps = refs.length ? await db.getAll(...refs) : [];
    const batch = db.batch();
    snaps.filter((s) => s.exists).forEach((s) => batch.update(s.ref, { lessonIds: FieldValue.arrayUnion(l.id) }));
    await batch.commit();
  }
  console.log(`✔ Đã nạp ${lessons.length} tiết mới → ${COL.lessons}/khtn8-bai-30 … -47`);
  process.exit(0);
} catch (e) {
  console.error("✘ " + (e instanceof Error ? e.message : e));
  process.exit(1);
}

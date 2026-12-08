// Chỉ giữ dữ liệu KHTN lớp 8: xoá thuật ngữ, học liệu, câu hỏi, tiết học, dự án STEM của lớp 6, 7, 9 trên Firestore.
//   npm run clean:lop8            → chỉ liệt kê (KHÔNG xoá gì)
//   npm run clean:lop8 -- --apply → sao lưu ra data-backup/ rồi mới xoá
// An toàn: KHÔNG đụng dữ liệu của trang Toán cũ (Firebase dùng chung), KHÔNG xoá lớp học / học sinh (chỉ báo để GV tự sửa khối).
import { existsSync, mkdirSync, writeFileSync } from "node:fs";
import type { DocumentSnapshot, QueryDocumentSnapshot } from "firebase-admin/firestore";

if (existsSync(".env.local") && !process.env.FIRESTORE_EMULATOR_HOST) process.loadEnvFile(".env.local");
const { adminDb } = await import("../src/lib/firebase/admin");
const { COL } = await import("../src/lib/namespace");
const { isMathLesson, isMathCurId } = await import("../src/lib/subject");

const APPLY = process.argv.includes("--apply");
const KEEP = 8;

try {
  const db = adminDb();
  const all = async (col: string) => (await db.collection(col).get()).docs;

  // Tiết Toán cũ → để nhận ra thuật ngữ / học liệu Toán (không xoá)
  const lessons = await all(COL.lessons);
  const mathIds = new Set(lessons.filter((d) => isMathLesson(d.data())).map((d) => d.id));
  const isMath = (d: DocumentSnapshot) => {
    const x = d.data() ?? {};
    if (isMathLesson(x) || isMathCurId(x.curLessonId)) return true;
    const ids: string[] = x.lessonIds ?? [];
    return ids.length > 0 && ids.every((id) => mathIds.has(id));
  };
  const otherGrade = (d: DocumentSnapshot) => d.get("grade") !== KEEP && !isMath(d);

  const plan: Record<string, QueryDocumentSnapshot[]> = {
    [COL.terms]: (await all(COL.terms)).filter(otherGrade),
    [COL.resources]: (await all(COL.resources)).filter(otherGrade),
    [COL.questions]: (await all(COL.questions)).filter(otherGrade),
    [COL.lessons]: lessons.filter(otherGrade),
    [COL.projects]: (await all(COL.projects)).filter(otherGrade),
  };
  const classes = (await all(COL.classes)).filter((d) => d.get("grade") !== KEEP);

  for (const [col, docs] of Object.entries(plan)) {
    console.log(`${col}: ${docs.length} mục khác lớp ${KEEP}`);
    docs.slice(0, 40).forEach((d) => console.log(`   - ${d.id} · lớp ${d.get("grade")} · ${d.get("en") ?? d.get("title")?.vi ?? d.get("prompt")?.vi ?? ""}`));
    if (docs.length > 40) console.log(`   … và ${docs.length - 40} mục nữa`);
  }
  if (classes.length) console.log(`Lưu ý: ${classes.length} lớp học không phải khối ${KEEP} (KHÔNG xoá — vào Cài đặt lớp để đổi khối): ${classes.map((c) => `${c.get("name")} (khối ${c.get("grade")})`).join(", ")}`);

  if (!APPLY) {
    console.log("\n(Chỉ liệt kê. Chạy lại với --apply để sao lưu rồi xoá.)");
    process.exit(0);
  }

  // ---- Sao lưu toàn bộ (kể cả trang + đáp án của tiết học) trước khi xoá ----
  const backup: Record<string, unknown[]> = {};
  const subDocs: QueryDocumentSnapshot[] = [];
  for (const [col, docs] of Object.entries(plan)) {
    backup[col] = [];
    for (const d of docs) {
      const entry: Record<string, unknown> = { id: d.id, data: d.data() };
      if (col === COL.lessons || col === COL.projects) {
        for (const sub of await d.ref.listCollections()) {
          const s = await sub.get();
          entry[sub.id] = s.docs.map((x) => ({ id: x.id, data: x.data() }));
          subDocs.push(...s.docs);
        }
      }
      backup[col].push(entry);
    }
  }
  mkdirSync("data-backup", { recursive: true });
  const file = `data-backup/xoa-lop-6-7-9-${new Date().toISOString().slice(0, 19).replace(/:/g, "-")}.json`;
  writeFileSync(file, JSON.stringify(backup, null, 1));
  console.log(`✔ Đã sao lưu → ${file}`);

  const refs = [...subDocs, ...Object.values(plan).flat()].map((d) => d.ref);
  for (let i = 0; i < refs.length; i += 400) {
    const batch = db.batch();
    refs.slice(i, i + 400).forEach((r) => batch.delete(r));
    await batch.commit();
  }
  console.log(`✔ Đã xoá ${refs.length} tài liệu của lớp 6, 7, 9.`);
  process.exit(0);
} catch (e) {
  console.error("✘ " + (e instanceof Error ? e.message : e));
  process.exit(1);
}

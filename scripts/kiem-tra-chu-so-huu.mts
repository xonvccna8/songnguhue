// CHỈ ĐỌC: đếm tiết học, thuật ngữ, học liệu, câu hỏi, dự án, phiên dạy, tin nhắn, bài tập… theo người tạo — không ghi gì.
//   npx tsx scripts/kiem-tra-chu-so-huu.mts
import { existsSync } from "node:fs";

if (existsSync(".env.local") && !process.env.FIRESTORE_EMULATOR_HOST) process.loadEnvFile(".env.local");
const { adminDb, adminAuth } = await import("../src/lib/firebase/admin");
const { COL } = await import("../src/lib/namespace");
const db = adminDb();
const users = new Map((await adminAuth().listUsers(1000)).users.map((u) => [u.uid, u.email ?? u.displayName ?? u.uid]));
const classes = new Map((await db.collection(COL.classes).get()).docs.map((d) => [d.id, `${d.get("name")}[${users.get(d.get("teacherIds")?.[0]) ?? "?"}]`]));

const OWNER = ["ownerId", "teacherId", "createdBy", "authorId", "uid", "fromId", "senderId"];
for (const col of [COL.lessons, COL.terms, COL.resources, COL.questions, COL.projects, COL.sessions, COL.messages, COL.assignments, COL.games, COL.posts]) {
  const docs = (await db.collection(col).get()).docs;
  const tally = new Map<string, number>();
  let sample = "";
  for (const d of docs) {
    const x = d.data();
    const k = OWNER.find((f) => typeof x[f] === "string");
    const owner = k ? users.get(x[k]) ?? `?${x[k]}` : "(không có chủ)";
    const cls = x.classId ? ` → lớp ${classes.get(x.classId) ?? `ĐÃ XOÁ ${x.classId}`}` : "";
    const key = `${owner}${cls} · môn ${x.subject ?? "-"} · khối ${x.grade ?? "-"}${x.schoolId ? ` · trường ${x.schoolId}` : ""}`;
    tally.set(key, (tally.get(key) ?? 0) + 1);
    if (!sample) sample = `fields: ${Object.keys(x).join(",")}`;
  }
  console.log(`\n== ${col}: ${docs.length} · ${sample}`);
  [...tally].sort((a, b) => b[1] - a[1]).forEach(([k, n]) => console.log(`   ${n} × ${k}`));
}
process.exit(0);

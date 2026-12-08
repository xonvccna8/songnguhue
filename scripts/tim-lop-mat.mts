// CHỈ ĐỌC: tìm dấu vết của lớp đã bị xoá (HS, phiên dạy, bài tập… còn trỏ tới classId) — không ghi gì.
//   npx tsx scripts/tim-lop-mat.mts <classId> [<classId> ...]
import { existsSync } from "node:fs";

if (existsSync(".env.local") && !process.env.FIRESTORE_EMULATOR_HOST) process.loadEnvFile(".env.local");
const { adminDb, adminAuth } = await import("../src/lib/firebase/admin");
const { COL } = await import("../src/lib/namespace");
const db = adminDb();

for (const id of process.argv.slice(2)) {
  console.log(`\n######## ${id}`);
  const ref = db.collection(COL.classes).doc(id);
  console.log(`doc lớp còn: ${(await ref.get()).exists}`);
  for (const sub of await ref.listCollections()) {
    const s = await sub.get();
    console.log(`  bộ sưu tập con ${sub.id}: ${s.size} tài liệu`);
    s.docs.slice(0, 3).forEach((d) => console.log(`     · ${d.id} ${JSON.stringify(d.data()).slice(0, 200)}`));
  }
  const users = (await db.collection(COL.users).where("classIds", "array-contains", id).get()).docs;
  const users2 = (await db.collection(COL.users).where("classId", "==", id).get()).docs;
  console.log(`  lsn_users có classIds chứa: ${users.length} · classId==: ${users2.length}`);
  [...users, ...users2].slice(0, 3).forEach((d) => console.log(`     · ${d.id} ${JSON.stringify(d.data()).slice(0, 250)}`));
  for (const col of [COL.sessions, COL.assignments, COL.messages, COL.games, COL.projects, COL.posts, COL.stats]) {
    const q = (await db.collection(col).where("classId", "==", id).get()).docs;
    if (q.length) console.log(`  ${col}: ${q.length} · vd ${JSON.stringify(q[0].data()).slice(0, 250)}`);
  }
  const weekly = (await db.collection(COL.weekly).get()).docs.filter((d) => d.id.startsWith(id));
  if (weekly.length) console.log(`  ${COL.weekly}: ${weekly.length} · vd ${weekly[0].id} ${JSON.stringify(weekly[0].data()).slice(0, 200)}`);
  // HS có claims trỏ tới lớp
  let n = 0;
  let tok: string | undefined;
  do {
    const r = await adminAuth().listUsers(1000, tok);
    for (const u of r.users) if (((u.customClaims?.lsnClasses as string[]) ?? []).includes(id)) n++;
    tok = r.pageToken;
  } while (tok);
  console.log(`  tài khoản Auth có lsnClasses chứa lớp: ${n}`);
}
process.exit(0);

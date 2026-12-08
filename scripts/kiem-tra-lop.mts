// CHỈ ĐỌC: liệt kê toàn bộ lớp (lsn_classes), GV phụ trách, số HS thật, và tài khoản GV (claims) — không ghi gì.
//   npx tsx scripts/kiem-tra-lop.mts
import { existsSync } from "node:fs";

if (existsSync(".env.local") && !process.env.FIRESTORE_EMULATOR_HOST) process.loadEnvFile(".env.local");
const { adminDb, adminAuth } = await import("../src/lib/firebase/admin");
const { COL } = await import("../src/lib/namespace");

const db = adminDb();
const users = (await adminAuth().listUsers(1000)).users;
const byUid = new Map(users.map((u) => [u.uid, u]));
const who = (uid: string) => {
  const u = byUid.get(uid);
  return u ? `${u.displayName ?? "?"} <${u.email ?? "-"}>` : `(uid ${uid} không còn)`;
};

console.log("== Tài khoản có lsnRole ==");
for (const u of users) {
  const c = u.customClaims ?? {};
  if (!c.lsnRole) continue;
  console.log(`- ${u.uid} · ${u.displayName} · ${u.email} · role=${c.lsnRole} subject=${c.lsnSubject ?? "-"} school=${c.lsnSchool ?? "-"} classes=${JSON.stringify(c.lsnClasses ?? [])} · tạo ${u.metadata.creationTime} · đăng nhập ${u.metadata.lastSignInTime}`);
}

const classes = (await db.collection(COL.classes).get()).docs;
console.log(`\n== lsn_classes: ${classes.length} lớp ==`);
for (const c of classes) {
  const x = c.data();
  const st = await c.ref.collection(COL.students).count().get();
  console.log(`- ${c.id} · "${x.name}" · khối ${x.grade} · trường ${x.schoolId} · HS (đếm thật) ${st.data().count} / studentCount ${x.studentCount ?? "-"} · tạo ${x.createdAt?.toDate?.().toISOString?.() ?? "-"} · archived=${x.archived ?? "-"}`);
  for (const t of x.teacherIds ?? []) console.log(`     GV: ${who(t)}`);
  const rest = Object.fromEntries(Object.entries(x).filter(([k]) => !["name", "grade", "schoolId", "teacherIds", "studentCount", "createdAt"].includes(k)));
  console.log(`     khác: ${JSON.stringify(rest).slice(0, 400)}`);
}

const lsnUsers = (await db.collection(COL.users).get()).docs.filter((d) => d.get("role") !== "student");
console.log(`\n== lsn_users (không phải HS): ${lsnUsers.length} ==`);
lsnUsers.forEach((d) => console.log(`- ${d.id} · ${JSON.stringify(d.data()).slice(0, 300)}`));
process.exit(0);

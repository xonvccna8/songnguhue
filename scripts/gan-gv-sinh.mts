// Gán phân môn Sinh cho GV đã có (trang chỉ dạy Sinh — GV chưa gán sẽ bị coi là "chờ duyệt").
//   npx tsx scripts/gan-gv-sinh.mts --email=gv@gmail.com            → chỉ xem, không ghi
//   npx tsx scripts/gan-gv-sinh.mts --email=gv@gmail.com --apply    → sao lưu claims ra data-backup/ rồi mới ghi
// Chỉ thêm claim "lsnSubject" + trường subject trong lsn_users; giữ nguyên lớp, trường và claims của app khác.
import { existsSync, mkdirSync, writeFileSync } from "node:fs";

if (existsSync(".env.local") && !process.env.FIRESTORE_EMULATOR_HOST) process.loadEnvFile(".env.local");
const { adminAuth, adminDb } = await import("../src/lib/firebase/admin");
const { COL } = await import("../src/lib/namespace");
const { readClaims } = await import("../src/lib/namespace");
const { setLsnClaims } = await import("../src/lib/server/claims");

const email = process.argv.find((a) => a.startsWith("--email="))?.split("=")[1];
const APPLY = process.argv.includes("--apply");

try {
  if (!email) throw new Error("Cách dùng: npx tsx scripts/gan-gv-sinh.mts --email=gv@gmail.com [--apply]");
  const u = await adminAuth().getUserByEmail(email);
  const raw = u.customClaims ?? {};
  console.log(`${email} (${u.uid}) · claims hiện tại: ${JSON.stringify(raw)}`);
  if (raw.lsnRole !== "teacher") throw new Error(`Tài khoản không phải GV (lsnRole=${raw.lsnRole ?? "-"}) — không gán.`);
  if (raw.lsnSubject === "sinh") {
    console.log("✔ Đã là GV Sinh, không cần gán.");
    process.exit(0);
  }
  const school = raw.lsnSchool as string | undefined;
  const classIds = (raw.lsnClasses as string[] | undefined) ?? [];
  console.log(`→ Sẽ gán: lsnSubject="sinh" (giữ trường ${school}, lớp ${JSON.stringify(classIds)})`);
  if (!APPLY) {
    console.log("(Chạy thử — thêm --apply để ghi.)");
    process.exit(0);
  }
  mkdirSync("data-backup", { recursive: true });
  const file = `data-backup/claims-${u.uid}-${new Date().toISOString().replace(/[:.]/g, "-")}.json`;
  writeFileSync(file, JSON.stringify({ uid: u.uid, email, customClaims: raw }, null, 2), "utf8");
  await setLsnClaims(u.uid, { role: "teacher", schoolId: school, classIds });
  await adminDb().collection(COL.users).doc(u.uid).set({ subject: "sinh" }, { merge: true });
  const after = (await adminAuth().getUser(u.uid)).customClaims ?? {};
  console.log(`✔ Đã gán. Claims mới: ${JSON.stringify(after)} · vai trò đọc được: ${readClaims(after).role}`);
  console.log(`  Sao lưu claims cũ: ${file}`);
  process.exit(0);
} catch (e) {
  console.error("✘", (e as Error).message);
  process.exit(1);
}

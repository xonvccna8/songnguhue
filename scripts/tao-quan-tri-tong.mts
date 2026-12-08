// Tạo tài khoản mới, chỉ cấp quyền Lớp Song Ngữ và quyền đọc danh bạ giáo viên toàn ứng dụng.
// Không đổi mật khẩu/quyền của tài khoản đã tồn tại.
import { randomBytes } from "node:crypto";
import { mkdirSync, writeFileSync } from "node:fs";
import { Timestamp } from "firebase-admin/firestore";
process.loadEnvFile(".env.local");
const { adminAuth, adminDb } = await import("../src/lib/firebase/admin");
const { setLsnClaims } = await import("../src/lib/server/claims");
const email = process.argv.find((a) => a.startsWith("--email="))?.slice(8) || "quantri.songngu@admin.local";
const schoolId = "hue-phungha";
const auth = adminAuth();
const db = adminDb();
const existing = await auth.getUserByEmail(email).catch((e: { code?: string }) => {
  if (e.code === "auth/user-not-found") return null;
  throw e;
});
if (existing) throw new Error("Email đã có tài khoản. Dừng để tránh thay đổi tài khoản hiện có.");
if (!(await db.collection("lsn_schools").doc(schoolId).get()).exists) throw new Error("Không thấy trường của website cô Hà.");
const password = `SongNgu!${randomBytes(12).toString("base64url")}`;
const user = await auth.createUser({ email, password, displayName: "Quản trị tổng Lớp Song Ngữ", disabled: false });
await setLsnClaims(user.uid, { role: "admin", schoolId, classIds: [], directoryAdmin: true });
await db.collection("lsn_users").doc(user.uid).create({ email, displayName: user.displayName, role: "admin", schoolId, requestedSchoolId: schoolId, classIds: [], createdAt: Timestamp.now() });
mkdirSync("data-backup", { recursive: true });
const credentialsFile = `data-backup/quan-tri-tong-${user.uid}.json`;
writeFileSync(credentialsFile, JSON.stringify({ email, password, uid: user.uid, loginUrl: "https://songngu-khtn.vercel.app/login", directoryUrl: "https://songngu-khtn.vercel.app/admin/teachers" }, null, 2));
console.log(JSON.stringify({ email, uid: user.uid, credentialsFile }));
process.exit(0);

// Tách app sang project Firebase RIÊNG: chép toàn bộ dữ liệu có tiền tố của app (kể cả bộ sưu tập con)
// và tài khoản giáo viên (giữ nguyên mật khẩu) từ project cũ dùng chung sang project mới.
//   npx tsx scripts/tach-firebase.mts --prefix=lsn_ --claim=lsnRole            → chỉ đếm, không ghi
//   npx tsx scripts/tach-firebase.mts --prefix=lsn_ --claim=lsnRole --apply    → chép thật
// Nguồn: khoá FIREBASE_ADMIN_* trong .env.cu (project cũ). Đích: khoá FIREBASE_ADMIN_* trong .env.local (project mới).
// Thông số mã hoá mật khẩu của project cũ: OLD_HASH_* (Authentication → Users → ⋮ → Password hash parameters).
// Chạy lại được: dữ liệu ghi đè đúng id, tài khoản đã có thì bỏ qua. KHÔNG xoá gì ở project cũ.
import { readFileSync } from "node:fs";
import { cert, initializeApp } from "firebase-admin/app";
import { getAuth, type UserImportRecord } from "firebase-admin/auth";
import {
  DocumentReference,
  getFirestore,
  type CollectionReference,
  type Firestore,
} from "firebase-admin/firestore";

const arg = (k: string) => process.argv.find((a) => a.startsWith(`--${k}=`))?.split("=")[1];
const APPLY = process.argv.includes("--apply");
const PREFIX = arg("prefix");
const CLAIM = arg("claim");
if (!PREFIX || !CLAIM) throw new Error("Thiếu --prefix=<tiền tố bộ sưu tập> --claim=<tên claim vai trò>");

/** Đọc file .env thành object (không đụng process.env để 2 bộ khoá không lẫn nhau) */
function envOf(file: string): Record<string, string> {
  const out: Record<string, string> = {};
  for (const line of readFileSync(file, "utf8").split(/\r?\n/)) {
    const m = line.match(/^([A-Z0-9_]+)=(.*)$/);
    if (m) out[m[1]] = m[2].replace(/^"(.*)"$/, "$1");
  }
  return out;
}
function appOf(env: Record<string, string>, name: string) {
  const projectId = env.FIREBASE_ADMIN_PROJECT_ID || env.NEXT_PUBLIC_FIREBASE_PROJECT_ID;
  const privateKey = env.FIREBASE_ADMIN_PRIVATE_KEY?.replace(/\\n/g, "\n");
  if (!projectId || !env.FIREBASE_ADMIN_CLIENT_EMAIL || !privateKey) throw new Error(`Thiếu FIREBASE_ADMIN_* cho ${name}`);
  return { projectId, app: initializeApp({ credential: cert({ projectId, clientEmail: env.FIREBASE_ADMIN_CLIENT_EMAIL, privateKey }) }, name) };
}

const oldEnv = envOf(".env.cu");
const newEnv = envOf(".env.local");
const src = appOf(oldEnv, "cu");
const dst = appOf(newEnv, "moi");
if (APPLY && src.projectId === dst.projectId) throw new Error("Project nguồn và đích trùng nhau — chưa đổi .env.local sang project mới?");
const sdb = getFirestore(src.app);
const ddb = getFirestore(dst.app);

/** Tham chiếu tài liệu trỏ về project cũ → đổi sang project mới (giữ nguyên đường dẫn) */
function remap(v: unknown, db: Firestore): unknown {
  if (v instanceof DocumentReference) return db.doc(v.path);
  if (Array.isArray(v)) return v.map((x) => remap(x, db));
  if (v && typeof v === "object" && Object.getPrototypeOf(v) === Object.prototype)
    return Object.fromEntries(Object.entries(v).map(([k, x]) => [k, remap(x, db)]));
  return v;
}

const counts: Record<string, number> = {};
const writer = ddb.bulkWriter();
writer.onWriteError((e) => e.failedAttempts < 5);

/** Chép 1 bộ sưu tập + mọi bộ sưu tập con (kể cả tài liệu "ảo" chỉ có bộ sưu tập con) */
async function copyCol(col: CollectionReference, root: string): Promise<void> {
  const refs = await col.listDocuments();
  for (let i = 0; i < refs.length; i += 300) {
    const part = refs.slice(i, i + 300);
    const snaps = await sdb.getAll(...part);
    for (const s of snaps) {
      if (s.exists) {
        counts[root] = (counts[root] ?? 0) + 1;
        if (APPLY) void writer.set(ddb.doc(s.ref.path), remap(s.data(), ddb) as Record<string, unknown>);
      }
      for (const sub of await s.ref.listCollections()) await copyCol(sub, root);
    }
  }
}

// ---- 1. Dữ liệu Firestore ----
const roots = (await sdb.listCollections()).filter((c) => c.id.startsWith(PREFIX));
console.log(`Nguồn ${src.projectId} → đích ${dst.projectId} · ${roots.length} bộ sưu tập ${PREFIX}*`);
for (const c of roots) {
  await copyCol(c, c.id);
  console.log(`   ${c.id}: ${counts[c.id] ?? 0} tài liệu (gồm bộ sưu tập con)`);
}
if (APPLY) await writer.close();
const total = Object.values(counts).reduce((a, b) => a + b, 0);
console.log(`${APPLY ? "✔ Đã chép" : "Sẽ chép"} ${total} tài liệu`);

// ---- 2. Tài khoản giáo viên/quản trị (email + mật khẩu). Học sinh đăng nhập bằng mã → không cần chép ----
const usersCol = roots.find((c) => c.id === `${PREFIX}users`);
const appUids = new Set(usersCol ? (await usersCol.listDocuments()).map((d) => d.id) : []);
const sauth = getAuth(src.app);
const pick: UserImportRecord[] = [];
let tok: string | undefined;
do {
  const r = await sauth.listUsers(1000, tok);
  for (const u of r.users) {
    if (!appUids.has(u.uid) && !(u.customClaims && CLAIM in u.customClaims)) continue;
    if (u.passwordHash === "UkVEQUNURUQ=") throw new Error("Khoá admin cũ không đọc được mật khẩu đã mã hoá.");
    pick.push({
      uid: u.uid,
      email: u.email,
      emailVerified: u.emailVerified,
      displayName: u.displayName,
      photoURL: u.photoURL,
      disabled: u.disabled,
      customClaims: u.customClaims,
      metadata: { creationTime: u.metadata.creationTime, lastSignInTime: u.metadata.lastSignInTime ?? undefined },
      passwordHash: u.passwordHash ? Buffer.from(u.passwordHash, "base64") : undefined,
      passwordSalt: u.passwordSalt ? Buffer.from(u.passwordSalt, "base64") : undefined,
      providerData: u.providerData
        .filter((p) => p.providerId !== "password")
        .map((p) => ({ uid: p.uid, providerId: p.providerId, email: p.email, displayName: p.displayName, photoURL: p.photoURL })),
    });
  }
  tok = r.pageToken;
} while (tok);
console.log(`Tài khoản cần chép: ${pick.length} (${pick.filter((u) => u.passwordHash).length} có mật khẩu)`);

if (APPLY && pick.length) {
  const need = ["OLD_HASH_KEY", "OLD_HASH_SALT_SEPARATOR", "OLD_HASH_ROUNDS", "OLD_HASH_MEM_COST"].filter((k) => !oldEnv[k]);
  if (need.length) throw new Error(`Thiếu ${need.join(", ")} trong .env.cu`);
  const res = await getAuth(dst.app).importUsers(pick, {
    hash: {
      algorithm: "SCRYPT",
      key: Buffer.from(oldEnv.OLD_HASH_KEY, "base64"),
      saltSeparator: Buffer.from(oldEnv.OLD_HASH_SALT_SEPARATOR, "base64"),
      rounds: Number(oldEnv.OLD_HASH_ROUNDS),
      memoryCost: Number(oldEnv.OLD_HASH_MEM_COST),
    },
  });
  // Lỗi "uid đã tồn tại" khi chạy lại → bỏ qua
  const bad = res.errors.filter((e) => !/exists/i.test(e.error.message));
  bad.forEach((e) => console.log(`   ✘ ${pick[e.index].email}: ${e.error.message}`));
  console.log(`✔ Đã chép ${res.successCount} tài khoản${res.failureCount ? ` · ${res.failureCount} bỏ qua/lỗi` : ""}`);
  if (bad.length) process.exit(1);
}
if (!APPLY) console.log("\n(Chỉ đếm. Chạy lại với --apply để chép.)");
process.exit(0);

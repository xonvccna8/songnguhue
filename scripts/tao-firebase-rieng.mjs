// Tạo project Firebase RIÊNG cho web này (không dùng chung với app nào) và ghi cấu hình mới vào .env.local.
//   node scripts/tao-firebase-rieng.mjs --id=<id project mới> --ten="<tên hiển thị>" --mien=a.vercel.app,b.vercel.app
// Các bước (chạy lại được, bước nào xong rồi thì bỏ qua):
//   1. Tạo project + bật Firebase   2. Firestore (asia-southeast1)   3. Đăng nhập Email/Mật khẩu + tên miền được phép
//   4. Web app → khoá công khai NEXT_PUBLIC_*   5. Khoá máy chủ (service account) → FIREBASE_ADMIN_*
//   6. Ghi .env.local (bản cũ phải được lưu sẵn ở .env.cu)   7. Đăng rules + index của riêng app này
// Cần đã đăng nhập Firebase CLI (npx.cmd firebase login). Không in khoá ra màn hình.
import { execFileSync } from "node:child_process";
import { existsSync, readFileSync, writeFileSync } from "node:fs";
import { homedir } from "node:os";
import { join } from "node:path";

const arg = (k) => process.argv.find((a) => a.startsWith(`--${k}=`))?.slice(k.length + 3);
const ID = arg("id");
const TEN = arg("ten") ?? ID;
const MIEN = (arg("mien") ?? "").split(",").filter(Boolean);
if (!ID) throw new Error("Thiếu --id=<id project mới>");
if (!existsSync(".env.cu")) throw new Error("Chưa lưu cấu hình cũ: copy .env.local thành .env.cu trước.");

const fb = (...a) =>
  execFileSync("npx.cmd", ["firebase", ...a, "--project", ID, "--non-interactive"], { encoding: "utf8", shell: true, stdio: ["ignore", "pipe", "pipe"] });

// ---- Token từ phiên Firebase CLI (giống scripts/deploy-rules.mjs) ----
const cfg = JSON.parse(readFileSync(join(homedir(), ".config", "configstore", "firebase-tools.json"), "utf8"));
const tok = await (
  await fetch("https://oauth2.googleapis.com/token", {
    method: "POST",
    headers: { "Content-Type": "application/x-www-form-urlencoded" },
    body: new URLSearchParams({
      grant_type: "refresh_token",
      refresh_token: cfg.tokens?.refresh_token ?? "",
      client_id: "563584335869-fgrhgmd47bqnekij5i8b5pr03ho849e6.apps.googleusercontent.com",
      client_secret: "j9iVZfS8kkCEFUPaAeJV0sAi",
    }),
  })
).json();
if (!tok.access_token) throw new Error("Chưa đăng nhập Firebase CLI: chạy npx.cmd firebase login");
async function call(method, url, body, quiet404 = false) {
  const r = await fetch(url, {
    method,
    headers: { Authorization: `Bearer ${tok.access_token}`, "Content-Type": "application/json", "x-goog-user-project": ID },
    body: body ? JSON.stringify(body) : undefined,
  });
  const j = await r.json().catch(() => ({}));
  if (quiet404 && r.status === 404) return null;
  if (!r.ok) throw new Error(`${method} ${url.split("?")[0]} → ${r.status} ${j.error?.message ?? ""}`);
  return j;
}
const wait = (ms) => new Promise((r) => setTimeout(r, ms));
async function op(o, base) {
  while (o && !o.done) {
    await wait(3000);
    o = await call("GET", `${base}/${o.name}`);
  }
  if (o?.error) throw new Error(o.error.message);
  return o;
}

// ---- 1. Project ----
const exists = await call("GET", `https://firebase.googleapis.com/v1beta1/projects/${ID}`, null, true).catch(() => null);
if (!exists) {
  console.log(`… Tạo project ${ID}`);
  execFileSync("npx.cmd", ["firebase", "projects:create", ID, "--display-name", `"${TEN}"`, "--non-interactive"], { stdio: "inherit", shell: true });
} else console.log(`✔ Project ${ID} đã có`);

// ---- 2. Firestore ----
const FS = `https://firestore.googleapis.com/v1/projects/${ID}/databases`;
if (!(await call("GET", `${FS}/(default)`, null, true))) {
  await call("POST", "https://serviceusage.googleapis.com/v1/projects/" + ID + "/services/firestore.googleapis.com:enable", {}).then((o) => op(o, "https://serviceusage.googleapis.com/v1"));
  console.log("… Tạo Firestore (asia-southeast1)");
  await op(await call("POST", `${FS}?databaseId=(default)`, { type: "FIRESTORE_NATIVE", locationId: "asia-southeast1" }), "https://firestore.googleapis.com/v1");
}
console.log("✔ Firestore sẵn sàng");

// ---- 3. Đăng nhập Email/Mật khẩu + tên miền ----
await op(await call("POST", `https://serviceusage.googleapis.com/v1/projects/${ID}/services/identitytoolkit.googleapis.com:enable`, {}), "https://serviceusage.googleapis.com/v1");
const IDT = `https://identitytoolkit.googleapis.com/admin/v2/projects/${ID}/config`;
const domains = [...new Set(["localhost", `${ID}.firebaseapp.com`, `${ID}.web.app`, ...MIEN])];
await call("PATCH", `${IDT}?updateMask=signIn.email.enabled,signIn.email.passwordRequired,authorizedDomains`, {
  signIn: { email: { enabled: true, passwordRequired: true } },
  authorizedDomains: domains,
});
console.log(`✔ Bật đăng nhập Email/Mật khẩu · tên miền: ${domains.join(", ")}`);

// ---- 4. Web app ----
const FBA = `https://firebase.googleapis.com/v1beta1/projects/${ID}/webApps`;
let app = (await call("GET", FBA)).apps?.find((a) => a.state === "ACTIVE");
if (!app) {
  app = (await op(await call("POST", FBA, { displayName: TEN }), "https://firebase.googleapis.com/v1beta1")).response;
  console.log("✔ Tạo web app");
}
const web = await call("GET", `https://firebase.googleapis.com/v1beta1/${app.name}/config`);

// ---- 5. Khoá máy chủ ----
const sas = (await call("GET", `https://iam.googleapis.com/v1/projects/${ID}/serviceAccounts`)).accounts ?? [];
const sa = sas.find((a) => a.email.startsWith("firebase-adminsdk"));
if (!sa) throw new Error("Chưa có service account firebase-adminsdk (đợi 1 phút rồi chạy lại).");
const cur = readFileSync(".env.local", "utf8");
let adminEmail = sa.email;
let privateKey = null;
if (!cur.includes(`FIREBASE_ADMIN_CLIENT_EMAIL=${sa.email}`)) {
  const key = await call("POST", `https://iam.googleapis.com/v1/${sa.name}/keys`, {});
  privateKey = JSON.parse(Buffer.from(key.privateKeyData, "base64").toString("utf8")).private_key;
  console.log("✔ Tạo khoá máy chủ (không in ra)");
}

// ---- 6. Ghi .env.local ----
const set = {
  NEXT_PUBLIC_FIREBASE_API_KEY: web.apiKey,
  NEXT_PUBLIC_FIREBASE_AUTH_DOMAIN: web.authDomain,
  NEXT_PUBLIC_FIREBASE_PROJECT_ID: web.projectId,
  NEXT_PUBLIC_FIREBASE_STORAGE_BUCKET: web.storageBucket ?? `${ID}.firebasestorage.app`,
  NEXT_PUBLIC_FIREBASE_MESSAGING_SENDER_ID: web.messagingSenderId,
  NEXT_PUBLIC_FIREBASE_APP_ID: web.appId,
  FIREBASE_ADMIN_PROJECT_ID: ID,
  FIREBASE_ADMIN_CLIENT_EMAIL: adminEmail,
  ...(privateKey ? { FIREBASE_ADMIN_PRIVATE_KEY: `"${privateKey.replace(/\n/g, "\\n")}"` } : {}),
  // Khoá thông báo đẩy của project cũ không dùng được ở project mới → để trống tới khi tạo khoá mới
  ...(cur.match(/^NEXT_PUBLIC_FIREBASE_PROJECT_ID=(.*)$/m)?.[1] !== ID ? { NEXT_PUBLIC_FIREBASE_VAPID_KEY: "" } : {}),
};
let out = cur
  .split(/\r?\n/)
  .filter((l) => !/^OLD_HASH_|Thong so ma hoa mat khau cua project CU/.test(l))
  .map((l) => {
    const k = l.match(/^([A-Z0-9_]+)=/)?.[1];
    return k && k in set ? `${k}=${set[k]}` : l;
  })
  .join("\n");
for (const [k, v] of Object.entries(set)) if (!new RegExp(`^${k}=`, "m").test(out)) out += `\n${k}=${v}`;
writeFileSync(".env.local", out.replace(/\n*$/, "\n"));
console.log("✔ Đã ghi cấu hình project mới vào .env.local (bản cũ: .env.cu)");

// ---- 7. Rules + index riêng của app ----
console.log("… Đăng rules + index");
fb("deploy", "--only", "firestore:rules,firestore:indexes", "--force");
console.log(`✔ Xong. Project mới: ${ID}`);

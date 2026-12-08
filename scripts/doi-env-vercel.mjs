// Đẩy cấu hình Firebase MỚI (trong .env.local) lên biến môi trường của project Vercel đang liên kết.
//   node scripts/doi-env-vercel.mjs --moi-truong=production[,preview]
// Chỉ đổi các biến NEXT_PUBLIC_FIREBASE_* và FIREBASE_ADMIN_*; khoá máy chủ lưu dạng Secret. Không in giá trị.
// Sau đó cần deploy lại (npx.cmd vercel --prod) thì web mới dùng project mới.
import { execFileSync } from "node:child_process";
import { readFileSync } from "node:fs";

const envs = (process.argv.find((a) => a.startsWith("--moi-truong="))?.split("=")[1] ?? "production").split(",");
const NAMES = [
  "NEXT_PUBLIC_FIREBASE_API_KEY",
  "NEXT_PUBLIC_FIREBASE_AUTH_DOMAIN",
  "NEXT_PUBLIC_FIREBASE_PROJECT_ID",
  "NEXT_PUBLIC_FIREBASE_STORAGE_BUCKET",
  "NEXT_PUBLIC_FIREBASE_MESSAGING_SENDER_ID",
  "NEXT_PUBLIC_FIREBASE_APP_ID",
  "FIREBASE_ADMIN_PROJECT_ID",
  "FIREBASE_ADMIN_CLIENT_EMAIL",
  "FIREBASE_ADMIN_PRIVATE_KEY",
];
const local = Object.fromEntries(
  readFileSync(".env.local", "utf8")
    .split(/\r?\n/)
    .map((l) => l.match(/^([A-Z0-9_]+)=(.*)$/))
    .filter(Boolean)
    .map((m) => [m[1], m[2].replace(/^"(.*)"$/, "$1")])
);
for (const n of NAMES) if (!local[n]) throw new Error(`.env.local thiếu ${n}`);
for (const env of envs) {
  for (const n of NAMES) {
    const secret = n.startsWith("FIREBASE_ADMIN_");
    execFileSync("npx.cmd", ["vercel", "env", "add", n, "-e", env, "--force", secret ? "--sensitive" : "--no-sensitive", "-y"], {
      input: local[n],
      stdio: ["pipe", "ignore", "pipe"],
      shell: true,
    });
    console.log(`✔ ${env}: ${n}`);
  }
}
console.log(`✔ Đã đổi ${NAMES.length} biến · project Firebase mới: ${local.NEXT_PUBLIC_FIREBASE_PROJECT_ID}`);

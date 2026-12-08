// Kết thúc các phiên dạy bị treo (GV quên bấm "Kết thúc tiết") — làm đúng như nút Kết thúc tiết của app.
//   npx tsx scripts/ket-thuc-phien-treo.mts                 → liệt kê phiên còn "đang dạy" quá 3 giờ
//   npx tsx scripts/ket-thuc-phien-treo.mts --apply         → kết thúc các phiên đó
// Giờ kết thúc ghi = lúc bắt đầu + 45 phút (tiết thật), để XP / thi đua tính vào đúng tuần đã dạy.
import { existsSync } from "node:fs";

if (existsSync(".env.local") && !process.env.FIRESTORE_EMULATOR_HOST) process.loadEnvFile(".env.local");
const { adminDb } = await import("../src/lib/firebase/admin");
const { COL } = await import("../src/lib/namespace");
const { endSession } = await import("../src/lib/server/end-session");
type SessionDoc = import("../src/lib/live/types").SessionDoc;

const APPLY = process.argv.includes("--apply");
const STALE_MS = 3 * 3600_000;
const PERIOD_MS = 45 * 60_000;

try {
  const db = adminDb();
  const live = await db.collection(COL.sessions).where("status", "==", "live").get();
  const stale = live.docs.filter((d) => {
    const start = (d.get("createdAt") as { toMillis(): number } | undefined)?.toMillis() ?? 0;
    return Date.now() - start > STALE_MS;
  });
  console.log(`Phiên còn "đang dạy" quá 3 giờ: ${stale.length}`);
  for (const d of stale) {
    const s = d.data() as SessionDoc;
    const cls = (await db.collection(COL.classes).doc(s.classId).get()).get("name");
    const start = s.createdAt?.toMillis() ?? Date.now();
    const n = (await d.ref.collection(COL.participants).count().get()).data().count;
    console.log(`   - ${d.id} · lớp ${cls} · ${s.lessonTitle?.vi} · bắt đầu ${new Date(start).toLocaleString("vi-VN")} · ${n} HS vào lớp`);
    if (APPLY) {
      const sum = await endSession(d.ref, s, Math.min(Date.now(), start + PERIOD_MS));
      console.log(`     ✔ Đã kết thúc (${sum.participants} HS, điểm TB ${sum.avgPoints})`);
    }
  }
  if (!APPLY && stale.length) console.log("\n(Chỉ liệt kê. Chạy lại với --apply để kết thúc.)");
  process.exit(0);
} catch (e) {
  console.error("✘ " + (e instanceof Error ? e.message : e));
  process.exit(1);
}

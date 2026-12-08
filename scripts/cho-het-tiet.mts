// CHỈ ĐỌC: chờ tới khi lớp của cô Hà không còn tiết đang diễn ra (hoặc tiết treo >20 phút không hoạt động)
import { existsSync } from "node:fs";
if (existsSync(".env.local")) process.loadEnvFile(".env.local");
const { adminDb } = await import("../src/lib/firebase/admin");
const HA = "2CcLt20jQ0Mn2maEO5csG5sNfhx2";
for (;;) {
  try {
    const s = (await adminDb().collection("lsn_sessions").where("status", "==", "live").get()).docs.filter((d) => d.get("teacherId") === HA);
    const active = s.filter((d) => Date.now() - (d.get("updatedAt")?.toMillis() ?? 0) < 20 * 60000);
    if (!active.length) { console.log(`HẾT TIẾT ${new Date().toISOString()} · còn ${s.length} phiên live nhưng im >20 phút`); process.exit(0); }
  } catch (e) { console.error(String(e)); }
  await new Promise((r) => setTimeout(r, 60000));
}

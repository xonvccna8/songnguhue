// Ngân hàng câu hỏi dựng sẵn (kho) — KHTN 8 · Vật sống (Bài 30–47). Nạp vào Firestore: npm run seed:bank
import { KHO8_CH7A } from "@/lib/bank/kho/khtn8-ch7a";
import { KHO8_CH7B } from "@/lib/bank/kho/khtn8-ch7b";
import { KHO8_CH8 } from "@/lib/bank/kho/khtn8-ch8";
import type { KhoQuestion } from "@/lib/bank/kho/helpers";

export const BANK_SEED = "kho-bank-khtn8-v1";
export const KHO_BANK: KhoQuestion[] = [...KHO8_CH7A, ...KHO8_CH7B, ...KHO8_CH8];

/** Mã tài liệu cố định: kho8-<bài>-<số> (vd kho8-n8-33-07) */
export const bankDocId = (q: Pick<KhoQuestion, "curLessonId" | "key">) => `kho8-${q.curLessonId}-${q.key}`;

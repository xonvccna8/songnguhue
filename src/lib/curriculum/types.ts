// Khung chương trình KHTN THCS — mạch "Vật sống" (CT GDPT 2018) theo bộ sách Kết nối tri thức
import type { Bi } from "@/lib/live/types";

/** 7 chủ đề Vật sống (màu khớp với dải chủ đề ở trang chủ) */
export type Strand = "tb" | "dd" | "tc" | "ss" | "cn" | "mt" | "dt";

export const STRANDS: Record<Strand, Bi & { color: string }> = {
  tb: { vi: "Tế bào và cơ thể", en: "Cells and organisms", color: "#178A47" },
  dd: { vi: "Đa dạng thế giới sống", en: "Diversity of life", color: "#0C8C9C" },
  tc: { vi: "Trao đổi chất và năng lượng", en: "Metabolism and energy", color: "#5E9E1F" },
  ss: { vi: "Cảm ứng, sinh trưởng, sinh sản", en: "Response, growth, reproduction", color: "#B7860F" },
  cn: { vi: "Cơ thể người", en: "Human body", color: "#D9366F" },
  mt: { vi: "Sinh vật và môi trường", en: "Living things and the environment", color: "#2E7D5B" },
  dt: { vi: "Di truyền và tiến hoá", en: "Genetics and evolution", color: "#7A4CC2" },
};

/** Yêu cầu cần đạt (YCCĐ) — id dạng "n8-30-1" */
export interface Outcome extends Bi {
  id: string;
}

/** Bài trong SGK — id dạng "n8-30" (n = KHTN, lớp 8, bài 30 — giữ số bài như SGK) */
export interface CurLesson extends Bi {
  id: string;
  no: number;
  grade: number;
  chapterId: string;
  outcomes: Outcome[];
}

export interface Chapter extends Bi {
  id: string;
  no: number;
  grade: number;
  strand: Strand;
  lessons: CurLesson[];
}

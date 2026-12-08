// Môn học của ứng dụng: Khoa học tự nhiên (KHTN) THCS — tên môn hiển thị lấy từ đây.
// Kỹ năng câu hỏi (Skill) tách 2 phần: kiến thức môn ("Khoa học") và tiếng Anh ("Ngôn ngữ").
export const SUBJECT = {
  vi: "Khoa học tự nhiên",
  short: "KHTN",
  en: "Natural Science",
  /** Tên ngắn tiếng Anh dùng trên logo, nhãn */
  enShort: "Science",
} as const;

// ---- Dữ liệu của trang Toán cũ ----
// Firebase DÙNG CHUNG với dự án Toán cũ → trang KHTN chỉ ẨN dữ liệu Toán khi hiển thị, KHÔNG xoá / sửa trên Firebase.

/** Mã bài thuộc khung chương trình Toán cũ (vd "k8-15"); khung KHTN dùng "n6-18" */
export const isMathCurId = (id: string | null | undefined) => /^k\d/.test(id ?? "");

/** Tiết học của trang Toán cũ: môn "Toán" hoặc gắn bài SGK Toán */
export const isMathLesson = (l: { subject?: string | null; curLessonId?: string | null }) => l.subject === "Toán" || isMathCurId(l.curLessonId);

/** Thuật ngữ chỉ thuộc các tiết Toán (không gắn tiết nào khác) */
export const isMathTerm = (t: { lessonIds?: string[] }, mathLessonIds: ReadonlySet<string>) =>
  (t.lessonIds?.length ?? 0) > 0 && t.lessonIds!.every((id) => mathLessonIds.has(id));

/** Mô tả ứng dụng (metadata, manifest, chân trang) */
export const APP_DESCRIPTION = `Dạy và học ${SUBJECT.vi} song ngữ Việt – Anh cho THCS`;

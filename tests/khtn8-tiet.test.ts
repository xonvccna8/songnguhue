import { describe, expect, it } from "vitest";
import { buildAllTiet } from "@/lib/lessons/khtn8-tiet";
import { problemsOf, sanitizeLesson } from "@/lib/lessons/editor";

describe("18 tiết song ngữ KHTN 8 (Bài 30–47)", () => {
  const all = buildAllTiet();

  it("đủ 18 bài, mã cố định, đúng thứ tự", () => {
    expect(all.map((l) => l.id)).toEqual(Array.from({ length: 18 }, (_, i) => `khtn8-bai-${30 + i}`));
  });

  it.each(all.map((l) => [l.id, l] as const))("%s qua được kiểm tra của trình soạn bài, đủ điều kiện duyệt", (_, l) => {
    const clean = sanitizeLesson(JSON.parse(JSON.stringify({ meta: l.meta, slides: l.slides })));
    // Trình soạn chỉ được phép chuẩn hoá ghi chú GV (thêm en/vi rỗng); mọi nội dung khác giữ nguyên
    const noNotes = (ss: unknown[]) => JSON.parse(JSON.stringify(ss), (k, v) => (k === "notes" ? undefined : v));
    expect(noNotes(clean.slides)).toEqual(noNotes(l.slides));
    expect(clean.meta.curLessonId).toBe(l.meta.curLessonId);
    expect(problemsOf(clean.meta, clean.slides)).toEqual([]);
    expect(l.meta.terms.length).toBeGreaterThan(0);
    // Mỗi tiết có đủ 4 hoạt động CV 5512, có câu hỏi và luyện nói
    expect(new Set(l.slides.map((s) => s.activity))).toEqual(new Set([1, 2, 3, 4]));
    expect(l.slides.some((s) => s.type === "speak")).toBe(true);
    expect(l.slides.filter((s) => s.question).length).toBeGreaterThanOrEqual(6);
    // Lý thuyết song ngữ: không còn khối chữ thiếu tiếng Anh
    for (const s of l.slides) for (const b of s.blocks) if ("text" in b) expect(b.text.en, `${l.id}/${s.id}`).not.toBe("");
  });
});

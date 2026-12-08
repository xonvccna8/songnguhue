// Bộ dự án STEM mẫu KHTN 8 (Vật sống): đủ số lượng, phủ đủ bài, dữ liệu hợp lệ
import { describe, expect, it } from "vitest";
import { STEM_TEMPLATES, sanitizeProject } from "@/lib/stem/projects";
import { STEM_TEMPLATES_KHTN8 } from "@/lib/stem/templates-khtn8";
import { chaptersOf, curLesson } from "@/lib/curriculum";

const NOW = Date.UTC(2026, 9, 23);
const livingLessons = chaptersOf(8)
  .filter((c) => c.no === 7 || c.no === 8)
  .flatMap((c) => c.lessons.map((l) => l.id));

describe("dự án STEM mẫu KHTN 8", () => {
  it("có ít nhất 20 dự án mới, mã không trùng trong toàn bộ mẫu", () => {
    expect(STEM_TEMPLATES_KHTN8.length).toBeGreaterThanOrEqual(20);
    const ids = STEM_TEMPLATES.map((t) => t.id);
    expect(new Set(ids).size).toBe(ids.length);
  });
  it("gắn đúng bài Vật sống lớp 8 và phủ đủ 18 bài (30–47)", () => {
    STEM_TEMPLATES_KHTN8.forEach((t) => {
      expect(t.grade, t.id).toBe(8);
      expect(livingLessons, t.id).toContain(t.curLessonId);
    });
    const covered = new Set(STEM_TEMPLATES.filter((t) => t.grade === 8).map((t) => t.curLessonId));
    expect(livingLessons.filter((l) => !covered.has(l))).toEqual([]);
  });
  it("song ngữ đầy đủ, có từ vựng, có lưu ý an toàn hoặc tiêu chí; không bị cắt khi lưu", () => {
    STEM_TEMPLATES_KHTN8.forEach((t) => {
      for (const f of [t.title, t.goal, t.brief]) expect(f.en && f.vi, t.id).toBeTruthy();
      expect(t.vocab.length, t.id).toBeGreaterThanOrEqual(3);
      expect(t.brief.vi, t.id).toMatch(/Tiêu chí/);
      expect(t.brief.vi.length, t.id).toBeLessThanOrEqual(2000);
      expect(t.brief.en.length, t.id).toBeLessThanOrEqual(2000);
      expect(t.materials.length, t.id).toBeLessThanOrEqual(600);
      expect(t.title.vi.length, t.id).toBeLessThanOrEqual(160);
      const p = sanitizeProject({ ...t, dueAt: NOW + 14 * 86_400_000 }, NOW);
      if (typeof p === "string") throw new Error(`${t.id}: ${p}`);
      expect(p).toMatchObject({ title: t.title, brief: t.brief, materials: t.materials, curLessonId: t.curLessonId });
    });
  });
  it("bài SGK của dự án phải cùng khối", () => {
    // Trang chỉ dạy lớp 8: khối khác bị từ chối; mã bài không có thật → bỏ gắn bài
    expect(typeof sanitizeProject({ title: { vi: "X" }, grade: 7, curLessonId: "n8-33", dueAt: NOW + 86_400_000 }, NOW)).toBe("string");
    expect(sanitizeProject({ title: { vi: "X" }, grade: 8, curLessonId: "n7-22", dueAt: NOW + 86_400_000 }, NOW)).toMatchObject({ curLessonId: null });
    expect(STEM_TEMPLATES.every((t) => t.grade === 8)).toBe(true);
    expect(curLesson("n8-47")?.vi).toBe("Bảo vệ môi trường");
  });
});

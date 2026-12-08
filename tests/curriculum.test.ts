import { describe, expect, it } from "vitest";
import { CHAPTERS, GRADES, chapterOf, chaptersOf, curLesson, fold, isOutcomeId, outcomesOf, starCounts, starsOf } from "@/lib/curriculum";
import { FRAMES, PHRASES, SYMBOLS, matches, sayOf, searchFrames, searchSymbols } from "@/lib/library";
import { embedUrl, geogebraId, sanitizeResource, youtubeId } from "@/lib/library/resources";
import { sanitizeLesson } from "@/lib/lessons/editor";
import { computeLevel, requirements, type Facts } from "@/lib/progress/levels";
import { masteryByUid } from "@/lib/progress/xp";
import { isMathCurId, isMathLesson, isMathTerm } from "@/lib/subject";

describe("khung chương trình KHTN · Vật sống (KNTT)", () => {
  // Trang chỉ dạy KHTN 8: Vật sống bài 30–47 (Chương 7, 8). Đã gỡ lớp 6, 7, 9.
  it("chỉ còn lớp 8: đủ 18 bài, 2 chương (đối chiếu mục lục SGK)", () => {
    expect(GRADES).toEqual([8]);
    expect([6, 7, 9].map((g) => chaptersOf(g).length)).toEqual([0, 0, 0]);
    expect(chaptersOf(8).map((c) => c.no)).toEqual([7, 8]);
    expect(chaptersOf(8).reduce((s, c) => s + c.lessons.length, 0)).toBe(18);
  });
  it("số bài liên tục đúng như SGK, id duy nhất, không còn mã Toán cũ", () => {
    const nos = chaptersOf(8).flatMap((c) => c.lessons.map((l) => l.no));
    expect(nos).toEqual(Array.from({ length: 18 }, (_, i) => 30 + i));
    const ids = CHAPTERS.flatMap((c) => c.lessons.map((l) => l.id));
    expect(new Set(ids).size).toBe(ids.length);
    expect(ids.every((id) => id.startsWith("n"))).toBe(true);
  });
  it("bài nào cũng có YCCĐ song ngữ", () => {
    CHAPTERS.forEach((c) => c.lessons.forEach((l) => {
      expect(l.outcomes.length).toBeGreaterThan(0);
      l.outcomes.forEach((o) => expect(o.vi && o.en).toBeTruthy());
    }));
    expect(outcomesOf(8).length).toBeGreaterThan(30);
  });
  it("tra cứu bài, chương, YCCĐ", () => {
    expect(curLesson("n8-33")).toMatchObject({ vi: "Máu và hệ tuần hoàn của cơ thể người", grade: 8, chapterId: "n8-c7" });
    expect(chapterOf("n8-44")?.vi).toBe("Sinh vật và môi trường");
    expect(chapterOf("n8-37")?.strand).toBe("cn");
    expect(curLesson("n6-18")).toBeUndefined(); // lớp 6 đã gỡ
    expect(curLesson("n9-50")).toBeUndefined(); // lớp 9 đã gỡ
    expect(isOutcomeId("n8-33-2")).toBe(true);
    expect(isOutcomeId("n8-33-9")).toBe(false);
    expect(curLesson("k8-15")).toBeUndefined(); // mã bài Toán cũ không còn hợp lệ
  });
  it("tìm không dấu", () => {
    expect(fold("Quang hợp ở thực vật")).toBe("quang hop o thuc vat");
    expect(matches("tuan hoan", "Máu và hệ tuần hoàn của cơ thể người")).toBe(true);
  });
});

describe("ẩn dữ liệu Toán cũ (Firebase dùng chung — chỉ ẩn, không xoá)", () => {
  it("nhận ra tiết, học liệu, thuật ngữ Toán", () => {
    expect(isMathLesson({ subject: "Toán", curLessonId: null })).toBe(true);
    expect(isMathLesson({ subject: "", curLessonId: "k7-16" })).toBe(true);
    expect(isMathLesson({ subject: "KHTN", curLessonId: "n6-18" })).toBe(false);
    expect(isMathCurId("k8-15")).toBe(true);
    expect(isMathCurId("n8-33")).toBe(false);
    const math = new Set(["toan7-tam-giac-can"]);
    expect(isMathTerm({ lessonIds: ["toan7-tam-giac-can"] }, math)).toBe(true);
    expect(isMathTerm({ lessonIds: ["toan7-tam-giac-can", "khtn6-te-bao"] }, math)).toBe(false); // dùng chung → vẫn hiện
    expect(isMathTerm({ lessonIds: [] }, math)).toBe(false); // GV tự thêm, chưa gắn tiết
  });
});

describe("Sao thành thạo", () => {
  it("cần đủ số câu và tỉ lệ đúng", () => {
    expect(starsOf(undefined)).toBe(0);
    expect(starsOf({ a: 1, c: 1 })).toBe(0); // 1 câu chưa kết luận được
    expect(starsOf({ a: 2, c: 1 })).toBe(1);
    expect(starsOf({ a: 4, c: 3 })).toBe(2);
    expect(starsOf({ a: 6, c: 6 })).toBe(3);
    expect(starsOf({ a: 10, c: 4 })).toBe(0);
  });
  it("đếm số YCCĐ theo Sao", () => expect(starCounts({ x: { a: 6, c: 6 }, y: { a: 2, c: 1 }, z: { a: 1, c: 0 } })).toEqual({ seen: 3, s1: 2, s2: 1, s3: 1 }));
  it("gom câu trả lời trong tiết theo YCCĐ (luyện nói đạt từ 80)", () => {
    const m = masteryByUid(
      [
        { uid: "a", slideId: "s1", qtype: "mcq", correct: true },
        { uid: "a", slideId: "s2", qtype: "speak", score: 85 },
        { uid: "b", slideId: "s1", qtype: "mcq", correct: false },
        { uid: "b", slideId: "s9", qtype: "mcq", correct: true },
      ],
      (sid) => ({ s1: ["k8-1-1"], s2: ["k8-1-1", "k8-1-2"] })[sid]
    );
    expect(m).toEqual({ a: { "k8-1-1": { a: 2, c: 2 }, "k8-1-2": { a: 1, c: 1 } }, b: { "k8-1-1": { a: 1, c: 0 } } });
  });
  it("điều kiện Sao chỉ xét khi em đã gặp YCCĐ, và không đòi quá 80% số đã gặp", () => {
    const f = (o: Partial<Facts>): Facts => ({ termsLearned: 99, termsAvailable: 0, speakGood: 99, bestStreak: 99, ...o });
    expect(requirements(2, f({})).some((r) => r.vi.includes("1⭐"))).toBe(false);
    const r = requirements(2, f({ outcomesSeen: 3, stars1: 1 })).find((x) => x.vi.includes("1⭐"))!;
    expect(r.goal).toBe(3);
    expect(computeLevel(900, f({ outcomesSeen: 3, stars1: 1 }))).toBe(5); // kẹt ở Tập sự III
    expect(computeLevel(900, f({ outcomesSeen: 3, stars1: 3 }))).toBe(6); // Khám phá I
  });
});

describe("thư viện học liệu dựng sẵn", () => {
  it("đủ số lượng, id duy nhất, đủ 2 thứ tiếng", () => {
    expect(FRAMES).toHaveLength(60);
    expect(PHRASES).toHaveLength(150);
    expect(SYMBOLS.length).toBeGreaterThanOrEqual(30);
    expect(SYMBOLS.every((s) => s.grade === 8)).toBe(true); // bỏ kí hiệu riêng lớp 6, 9
    for (const list of [FRAMES.map((f) => f.id), PHRASES.map((p) => p.id), SYMBOLS.map((s) => s.id)]) expect(new Set(list).size).toBe(list.length);
    FRAMES.forEach((f) => [f.e1, f.e2, f.e3].forEach((t) => expect(t.en && t.vi).toBeTruthy()));
  });
  it("tìm khung câu và kí hiệu", () => {
    expect(searchFrames("disagree").length).toBeGreaterThan(0);
    expect(searchFrames("kinh hien vi").length).toBeGreaterThan(0);
    expect(searchSymbols("huyet ap")[0].sym).toBe("120/80 mmHg");
    expect(sayOf(SYMBOLS.find((s) => s.sym === "CO₂")!)).toBe("carbon dioxide");
    expect(searchSymbols("di hop")).toHaveLength(0); // kí hiệu di truyền lớp 9 đã gỡ
  });
  it("không còn nội dung Toán trong thư viện", () => {
    const all = [...FRAMES.flatMap((f) => [f.e1, f.e2, f.e3]), ...PHRASES, ...SYMBOLS].flatMap((x) => [x.en, x.vi]).join(" ");
    for (const w of ["triangle", "tam giác", "theorem", "định lí", "equation", "phương trình", "angle", "protractor"]) expect(all.toLowerCase()).not.toContain(w);
  });
});

describe("học liệu (link)", () => {
  const ok = { kind: "geogebra", title: { vi: "Hệ tuần hoàn", en: "" }, url: "https://www.geogebra.org/m/abc123XY", grade: 8, curLessonId: "n8-33", note: "" };
  it("nhận link GeoGebra / YouTube và tạo link nhúng", () => {
    expect(geogebraId("https://www.geogebra.org/m/abc123XY")).toBe("abc123XY");
    expect(youtubeId("https://youtu.be/dQw4w9WgXcQ")).toBe("dQw4w9WgXcQ");
    expect(youtubeId("https://www.youtube.com/watch?v=dQw4w9WgXcQ&t=10")).toBe("dQw4w9WgXcQ");
    expect(embedUrl({ kind: "video", url: "https://youtu.be/dQw4w9WgXcQ" })).toContain("youtube-nocookie.com/embed/dQw4w9WgXcQ");
    expect(embedUrl({ kind: "worksheet", url: "https://docs.google.com/x" })).toBeNull();
  });
  it("kiểm tra dữ liệu GV nhập", () => {
    expect(typeof sanitizeResource(ok)).toBe("object");
    expect(sanitizeResource({ ...ok, url: "http://www.geogebra.org/m/abc123XY" })).toMatch(/https/);
    expect(sanitizeResource({ ...ok, url: "https://evil.com/m/abc" })).toMatch(/GeoGebra/);
    expect(sanitizeResource({ ...ok, kind: "video", url: "https://vimeo.com/1" })).toMatch(/YouTube/);
    expect(sanitizeResource({ ...ok, grade: 7 })).toMatch(/lớp 8/);
    expect(sanitizeResource({ ...ok, curLessonId: "n7-22" })).toMatchObject({ curLessonId: null }); // bài lớp 7 không còn
    expect(sanitizeResource({ ...ok, title: { vi: "" } })).toMatch(/tên/);
  });
});

describe("soạn bài gắn khung chương trình", () => {
  const slide = (extra: object) => ({ id: "s1", type: "mcq", title: { en: "Q", vi: "Q" }, blocks: [], question: { type: "mcq", prompt: { en: "?", vi: "?" }, options: [{ en: "a" }, { en: "b" }] }, key: { answer: 0 }, ...extra });
  it("chỉ nhận bài SGK và YCCĐ có thật", () => {
    const r = sanitizeLesson({ meta: { title: { en: "x", vi: "x" }, grade: 8, curLessonId: "n8-33" }, slides: [slide({ outcomeIds: ["n8-33-1", "bogus", "n8-33-1", "k8-15-1"] })] });
    expect(r.meta.curLessonId).toBe("n8-33");
    expect(r.slides[0].outcomeIds).toEqual(["n8-33-1"]);
    const bad = sanitizeLesson({ meta: { title: { en: "x", vi: "x" }, curLessonId: "k8-15" }, slides: [slide({})] });
    expect(bad.meta.curLessonId).toBeNull();
    expect(bad.slides[0].outcomeIds).toBeUndefined();
  });
});

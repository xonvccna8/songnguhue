// Thuật ngữ chia theo bài + Vở ghi KHTN 8 (Bài 30–47): đủ bài, dữ liệu hợp lệ, xuất Word được
import { describe, expect, it } from "vitest";
import { Packer } from "docx";
import { KHO_KHTN8 } from "@/lib/library/kho-khtn8";
import { LESSONS_8, LOOSE, groupByLesson, termsOfLesson } from "@/lib/lessons/by-lesson";
import { sanitizeTerm } from "@/lib/lessons/terms";
import { NOTES, NOTE_LESSONS, fillWordBox, lessonByNo, noteOf, plain, richParts, vocabOf } from "@/lib/notebook";
import { buildNotebookDoc } from "@/lib/notebook/word";

const t = (id: string, curLessonIds?: string[]) => ({ id, en: id, ipa: "", vi: id, curLessonIds });

describe("thuật ngữ chia theo bài", () => {
  it("nhóm đúng thứ tự SGK, từ trong bài theo thứ tự kho, nhóm chưa gắn bài ở cuối", () => {
    const g = groupByLesson([t("plasma", ["n8-33"]), t("blood", ["n8-33"]), t("lungs", ["n8-34"]), t("zebra"), t("heart", ["n8-33", "n8-30"])]);
    expect(g.map((x) => x.lesson?.no ?? LOOSE)).toEqual([30, 33, 34, LOOSE]);
    expect(g[1].terms.map((x) => x.id)).toEqual(["blood", "plasma", "heart"]); // blood, plasma theo kho; heart cũng có trong kho bài 33
    expect(g[3].terms.map((x) => x.id)).toEqual(["zebra"]);
  });
  it("một từ thuộc nhiều bài hiện ở cả hai bài", () => {
    const list = [t("heart", ["n8-30", "n8-33"])];
    expect(termsOfLesson(list, "n8-30")).toHaveLength(1);
    expect(termsOfLesson(list, "n8-33")).toHaveLength(1);
  });
  it("kho học liệu có từ vựng cho đủ 18 bài", () => {
    expect(LESSONS_8.map((l) => l.no)).toEqual(Array.from({ length: 18 }, (_, i) => 30 + i));
    LESSONS_8.forEach((l) => expect(KHO_KHTN8.find((k) => k.curLessonId === l.id)?.terms.length, l.id).toBeGreaterThanOrEqual(5));
  });
  it("GV gắn bài cho thuật ngữ: chỉ nhận mã bài có thật, bỏ trùng", () => {
    const r = sanitizeTerm({ en: "pulse", vi: "mạch đập", grade: 8, curLessonIds: ["n8-33", "n8-33", "n6-18", 5] });
    if (typeof r === "string") throw new Error(r);
    expect(r.curLessonIds).toEqual(["n8-33"]);
    const keep = sanitizeTerm({ en: "pulse", vi: "mạch đập" });
    expect(typeof keep !== "string" && keep.curLessonIds).toBeUndefined(); // không gửi → giữ nguyên khi sửa
  });
});

describe("vở ghi KHTN 8", () => {
  it("đủ vở ghi cho 18 bài (30–47), không trùng", () => {
    expect(NOTE_LESSONS.map((l) => l.no)).toEqual(Array.from({ length: 18 }, (_, i) => 30 + i));
    expect(new Set(NOTES.map((n) => n.id)).size).toBe(NOTES.length);
    expect(lessonByNo(33)?.id).toBe("n8-33");
    expect(lessonByNo(18)).toBeUndefined();
  });
  it("mỗi bài có lý thuyết, ghi nhớ, câu tiếng Anh và đủ 4 dạng bài tập hợp lệ", () => {
    NOTES.forEach((n) => {
      expect(n.theory.length, n.id).toBeGreaterThanOrEqual(2);
      n.theory.forEach((s) => {
        expect(s.h && s.en && s.points.length, n.id).toBeTruthy();
        s.table?.rows.forEach((r) => expect(r.length, `${n.id} ${s.h}`).toBe(s.table!.head.length));
      });
      expect(n.remember.length, n.id).toBeGreaterThanOrEqual(3);
      n.sentences.forEach((x) => expect(x.en && x.vi, n.id).toBeTruthy());
      expect(n.mcq.length, n.id).toBeGreaterThanOrEqual(4);
      n.mcq.forEach((q) => {
        expect(q.answer >= 0 && q.answer < 4, `${n.id}: ${q.q}`).toBe(true);
        expect(new Set(q.options).size, `${n.id}: ${q.q}`).toBe(4);
      });
      expect(n.tf.length, n.id).toBeGreaterThanOrEqual(4);
      expect(n.tf.some((x) => x.answer) && n.tf.some((x) => !x.answer), `${n.id}: Đ/S nên có cả đúng và sai`).toBe(true);
      n.fill.forEach((f) => {
        expect(f.q.split("___").length, `${n.id}: ${f.q}`).toBe(2);
        expect(f.answer.trim(), n.id).toBe(f.answer);
      });
      expect(fillWordBox(n).length, n.id).toBe(new Set(n.fill.map((f) => f.answer)).size);
      expect(n.essay.length, n.id).toBeGreaterThanOrEqual(2);
      n.essay.forEach((e) => expect(e.q && e.answer, n.id).toBeTruthy());
      // Không còn sót dấu ** lẻ
      [...n.theory.flatMap((s) => s.points), ...n.remember].forEach((p) => expect((p.match(/\*\*/g) ?? []).length % 2, `${n.id}: ${p}`).toBe(0));
    });
  });
  it("chữ đậm và chữ thuần", () => {
    expect(richParts("Máu gồm **huyết tương** và tế bào")).toEqual([
      { text: "Máu gồm ", bold: false },
      { text: "huyết tương", bold: true },
      { text: " và tế bào", bold: false },
    ]);
    expect(plain("**a** b")).toBe("a b");
  });
  it("từ vựng của bài: lấy ngân hàng thuật ngữ, chưa có thì lấy kho", () => {
    expect(vocabOf("n8-33", [t("pulse", ["n8-33"])]).map((v) => v.id)).toEqual(["pulse"]);
    expect(vocabOf("n8-33", []).map((v) => v.en)).toContain("red blood cell");
    expect(noteOf("n6-18")).toBeUndefined();
  });
  it("xuất Word được cả quyển, bản HS và bản GV", async () => {
    for (const answers of [false, true]) {
      const doc = buildNotebookDoc(
        NOTE_LESSONS.map((l) => l.id),
        { answers, vocab: (id) => vocabOf(id, []) }
      );
      const buf = await Packer.toBuffer(doc);
      expect(buf.length).toBeGreaterThan(20_000);
    }
  });
});

// Vở ghi KHTN 8: tra cứu theo bài + từ vựng của bài (ngân hàng thuật ngữ, dự phòng bằng kho học liệu)
import { curLesson, type CurLesson } from "@/lib/curriculum";
import { KHO_KHTN8 } from "@/lib/library/kho-khtn8";
import { termId } from "@/lib/lessons/terms";
import { LESSONS_8, termsOfLesson } from "@/lib/lessons/by-lesson";
import { NOTES_CH7A } from "@/lib/notebook/khtn8-ch7a";
import { NOTES_CH7B } from "@/lib/notebook/khtn8-ch7b";
import { NOTES_CH8 } from "@/lib/notebook/khtn8-ch8";
import type { NoteLesson } from "@/lib/notebook/types";

export * from "@/lib/notebook/types";

export const NOTES: NoteLesson[] = [...NOTES_CH7A, ...NOTES_CH7B, ...NOTES_CH8];
const BY_ID = new Map(NOTES.map((n) => [n.id, n]));

export const noteOf = (lessonId: string | null | undefined) => (lessonId ? BY_ID.get(lessonId) : undefined);

/** Bài có vở ghi, theo thứ tự SGK */
export const NOTE_LESSONS: CurLesson[] = LESSONS_8.filter((l) => BY_ID.has(l.id));

/** Tìm bài theo số bài trong SGK (30–47) */
export const lessonByNo = (no: number) => NOTE_LESSONS.find((l) => l.no === no);

export interface VocabRow {
  id: string;
  en: string;
  ipa: string;
  vi: string;
}

/** Từ vựng của bài: lấy từ ngân hàng thuật ngữ (đã duyệt, có thể GV bổ sung); chưa tải được thì lấy từ kho học liệu */
export function vocabOf(lessonId: string, bank: { id: string; en: string; ipa: string; vi: string; curLessonIds?: string[] }[]): VocabRow[] {
  const fromBank = termsOfLesson(bank, lessonId);
  if (fromBank.length) return fromBank.map(({ id, en, ipa, vi }) => ({ id, en, ipa, vi }));
  return (KHO_KHTN8.find((l) => l.curLessonId === lessonId)?.terms ?? []).map((t) => ({ id: termId(t.en), ...t }));
}

/** Khung từ gợi ý cho bài điền từ (xếp A→Z để không lộ thứ tự đáp án) */
export const fillWordBox = (n: NoteLesson) => [...new Set(n.fill.map((f) => f.answer))].sort((a, b) => a.localeCompare(b));

export const LETTERS = ["A", "B", "C", "D"] as const;

/** Tách "**đậm**" thành các đoạn để hiển thị / xuất Word */
export function richParts(s: string): { text: string; bold: boolean }[] {
  return s
    .split(/(\*\*[^*]+\*\*)/g)
    .filter(Boolean)
    .map((p) => (p.startsWith("**") && p.endsWith("**") ? { text: p.slice(2, -2), bold: true } : { text: p, bold: false }));
}

/** Bỏ dấu ** khi cần chữ thuần */
export const plain = (s: string) => s.replace(/\*\*/g, "");

/** Nhãn đầy đủ của bài */
export const noteTitle = (lessonId: string) => {
  const l = curLesson(lessonId);
  return l ? `Bài ${l.no}. ${l.vi}` : lessonId;
};

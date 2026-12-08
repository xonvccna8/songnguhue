// Dựng 18 tiết song ngữ KHTN 8 (Bài 30–47) từ nội dung có sẵn trong mã nguồn:
//   Vở ghi (lý thuyết, câu tiếng Anh, điền từ) + bản tiếng Anh (khtn8-tiet-en.ts)
//   + Ngân hàng câu hỏi dựng sẵn (trắc nghiệm, đúng/sai, gõ thuật ngữ, luyện nói — đã song ngữ)
//   + thuật ngữ của Kho học liệu + YCCĐ của khung chương trình.
// Kết quả cùng khuôn với trình soạn bài (LessonMeta + EditorSlide) → GV mở, nhân bản, sửa như bài tự soạn.
// Nạp lên Firestore: scripts/thay-bai-giang.mts
import type { KhoQuestion } from "@/lib/bank/kho/helpers";
import { KHO_BANK } from "@/lib/bank/kho";
import { chapterOf, curLesson } from "@/lib/curriculum";
import type { EditorSlide, LessonMeta } from "@/lib/lessons/editor";
import { THEORY_EN } from "@/lib/lessons/khtn8-tiet-en";
import { KHO_KHTN8 } from "@/lib/library/kho-khtn8";
import type { Activity, Bi, Block } from "@/lib/live/types";
import { NOTES, plain, type NoteLesson } from "@/lib/notebook";

/** Mã tài liệu cố định của tiết: khtn8-bai-30 … khtn8-bai-47 (nạp lại chỉ ghi đè, không nhân đôi) */
export const tietId = (curLessonId: string) => `khtn8-bai-${curLessonId.split("-")[1]}`;

export interface BuiltLesson {
  id: string;
  meta: LessonMeta;
  slides: EditorSlide[];
}

const POINTS_PER_SLIDE = 3;
const ROWS_PER_SLIDE = 4;
const chunk = <T,>(a: T[], n: number) => Array.from({ length: Math.ceil(a.length / n) }, (_, i) => a.slice(i * n, i * n + n));

const TF_OPTIONS: Bi[] = [
  { en: "True", vi: "Đúng" },
  { en: "False", vi: "Sai" },
];

/** Câu hỏi trong ngân hàng → một trang câu hỏi trên lớp */
function questionSlide(id: string, q: KhoQuestion, activity: Activity, title: Bi): EditorSlide {
  const base = { id, order: 0, title, activity, ...(q.outcomeIds.length ? { outcomeIds: q.outcomeIds } : {}) };
  const explain = q.explain.en || q.explain.vi ? { explain: q.explain } : {};
  const method = q.method.en || q.method.vi ? { method: q.method } : {};
  if (q.type === "speak") {
    return {
      ...base,
      type: "speak",
      blocks: [
        { kind: "say", step: 0, text: { en: q.speakTarget, vi: q.prompt.vi.replace(/^.*\(nghĩa: /, "").replace(/\)$/, "") } },
        { kind: "box", step: 1, text: { en: "On your phone: listen first, then tap the microphone and read the sentence aloud.", vi: "Trên điện thoại: nghe mẫu trước, rồi bấm micro và đọc to câu trên." } },
      ],
      speak: { target: q.speakTarget, time: 60 },
      key: { notes: [{ vi: "Bấm vào câu mẫu để tivi đọc cho cả lớp nghe, rồi bấm Tiếp để mở lượt luyện nói." }, { en: "Listen and repeat. Now read the sentence aloud on your phone." }] },
    };
  }
  if (q.type === "text") {
    return {
      ...base,
      type: "text",
      blocks: [{ kind: "say", step: 0, text: q.prompt }],
      question: { type: "text", time: 60, skill: q.skill, prompt: q.prompt },
      key: { accept: q.accept, show: q.accept[0], ...explain, ...method, notes: [{ en: "Type the answer in English." }, { vi: "Máy chấm gần đúng chính tả. Bấm “Chiếu” để đưa câu trả lời hay lên tivi." }] },
    };
  }
  const tf = q.type === "tf";
  return {
    ...base,
    type: "mcq",
    blocks: [{ kind: "say", step: 0, text: q.prompt }],
    question: { type: "mcq", time: tf ? 20 : 30, skill: q.skill, prompt: tf ? { en: "True or false?", vi: "Đúng hay sai?" } : q.prompt, options: tf ? TF_OPTIONS : q.options },
    key: {
      answer: q.answer ?? 0,
      ...explain,
      ...method,
      notes: [{ en: tf ? "True or false? Choose on your phone." : "Read the question and choose the answer on your phone." }, { vi: "Khoá câu hỏi rồi công bố đáp án; nếu nhiều em sai, giải thích lại bằng tiếng Việt." }],
    },
  };
}

/** Trang lý thuyết: mỗi trang tối đa 3 ý, bảng tối đa 4 dòng (chữ đủ to trên tivi) */
function theorySlides(note: NoteLesson, sectionIndex: number, nextId: () => string): EditorSlide[] {
  const sec = note.theory[sectionIndex];
  const en = THEORY_EN[note.id];
  const pointsEn = en.s[sectionIndex] ?? [];
  if (pointsEn.length !== sec.points.length) throw new Error(`${note.id} mục ${sectionIndex + 1}: Vở ghi có ${sec.points.length} ý nhưng bản tiếng Anh có ${pointsEn.length} ý.`);
  const tableEn = en.t?.[sectionIndex];
  if (!!sec.table !== !!tableEn || (sec.table && tableEn && sec.table.rows.length !== tableEn.rows.length)) throw new Error(`${note.id} mục ${sectionIndex + 1}: bảng tiếng Anh không khớp Vở ghi.`);

  const points: Bi[] = sec.points.map((p, i) => ({ en: pointsEn[i], vi: plain(p) }));
  const pages: Block[][] = chunk(points, POINTS_PER_SLIDE).map((group) => group.map((text, i): Block => ({ kind: "text", step: i, text })));
  if (sec.table && tableEn) {
    const head: Bi = { en: tableEn.head, vi: sec.table.head.join(" — ") };
    const rows: Bi[] = sec.table.rows.map((r, i) => ({ en: tableEn.rows[i], vi: r.map(plain).join(" — ") }));
    chunk(rows, ROWS_PER_SLIDE).forEach((group, gi) => {
      const blocks: Block[] = [{ kind: "box", step: 0, small: true, tag: "Table · Bảng", text: head }, ...group.map((text, i): Block => ({ kind: "box", step: i + 1, small: true, text }))];
      // Ý ngắn đứng ngay trước bảng → ghép chung trang đầu của bảng cho gọn
      if (gi === 0 && pages.length && pages[pages.length - 1].length === 1) pages[pages.length - 1].push(...blocks.map((b) => ({ ...b, step: (b as { step: number }).step + 1 }) as Block));
      else pages.push(blocks);
    });
  }
  return pages.map((blocks, i) => ({
    id: nextId(),
    order: 0,
    type: "content",
    title: { en: sec.en + (pages.length > 1 ? ` (${i + 1}/${pages.length})` : ""), vi: sec.h + (pages.length > 1 ? ` (${i + 1}/${pages.length})` : "") },
    blocks,
    activity: 2,
    key: { notes: [{ vi: "Bấm Tiếp để hiện từng ý. Gọi 1–2 em đọc to câu tiếng Anh, cả lớp nhắc lại từ khoá in trong ngoặc." }, { en: "Look at the board. Let's read together." }] },
  }));
}

export function buildTiet(note: NoteLesson): BuiltLesson {
  const cur = curLesson(note.id);
  if (!cur) throw new Error(`Không có bài ${note.id} trong khung chương trình.`);
  const health = chapterOf(note.id)?.no === 7;
  const terms = KHO_KHTN8.find((k) => k.curLessonId === note.id)?.terms ?? [];
  const bank = KHO_BANK.filter((q) => q.curLessonId === note.id);
  const mcqs = bank.filter((q) => q.type === "mcq");
  const warm = mcqs.find((q) => q.level === "know") ?? mcqs[0];
  const apply = mcqs.filter((q) => q !== warm && q.level === "apply");
  const rest = mcqs.filter((q) => q !== warm && !apply.includes(q));
  const speakBank = bank.find((q) => q.type === "speak");

  let n = 0;
  const nextId = () => `s${n++}`;
  const slides: EditorSlide[] = [];

  // ---- 1. Mở đầu ----
  slides.push({
    id: nextId(),
    order: 0,
    type: "content",
    title: { en: "Today’s lesson", vi: "Bài học hôm nay" },
    activity: 1,
    blocks: [
      { kind: "hero", step: 0, text: { en: cur.en, vi: cur.vi } },
      { kind: "join", step: 0 },
      { kind: "goals", step: 1, items: cur.outcomes.map(({ en, vi }) => ({ en, vi })) },
    ],
    key: { notes: [{ vi: "Chào lớp, chờ HS vào lớp bằng mã trên tivi. Bấm Tiếp để hiện mục tiêu bài học." }, { en: "Good morning, class. Please open the class page on your phone." }, { en: `Today we will learn about: ${cur.en.toLowerCase()}.` }] },
  });
  if (warm) slides.push(questionSlide(nextId(), warm, 1, { en: "Warm-up", vi: "Khởi động" }));

  // ---- 2. Hình thành kiến thức: từ khoá → lý thuyết (xen câu hỏi nhanh) → luyện nói ----
  const vocabAt = slides.length;
  slides.push({
    id: nextId(),
    order: 0,
    type: "content",
    title: { en: "Key words", vi: "Từ khoá của bài" },
    activity: 2,
    blocks: [
      { kind: "goals", step: 0, items: terms.slice(0, 12).map((t) => ({ en: `${t.en}  ${t.ipa}`, vi: t.vi })) },
      { kind: "box", step: 1, text: { en: "Tap a word on the word list to hear it.", vi: "Bấm vào từ ở bảng từ để tivi đọc mẫu." } },
    ],
    key: { notes: [{ vi: "Đọc mẫu từng từ (bấm vào từ ở bảng từ), cả lớp đọc theo 2 lần." }, { en: "Listen and repeat." }] },
  });
  note.theory.forEach((_, si) => {
    slides.push(...theorySlides(note, si, nextId));
    if (si === 0 && note.sentences[0]) {
      const s = note.sentences[0];
      slides.push({
        id: nextId(),
        order: 0,
        type: "speak",
        title: { en: "Say it!", vi: "Luyện nói" },
        activity: 2,
        blocks: [
          { kind: "say", step: 0, text: s },
          { kind: "box", step: 1, text: { en: "On your phone: listen first, then tap the microphone and read the sentence aloud.", vi: "Trên điện thoại: nghe mẫu trước, rồi bấm micro và đọc to câu trên." } },
        ],
        speak: { target: s.en, time: 60 },
        key: { notes: [{ vi: "Bấm vào câu mẫu để tivi đọc 2 lần, rồi bấm Tiếp để mở lượt luyện nói. Máy chấm từng em." }, { en: "Listen and repeat." }] },
      });
    }
    const q = rest.shift();
    if (q) slides.push(questionSlide(nextId(), q, 2, { en: "Quick check", vi: "Kiểm tra nhanh" }));
  });
  if (speakBank) slides.push(questionSlide(nextId(), speakBank, 2, { en: "Say it!", vi: "Luyện nói" }));

  // ---- 3. Luyện tập ----
  for (const q of rest) slides.push(questionSlide(nextId(), q, 3, { en: "Practice", vi: "Luyện tập" }));
  for (const q of bank.filter((x) => x.type === "tf")) slides.push(questionSlide(nextId(), q, 3, { en: "True or false?", vi: "Đúng hay sai?" }));
  for (const q of bank.filter((x) => x.type === "text")) slides.push(questionSlide(nextId(), q, 3, { en: "Key word", vi: "Gõ thuật ngữ" }));
  for (const f of note.fill.slice(0, 2)) {
    slides.push({
      id: nextId(),
      order: 0,
      type: "text",
      title: { en: "Complete the sentence", vi: "Hoàn thành câu" },
      activity: 3,
      blocks: [{ kind: "say", step: 0, text: { en: f.q.replace(/_{2,}/g, "______"), vi: f.vi } }],
      question: { type: "text", time: 60, skill: "Ngôn ngữ", prompt: { en: "Type the missing word.", vi: "Gõ từ tiếng Anh còn thiếu." } },
      key: { accept: [f.answer], show: f.answer, explain: { en: f.q.replace(/_{2,}/g, f.answer), vi: f.vi }, notes: [{ en: "Type the missing word." }, { vi: "Bấm “Chiếu” để đưa câu trả lời hay lên tivi." }] },
    });
  }

  // ---- 4. Vận dụng + tổng kết ----
  for (const q of apply) slides.push(questionSlide(nextId(), q, 4, { en: "Apply it", vi: "Vận dụng" }));
  slides.push({
    id: nextId(),
    order: 0,
    type: "final",
    title: { en: "Great work!", vi: "Tổng kết" },
    activity: 4,
    blocks: [
      { kind: "box", step: 0, highlight: true, tag: "Key sentences · Câu then chốt", text: { en: note.sentences.map((s) => s.en).join(" "), vi: note.sentences.map((s) => s.vi).join(" ") } },
      { kind: "text", step: 1, text: { en: "Homework: learn the key words and do the exercises for this lesson in your notebook.", vi: "Về nhà: học thuộc từ khoá và làm bài tập của bài này trong Vở ghi." } },
    ],
    key: { notes: [{ vi: "Khen top 5, nhắc bài về nhà (Vở ghi · bài tập trắc nghiệm, đúng/sai, điền từ, tự luận)." }, { en: "Great work today, everyone!" }] },
  });

  const meta: LessonMeta = {
    title: { en: `Lesson ${cur.no}: ${cur.en}`, vi: `Bài ${cur.no}. ${cur.vi}` },
    subtitle: `KHTN 8 · Bài ${cur.no} · Song ngữ Việt–Anh (CLIL) · 45 phút`,
    subject: "KHTN",
    grade: 8,
    curLessonId: note.id,
    duration: 45,
    timing: [5, 15, 12, 10, 3],
    equipment: `SGK KHTN 8 (Kết nối tri thức) Bài ${cur.no}; Vở ghi song ngữ Bài ${cur.no}; tivi/máy chiếu; điện thoại HS (vào lớp bằng mã); phiếu học tập.`,
    terms: terms.map((t) => ({ ...t, at: vocabAt })),
    objectives: {
      content: { en: cur.outcomes.map((o) => o.en).join(" "), vi: cur.outcomes.map((o) => o.vi).join(" ") },
      communication: {
        en: `Use the key words (${terms.slice(0, 4).map((t) => t.en).join(", ")}…) and say the key sentences about the lesson in simple English.`,
        vi: `Dùng được các từ khoá (${terms.slice(0, 4).map((t) => t.en).join(", ")}…) và nói được các câu then chốt của bài bằng tiếng Anh đơn giản.`,
      },
      cognition: { en: "Explain, compare and apply what you learn to answer questions and real-life situations.", vi: "Giải thích, so sánh và vận dụng kiến thức để trả lời câu hỏi, tình huống thực tế." },
      culture: health
        ? { en: "Take care of your own health and the health of people around you.", vi: "Có ý thức giữ gìn sức khoẻ bản thân và cộng đồng." }
        : { en: "Protect living things and the environment where you live.", vi: "Có ý thức bảo vệ sinh vật và môi trường nơi mình sống." },
    },
    activities: [
      { goal: `Mở đầu: khởi động bằng câu hỏi trên điện thoại, giới thiệu mục tiêu Bài ${cur.no}.`, product: "HS trả lời câu khởi động, nắm được mục tiêu bài học." },
      { goal: `Hình thành kiến thức: học từ khoá, tìm hiểu ${note.theory.map((s) => s.h.toLowerCase()).join("; ")}; luyện nói câu then chốt.`, product: "HS nêu được kiến thức chính, đọc đúng từ khoá và câu tiếng Anh then chốt." },
      { goal: "Luyện tập: trắc nghiệm, đúng/sai, gõ thuật ngữ, hoàn thành câu tiếng Anh.", product: "Kết quả trả lời của từng HS (máy chấm, GV xem trên laptop)." },
      { goal: "Vận dụng: giải quyết tình huống thực tế; tổng kết câu then chốt, giao bài về nhà.", product: "HS vận dụng kiến thức vào tình huống; ghi bài tập về nhà trong Vở ghi." },
    ],
  };
  return { id: tietId(note.id), meta, slides: slides.map((s, i) => ({ ...s, order: i })) };
}

/** Cả 18 tiết Bài 30–47 theo thứ tự SGK */
export const buildAllTiet = (): BuiltLesson[] => NOTES.map(buildTiet);

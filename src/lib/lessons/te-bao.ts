// Tiết mẫu "Tế bào – Đơn vị cơ bản của sự sống" (KHTN 6 · Bài 18, mạch Vật sống)
// Nạp vào Firestore bằng: npm run seed:lesson
import type { Activity, Slide, TeacherKey, Term } from "@/lib/live/types";

export const LESSON_ID = "khtn6-te-bao";

export const LESSON = {
  title: { en: "Cells – the basic unit of life", vi: "Tế bào – Đơn vị cơ bản của sự sống" },
  subtitle: "KHTN 6 · Bài 18 · Tế bào",
  subject: "KHTN",
  grade: 6,
  status: "approved" as const,
  /** Bài 18 SGK KHTN 6 Kết nối tri thức (khung chương trình) */
  curLessonId: "n6-18",
};

export const TERMS: Term[] = [
  { en: "cell", ipa: "/sel/", vi: "tế bào", at: 0 },
  { en: "organism", ipa: "/ˈɔːɡənɪzəm/", vi: "sinh vật, cơ thể sống", at: 1 },
  { en: "cell wall", ipa: "/sel wɔːl/", vi: "thành tế bào", at: 2 },
  { en: "cell membrane", ipa: "/sel ˈmembreɪn/", vi: "màng tế bào", at: 2 },
  { en: "cytoplasm", ipa: "/ˈsaɪtəʊplæzəm/", vi: "chất tế bào", at: 2 },
  { en: "nucleus", ipa: "/ˈnjuːkliəs/", vi: "nhân tế bào", at: 2 },
  { en: "chloroplast", ipa: "/ˈklɒrəplæst/", vi: "lục lạp", at: 2 },
  { en: "microscope", ipa: "/ˈmaɪkrəskəʊp/", vi: "kính hiển vi", at: 5 },
  { en: "magnification", ipa: "/ˌmæɡnɪfɪˈkeɪʃn/", vi: "độ phóng đại", at: 5 },
];

/** Câu ví dụ cho thẻ từ vựng (ngân hàng thuật ngữ lsn_terms) */
export const TERM_EXAMPLES: Record<string, { en: string; vi: string }> = {
  cell: { en: "The cell is the basic unit of life.", vi: "Tế bào là đơn vị cơ bản của sự sống." },
  organism: { en: "Every organism is made of cells.", vi: "Mọi sinh vật đều được cấu tạo từ tế bào." },
  "cell wall": { en: "Plant cells have a cell wall.", vi: "Tế bào thực vật có thành tế bào." },
  "cell membrane": { en: "The cell membrane controls what goes in and out.", vi: "Màng tế bào kiểm soát các chất ra vào tế bào." },
  cytoplasm: { en: "Many reactions happen in the cytoplasm.", vi: "Nhiều phản ứng diễn ra trong chất tế bào." },
  nucleus: { en: "The nucleus controls the activities of the cell.", vi: "Nhân điều khiển mọi hoạt động của tế bào." },
  chloroplast: { en: "Chloroplasts carry out photosynthesis.", vi: "Lục lạp thực hiện quang hợp." },
  microscope: { en: "We use a microscope to see small cells.", vi: "Chúng ta dùng kính hiển vi để quan sát tế bào nhỏ." },
  magnification: { en: "The magnification is 400 times.", vi: "Độ phóng đại là 400 lần." },
};

/** ID tài liệu thuật ngữ: "cell membrane" → "cell-membrane" */
export const termId = (en: string) => en.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "");

type Def = Omit<Slide, "order"> & { key: TeacherKey };

const DEFS: Def[] = [
  {
    id: "s0",
    type: "content",
    title: { en: "Today’s lesson", vi: "Bài học hôm nay" },
    blocks: [
      { kind: "hero", step: 0, text: { en: "Cells – the basic unit of life", vi: "Tế bào – Đơn vị cơ bản của sự sống" } },
      { kind: "join", step: 0 },
      {
        kind: "goals",
        step: 1,
        items: [
          { en: "Say what a cell is and what it does.", vi: "Nêu được tế bào là gì và có chức năng gì." },
          { en: "Describe the shapes and sizes of some cells.", vi: "Mô tả hình dạng, kích thước của một số tế bào." },
          { en: "Say the key sentences in English.", vi: "Nói được các câu then chốt bằng tiếng Anh." },
        ],
      },
    ],
    key: {
      notes: [
        { vi: "Chào lớp, chờ học sinh vào lớp bằng mã trên tivi." },
        { en: "Good morning, class. Please open the class page on your phone." },
        { en: "Today we will learn about cells." },
      ],
    },
  },
  {
    id: "s1",
    type: "mcq",
    title: { en: "Warm-up", vi: "Khởi động" },
    blocks: [
      {
        kind: "cols",
        left: [{ kind: "figure", step: 0, figure: "cells-ab" }],
        right: [{ kind: "text", step: 1, text: { en: "A tree, a fish and you are all organisms. What are they made of?", vi: "Cái cây, con cá và em đều là sinh vật. Chúng được cấu tạo từ gì?" } }],
      },
    ],
    question: {
      type: "mcq",
      time: 30,
      skill: "Ngôn ngữ",
      prompt: { en: "What are all living things made of?", vi: "Mọi sinh vật được cấu tạo từ gì?" },
      options: [
        { en: "Stones", vi: "Đá" },
        { en: "Cells", vi: "Tế bào" },
        { en: "Water only", vi: "Chỉ có nước" },
        { en: "Air", vi: "Không khí" },
      ],
    },
    key: {
      answer: 1,
      explain: { en: "All living things are made of cells.", vi: "Mọi sinh vật đều được cấu tạo từ tế bào." },
      notes: [
        { vi: "Cho học sinh quan sát hình hai tế bào, rồi bấm Tiếp để mở câu hỏi trên điện thoại." },
        { en: "Look at the pictures. What are living things made of?" },
        { en: "All living things are made of cells." },
      ],
    },
  },
  {
    id: "s2",
    type: "content",
    title: { en: "Inside a plant cell", vi: "Bên trong tế bào thực vật" },
    blocks: [
      {
        kind: "cols",
        left: [{ kind: "figure", step: 0, figure: "plant-cell" }],
        right: [
          { kind: "text", step: 1, text: { en: "A cell has a membrane, cytoplasm and a nucleus.", vi: "Tế bào có màng tế bào, chất tế bào và nhân." } },
          {
            kind: "box",
            step: 6,
            highlight: true,
            tag: "Key idea · Ý chính",
            text: { en: "The cell is the basic unit of life.", vi: "Tế bào là đơn vị cơ bản của sự sống." },
          },
        ],
      },
    ],
    key: {
      notes: [
        { vi: "Bấm Tiếp từng bước: hình hiện dần từng bộ phận của tế bào. Bấm vào từ ở bảng từ để tivi đọc mẫu." },
        { en: "This is the cell wall. This is the cell membrane." },
        { en: "This is the cytoplasm. This is the nucleus." },
        { en: "These green parts are chloroplasts." },
        { en: "Repeat after me: the cell is the basic unit of life." },
      ],
    },
  },
  {
    id: "s3",
    type: "speak",
    title: { en: "Say it!", vi: "Luyện nói" },
    blocks: [
      { kind: "say", step: 0, text: { en: "The cell is the basic unit of life.", vi: "Tế bào là đơn vị cơ bản của sự sống." } },
      { kind: "ipa", step: 0, items: [{ word: "cell", ipa: "/sel/" }, { word: "unit", ipa: "/ˈjuːnɪt/" }] },
      {
        kind: "box",
        step: 1,
        text: {
          en: "On your phone: listen first, then tap the microphone and read the sentence aloud.",
          vi: "Trên điện thoại: nghe mẫu trước, rồi bấm micro và đọc to câu trên.",
        },
      },
    ],
    speak: { target: "The cell is the basic unit of life.", time: 60 },
    key: {
      notes: [
        { vi: "Bấm vào câu mẫu để tivi đọc cho cả lớp nghe 2 lần. Bấm Tiếp để mở lượt luyện nói. Máy chấm từng em; giáo viên không cần tự sửa phát âm." },
        { en: "Listen and repeat." },
        { en: "Now use your phone. Read the sentence aloud." },
      ],
    },
  },
  {
    id: "s4",
    type: "mcq",
    title: { en: "Check", vi: "Kiểm tra" },
    blocks: [
      {
        kind: "cols",
        left: [{ kind: "figure", step: 0, figure: "animal-cell" }],
        right: [{ kind: "text", step: 0, text: { en: "Which part controls all the activities of the cell?", vi: "Bộ phận nào điều khiển mọi hoạt động của tế bào?" } }],
      },
    ],
    question: {
      type: "mcq",
      time: 25,
      skill: "Ngôn ngữ",
      prompt: { en: "Which part controls the cell?", vi: "Bộ phận nào điều khiển tế bào?" },
      options: [
        { en: "Cell membrane", vi: "Màng tế bào" },
        { en: "Cytoplasm", vi: "Chất tế bào" },
        { en: "Nucleus", vi: "Nhân tế bào" },
        { en: "Cell wall", vi: "Thành tế bào" },
      ],
    },
    key: {
      answer: 2,
      explain: { en: "The nucleus controls all the activities of the cell.", vi: "Nhân điều khiển mọi hoạt động của tế bào." },
      method: { en: "Think of the cell as a school. Which part is like the head teacher?", vi: "Hãy coi tế bào như một ngôi trường. Bộ phận nào giống thầy hiệu trưởng?" },
      notes: [{ en: "Which part controls the cell?" }, { vi: "Nếu nhiều em chọn màng tế bào: nhắc lại màng chỉ bảo vệ và cho chất ra vào." }],
    },
  },
  {
    id: "s5",
    type: "content",
    title: { en: "Look and draw", vi: "Quan sát và vẽ" },
    phonesDown: true,
    blocks: [
      {
        kind: "steps",
        items: [
          { step: 0, text: { en: "Peel a thin layer of onion skin.", vi: "Bóc một lớp vảy hành thật mỏng." } },
          { step: 1, text: { en: "Put it on a slide with one drop of water.", vi: "Đặt lên lam kính có một giọt nước." } },
          { step: 2, text: { en: "Look under the microscope (×10, then ×40) and draw what you see.", vi: "Quan sát dưới kính hiển vi (vật kính ×10, rồi ×40) và vẽ lại." } },
        ],
      },
      { kind: "box", step: 3, highlight: true, text: { en: "We see many small cells, like bricks in a wall.", vi: "Chúng em thấy rất nhiều tế bào nhỏ xếp như những viên gạch." } },
    ],
    key: {
      notes: [
        { vi: "Úp điện thoại xuống. Học sinh làm theo nhóm 4 bạn, 6 phút. Nhắc an toàn khi dùng kính hiển vi và lam kính." },
        { en: "Work in groups of four. Start with the lowest magnification." },
        { en: "Draw what you see under the microscope." },
      ],
    },
  },
  {
    id: "s6",
    type: "content",
    title: { en: "Shapes and sizes", vi: "Hình dạng và kích thước" },
    blocks: [
      {
        kind: "box",
        step: 0,
        highlight: true,
        tag: "Shapes · Hình dạng",
        text: { en: "Cells have different shapes: round, long, flat, star-shaped…", vi: "Tế bào có nhiều hình dạng: hình cầu, hình sợi, hình đĩa, hình sao…" },
      },
      {
        kind: "text",
        step: 1,
        text: {
          en: "Most cells are very small (about 10–100 µm), so we need a microscope to see them. An egg yolk is one big cell that we can see with our eyes.",
          vi: "Phần lớn tế bào rất nhỏ (khoảng 10–100 µm) nên cần kính hiển vi mới thấy. Lòng đỏ trứng là một tế bào lớn, nhìn thấy bằng mắt thường.",
        },
      },
      {
        kind: "box",
        step: 2,
        tag: "Function · Chức năng",
        text: { en: "Cells do all the jobs of life: they grow, take in food and make new cells.", vi: "Tế bào thực hiện mọi hoạt động sống: lớn lên, lấy chất dinh dưỡng và sinh sản." },
      },
    ],
    key: {
      notes: [
        { vi: "Có thể chiếu thêm ảnh tế bào thần kinh, hồng cầu, tế bào vảy hành để học sinh so sánh hình dạng." },
        { en: "Cells have different shapes and sizes." },
        { en: "Most cells are too small to see without a microscope." },
      ],
    },
  },
  {
    id: "s7",
    type: "speak",
    title: { en: "Say it!", vi: "Luyện nói" },
    blocks: [
      { kind: "say", step: 0, text: { en: "Cells have different shapes and sizes.", vi: "Tế bào có hình dạng và kích thước khác nhau." } },
      { kind: "ipa", step: 0, items: [{ word: "shapes", ipa: "/ʃeɪps/" }, { word: "sizes", ipa: "/ˈsaɪzɪz/" }] },
    ],
    speak: { target: "Cells have different shapes and sizes.", time: 60 },
    key: {
      notes: [
        { en: "Listen and repeat." },
        { vi: "Sau khi khóa, bảng xếp hạng phát âm hiện trên tivi. Chỉ hiện 5 bạn cao nhất để khích lệ, không hiện ai thấp điểm." },
      ],
    },
  },
  {
    id: "s8",
    type: "number",
    title: { en: "Practice", vi: "Luyện tập" },
    blocks: [
      {
        kind: "text",
        step: 0,
        text: {
          en: "The eyepiece magnifies 10 times and the objective lens magnifies 40 times. What is the total magnification?",
          vi: "Thị kính phóng to 10 lần, vật kính phóng to 40 lần. Độ phóng đại của kính hiển vi là bao nhiêu?",
        },
      },
    ],
    question: { type: "number", time: 60, skill: "Khoa học", prompt: { en: "Total magnification?", vi: "Độ phóng đại bằng bao nhiêu lần?" } },
    key: {
      answer: 400,
      show: "10 × 40 = 400 lần",
      method: {
        en: "Total magnification = eyepiece × objective lens.",
        vi: "Độ phóng đại = độ phóng đại thị kính × độ phóng đại vật kính.",
      },
      explain: { en: "10 × 40 = 400 times", vi: "10 × 40 = 400 lần" },
      notes: [{ en: "Work out the total magnification. You have one minute." }, { vi: "Nếu học sinh nhập 50: các em đã cộng thay vì nhân." }],
    },
  },
  {
    id: "s9",
    type: "text",
    title: { en: "Complete the sentence", vi: "Hoàn thành câu" },
    blocks: [
      {
        kind: "say",
        step: 0,
        text: { en: "Plant cells have a ______, but animal cells do not.", vi: "Tế bào thực vật có ______, còn tế bào động vật thì không." },
      },
    ],
    question: { type: "text", time: 60, skill: "Ngôn ngữ", prompt: { en: "Type the missing words.", vi: "Gõ phần còn thiếu bằng tiếng Anh." } },
    key: {
      accept: ["cell wall", "a cell wall"],
      show: "cell wall",
      method: { en: "Look at the plant cell on the second page. What is the thick green layer?", vi: "Xem lại hình tế bào thực vật ở trang thứ hai. Lớp xanh dày bên ngoài là gì?" },
      explain: {
        en: "Plant cells have a cell wall, but animal cells do not.",
        vi: "Tế bào thực vật có thành tế bào, còn tế bào động vật thì không.",
      },
      notes: [
        { vi: "Câu trả lời của học sinh hiện trên laptop. Bấm “Chiếu” để đưa câu hay lên tivi; câu không phù hợp sẽ không bao giờ lên tivi." },
        { en: "Type the missing words." },
      ],
    },
  },
  {
    id: "s10",
    type: "mcq",
    title: { en: "True or false?", vi: "Đúng hay sai?" },
    blocks: [
      {
        kind: "say",
        step: 0,
        text: { en: "We can see all cells with our eyes.", vi: "Chúng ta có thể nhìn thấy mọi tế bào bằng mắt thường." },
      },
    ],
    question: {
      type: "mcq",
      time: 25,
      skill: "Khoa học",
      prompt: { en: "True or false?", vi: "Đúng hay sai?" },
      options: [
        { en: "True", vi: "Đúng" },
        { en: "False", vi: "Sai" },
      ],
    },
    key: {
      answer: 1,
      explain: { en: "False. Most cells are too small; we need a microscope to see them.", vi: "Sai. Phần lớn tế bào rất nhỏ, phải dùng kính hiển vi mới thấy." },
      method: { en: "Remember the onion cells: how did we see them?", vi: "Nhớ lại tế bào vảy hành: chúng ta đã quan sát bằng gì?" },
      notes: [{ en: "True or false?" }],
    },
  },
  {
    id: "s11",
    type: "final",
    title: { en: "Great work!", vi: "Tổng kết" },
    blocks: [
      {
        kind: "box",
        step: 0,
        highlight: true,
        tag: "Key sentences · Câu then chốt",
        text: {
          en: "The cell is the basic unit of life. Cells have different shapes and sizes.",
          vi: "Tế bào là đơn vị cơ bản của sự sống. Tế bào có hình dạng và kích thước khác nhau.",
        },
      },
      {
        kind: "text",
        step: 1,
        text: {
          en: "Homework: find 3 pictures of different cells and label their parts in English.",
          vi: "Về nhà: tìm 3 hình ảnh các loại tế bào khác nhau và ghi tên các bộ phận bằng tiếng Anh.",
        },
      },
    ],
    key: { notes: [{ vi: "Khen top 5, nhắc bài về nhà. Báo cáo chi tiết của tiết nằm ở bảng bên dưới." }, { en: "Great work today, everyone!" }] },
  },
];

// Câu hỏi / luyện nói đo YCCĐ của Bài 18: (1) khái niệm, chức năng · (2) hình dạng, kích thước · (3) đơn vị cấu trúc và chức năng
const OUTCOMES: Record<string, string[]> = {
  s1: ["n6-18-3"],
  s3: ["n6-18-3"],
  s4: ["n6-18-1"],
  s7: ["n6-18-2"],
  s8: ["n6-18-2"],
  s9: ["n6-18-1"],
  s10: ["n6-18-2"],
};

// 4 hoạt động CV 5512 (thanh thời gian trên laptop GV): 1 Mở đầu · 2 Hình thành kiến thức · 3 Luyện tập · 4 Vận dụng/Tổng kết
const ACTIVITY: Record<string, Activity> = { s0: 1, s1: 1, s2: 2, s3: 2, s4: 2, s5: 2, s6: 2, s7: 2, s8: 3, s9: 3, s10: 3, s11: 4 };

// eslint-disable-next-line @typescript-eslint/no-unused-vars -- tách đáp án (key) ra khỏi nội dung trang
export const SLIDES: Slide[] = DEFS.map(({ key, ...s }, i) => ({ ...s, order: i, activity: ACTIVITY[s.id], ...(OUTCOMES[s.id] ? { outcomeIds: OUTCOMES[s.id] } : {}) }));
export const KEYS: Record<string, TeacherKey> = Object.fromEntries(DEFS.map((d) => [d.id, d.key]));

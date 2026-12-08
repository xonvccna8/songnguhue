// CÁCH ĐỌC KÍ HIỆU SINH HỌC (mạch Vật sống — KHTN 8) bằng tiếng Anh (có nút nghe). Đã bỏ kí hiệu riêng của lớp 6 (kính hiển vi) và lớp 9 (di truyền).
// "say" = câu máy đọc mẫu; ghi chú "note" chỉ ra chỗ dễ nhầm hoặc khác nhau giữa cách viết Việt Nam và quốc tế.
export type SymbolTopic = "metabolism" | "body" | "ecology" | "units";

export const SYMBOL_TOPICS: Record<SymbolTopic, { vi: string; en: string }> = {
  metabolism: { vi: "Trao đổi chất, quang hợp, hô hấp", en: "Metabolism, photosynthesis, respiration" },
  body: { vi: "Cơ thể người", en: "The human body" },
  ecology: { vi: "Sinh thái, môi trường", en: "Ecology and the environment" },
  units: { vi: "Đơn vị đo", en: "Units of measurement" },
};

export interface SciSymbol {
  id: string;
  topic: SymbolTopic;
  /** Cách viết */
  sym: string;
  /** Đọc bằng tiếng Anh (cũng là câu máy đọc) */
  en: string;
  /** Đọc bằng tiếng Việt */
  vi: string;
  /** Lớp học lần đầu */
  grade: number;
  note?: string;
}

type Row = [sym: string, en: string, vi: string, grade: number, note?: string];

const RAW: Record<SymbolTopic, Row[]> = {
  metabolism: [
    ["CO₂", "carbon dioxide", "khí carbon dioxide", 8],
    ["O₂", "oxygen", "khí oxygen", 8],
    ["H₂O", "water", "nước", 8],
    ["C₆H₁₂O₆", "glucose", "đường glucose", 8],
    ["→", "produces; turns into", "tạo thành", 8],
    ["CO₂ + H₂O → glucose + O₂", "carbon dioxide plus water produce glucose and oxygen", "carbon dioxide cộng nước tạo thành glucose và oxygen", 8, "Phương trình quang hợp (cần ánh sáng và diệp lục)"],
    ["glucose + O₂ → CO₂ + H₂O + energy", "glucose and oxygen produce carbon dioxide, water and energy", "glucose và oxygen tạo thành carbon dioxide, nước và năng lượng", 8, "Phương trình hô hấp tế bào"],
    ["ATP", "A T P; adenosine triphosphate", "phân tử ATP mang năng lượng", 8],
  ],
  body: [
    ["120/80 mmHg", "one hundred and twenty over eighty millimetres of mercury", "huyết áp một trăm hai mươi trên tám mươi mi-li-mét thuỷ ngân", 8],
    ["37 °C", "thirty-seven degrees Celsius", "ba mươi bảy độ C", 8, "Thân nhiệt bình thường của người"],
    ["75 bpm", "seventy-five beats per minute", "bảy mươi lăm nhịp mỗi phút", 8],
    ["A, B, AB, O", "blood groups A, B, A B and O", "các nhóm máu A, B, AB, O", 8],
    ["Rh+ / Rh−", "Rh positive, Rh negative", "Rh dương, Rh âm", 8],
    ["BMI", "B M I; body mass index", "chỉ số khối cơ thể", 8],
    ["BMI = m / h²", "body mass index equals mass divided by height squared", "BMI bằng khối lượng chia bình phương chiều cao", 8, "m tính bằng kg, h tính bằng m"],
    ["kcal", "kilocalorie", "ki-lô-ca-lo", 8],
    ["mmol/L", "millimoles per litre", "mi-li-mol trên lít", 8, "Đơn vị đo glucose trong máu"],
  ],
  ecology: [
    ["→ (chuỗi thức ăn)", "is eaten by", "là thức ăn của", 8, "Mũi tên chỉ chiều năng lượng: cỏ → thỏ → cáo"],
    ["grass → rabbit → fox", "grass is eaten by the rabbit, which is eaten by the fox", "cỏ là thức ăn của thỏ, thỏ là thức ăn của cáo", 8],
    ["N", "N; the population size", "số lượng cá thể của quần thể", 8],
    ["N / S", "N over S; population density", "mật độ quần thể", 8, "Số cá thể trên một đơn vị diện tích (hoặc thể tích)"],
    ["cá thể/m²", "individuals per square metre", "cá thể trên mét vuông", 8],
    ["♂ : ♀", "the ratio of males to females", "tỉ lệ đực trên cái", 8],
    ["°C", "degrees Celsius", "độ C", 8],
  ],
  units: [
    ["µm", "micrometre", "mi-crô-mét", 8, "1 µm = 0,001 mm (quốc tế viết 0.001 mm)"],
    ["nm", "nanometre", "na-nô-mét", 8],
    ["mm", "millimetre", "mi-li-mét", 8],
    ["mL", "millilitre", "mi-li-lít", 8],
    ["g", "gram", "gam", 8],
    ["kg", "kilogram", "ki-lô-gam", 8],
    ["%", "percent", "phần trăm", 8],
    ["ppm", "parts per million", "phần triệu", 8],
  ],
};

export const SYMBOLS: SciSymbol[] = (Object.keys(RAW) as SymbolTopic[]).flatMap((topic) =>
  RAW[topic].map(([sym, en, vi, grade, note], i) => ({ id: `${topic}-${i + 1}`, topic, sym, en, vi, grade, ...(note ? { note } : {}) }))
);

/** Câu máy đọc: phần trước dấu ";" (cách đọc chính) */
export const sayOf = (s: SciSymbol) => s.en.split(";")[0].trim();

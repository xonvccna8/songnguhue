// Kho học liệu KHTN 8 (Kết nối tri thức) · Chương 7 "Sinh học cơ thể người" (Bài 30–40) + Chương 8 "Sinh vật và môi trường" (Bài 41–47).
// Chỉ gồm link từ nguồn uy tín, đã kiểm tra tự động ngày 23/10/2026 (video: YouTube oEmbed đúng tên + đúng kênh; trang web: mở được):
//   TED-Ed · Crash Course / Crash Course Kids · Amoeba Sisters · Bozeman Science · Nemours KidsHealth · National Geographic Education ·
//   NASA Science (Climate Kids) · PhET (ĐH Colorado) · Hành trang số (NXB Giáo dục VN) · Viện Dinh dưỡng Quốc gia · Tiêm chủng mở rộng QG.
// Nạp vào Firestore bằng: npm run seed:kho  (scripts/seed-kho.mts — id cố định, chạy lại không bị trùng; --remove để gỡ).
// Thuật ngữ: tiếng Anh + IPA (Anh – Anh, giống tiết mẫu) + nghĩa theo SGK; gắn curLessonIds để hiện ở "Xem trước bài" và trình soạn bài.
import type { Bi } from "@/lib/live/types";
import { netlogoUrl, type ResourceKind } from "@/lib/library/resources";

export const KHO_SEED = "kho-khtn8-v1";

export interface KhoResource {
  kind: ResourceKind;
  url: string;
  title: Bi;
  /** Nguồn + gợi ý dùng trên lớp */
  note: string;
}

export interface KhoTerm {
  en: string;
  ipa: string;
  vi: string;
}

export interface KhoLesson {
  /** Mã bài trong khung chương trình (src/lib/curriculum) */
  curLessonId: string;
  resources: KhoResource[];
  terms: KhoTerm[];
}

const yt = (id: string) => `https://www.youtube.com/watch?v=${id}`;
const TED = "Nguồn: TED-Ed (tiếng Anh). Bật phụ đề CC, chọn Tiếng Việt nếu có; chiếu lần 1 song ngữ, lần 2 chỉ tiếng Anh.";
const CC = "Nguồn: Crash Course (tiếng Anh, nói nhanh). Dùng cho HS mức E3 hoặc chiếu từng đoạn ngắn có phụ đề.";
const CCK = "Nguồn: Crash Course Kids (tiếng Anh dễ, phù hợp THCS). Bật phụ đề CC.";
const KH = "Nguồn: Nemours KidsHealth — bài đọc tiếng Anh dễ cho HS (mức E2–E3), có nút nghe đọc trên trang.";
const NG = "Nguồn: National Geographic Education — bài đọc tiếng Anh có hình, có bảng từ vựng (Vocabulary) cuối trang.";

/** Dùng chung cả khối 8 (không gắn bài) */
export const KHO_COMMON: KhoResource[] = [
  {
    kind: "web",
    url: "https://hanhtrangso.nxbgd.vn/",
    title: { vi: "Sách điện tử KHTN 8 – Kết nối tri thức (Hành trang số)", en: "Natural Science 8 e-textbook (Hanh trang so)" },
    note: "Nguồn chính thức: NXB Giáo dục Việt Nam. Đăng nhập, nhập mã trên tem sách để mở SGK + học liệu điện tử của bộ Kết nối tri thức.",
  },
];

export const KHO_KHTN8: KhoLesson[] = [
  // ===================== CHƯƠNG 7. SINH HỌC CƠ THỂ NGƯỜI =====================
  {
    curLessonId: "n8-30",
    resources: [
      { kind: "web", url: "https://kidshealth.org/en/kids/htbw/", title: { vi: "Cơ thể người hoạt động thế nào – các hệ cơ quan", en: "How the Body Works" }, note: `${KH} Mỗi hệ cơ quan một bài ngắn + video; giao mỗi tổ tìm hiểu 1 hệ.` },
    ],
    terms: [
      { en: "human body", ipa: "/ˈhjuːmən ˈbɒdi/", vi: "cơ thể người" },
      { en: "tissue", ipa: "/ˈtɪʃuː/", vi: "mô" },
      { en: "organ", ipa: "/ˈɔːɡən/", vi: "cơ quan" },
      { en: "organ system", ipa: "/ˈɔːɡən ˈsɪstəm/", vi: "hệ cơ quan" },
      { en: "function", ipa: "/ˈfʌŋkʃn/", vi: "chức năng" },
      { en: "coordination", ipa: "/kəʊˌɔːdɪˈneɪʃn/", vi: "sự phối hợp" },
    ],
  },
  {
    curLessonId: "n8-31",
    resources: [
      { kind: "video", url: yt("VVL-8zr2hk4"), title: { vi: "Hệ cơ hoạt động như thế nào?", en: "How your muscular system works" }, note: TED },
      { kind: "web", url: "https://kidshealth.org/en/kids/bones.html", title: { vi: "Xương của em", en: "Your Bones" }, note: KH },
      { kind: "web", url: "https://kidshealth.org/en/kids/muscles.html", title: { vi: "Cơ của em", en: "Your Muscles" }, note: KH },
    ],
    terms: [
      { en: "musculoskeletal system", ipa: "/ˌmʌskjələʊˈskelətl ˈsɪstəm/", vi: "hệ vận động" },
      { en: "skeleton", ipa: "/ˈskelɪtn/", vi: "bộ xương" },
      { en: "bone", ipa: "/bəʊn/", vi: "xương" },
      { en: "muscle", ipa: "/ˈmʌsl/", vi: "cơ" },
      { en: "joint", ipa: "/dʒɔɪnt/", vi: "khớp" },
      { en: "muscle contraction", ipa: "/ˈmʌsl kənˈtrækʃn/", vi: "sự co cơ" },
      { en: "posture", ipa: "/ˈpɒstʃə(r)/", vi: "tư thế" },
    ],
  },
  {
    curLessonId: "n8-32",
    resources: [
      { kind: "video", url: yt("Og5xAdC8EUI"), title: { vi: "Hệ tiêu hoá hoạt động như thế nào?", en: "How your digestive system works" }, note: TED },
      { kind: "video", url: yt("xyQY8a-ng6g"), title: { vi: "Thức ăn ảnh hưởng đến não bộ ra sao?", en: "How the food you eat affects your brain" }, note: `${TED} Dùng cho phần chế độ dinh dưỡng hợp lí.` },
      { kind: "web", url: "https://kidshealth.org/en/kids/digestive-system.html", title: { vi: "Hệ tiêu hoá của em", en: "Your Digestive System" }, note: KH },
      { kind: "web", url: "https://viendinhduong.vn/", title: { vi: "Viện Dinh dưỡng Quốc gia – tháp dinh dưỡng, lời khuyên dinh dưỡng", en: "National Institute of Nutrition (Viet Nam)" }, note: "Nguồn chính thức tiếng Việt (Bộ Y tế). Tìm “Tháp dinh dưỡng hợp lý” cho lứa tuổi 12–14 để HS xây dựng thực đơn." },
    ],
    terms: [
      { en: "nutrition", ipa: "/njuˈtrɪʃn/", vi: "dinh dưỡng" },
      { en: "nutrient", ipa: "/ˈnjuːtriənt/", vi: "chất dinh dưỡng" },
      { en: "digestion", ipa: "/daɪˈdʒestʃən/", vi: "sự tiêu hoá" },
      { en: "stomach", ipa: "/ˈstʌmək/", vi: "dạ dày" },
      { en: "small intestine", ipa: "/smɔːl ɪnˈtestɪn/", vi: "ruột non" },
      { en: "large intestine", ipa: "/lɑːdʒ ɪnˈtestɪn/", vi: "ruột già" },
      { en: "balanced diet", ipa: "/ˈbælənst ˈdaɪət/", vi: "chế độ ăn cân bằng (hợp lí)" },
      { en: "food safety", ipa: "/fuːd ˈseɪfti/", vi: "an toàn thực phẩm" },
    ],
  },
  {
    curLessonId: "n8-33",
    resources: [
      { kind: "video", url: yt("ruM4Xxhx32U"), title: { vi: "Tim bơm máu thật ra như thế nào?", en: "How the heart actually pumps blood" }, note: TED },
      { kind: "video", url: yt("PSRJfaAYkW4"), title: { vi: "Hệ miễn dịch hoạt động thế nào?", en: "How does your immune system work?" }, note: TED },
      { kind: "video", url: yt("rb7TVW77ZCs"), title: { vi: "Vaccine hoạt động như thế nào?", en: "How do vaccines work?" }, note: TED },
      { kind: "web", url: "https://kidshealth.org/en/kids/heart.html", title: { vi: "Tim và hệ tuần hoàn", en: "Your Heart & Circulatory System" }, note: KH },
      { kind: "web", url: "https://kidshealth.org/en/kids/blood.html", title: { vi: "Máu là gì? – các thành phần của máu", en: "What's Blood?" }, note: KH },
      { kind: "web", url: "https://tiemchungmorong.vn/", title: { vi: "Chương trình Tiêm chủng mở rộng Quốc gia", en: "National Expanded Programme on Immunization (Viet Nam)" }, note: "Nguồn chính thức tiếng Việt. Dùng khi học về vaccine, miễn dịch: lịch tiêm chủng, các bệnh được phòng bằng vaccine." },
    ],
    terms: [
      { en: "blood", ipa: "/blʌd/", vi: "máu" },
      { en: "plasma", ipa: "/ˈplæzmə/", vi: "huyết tương" },
      { en: "red blood cell", ipa: "/red blʌd sel/", vi: "hồng cầu" },
      { en: "white blood cell", ipa: "/waɪt blʌd sel/", vi: "bạch cầu" },
      { en: "platelet", ipa: "/ˈpleɪtlət/", vi: "tiểu cầu" },
      { en: "heart", ipa: "/hɑːt/", vi: "tim" },
      { en: "blood vessel", ipa: "/blʌd ˈvesl/", vi: "mạch máu" },
      { en: "blood group", ipa: "/blʌd ɡruːp/", vi: "nhóm máu" },
      { en: "blood transfusion", ipa: "/blʌd trænsˈfjuːʒn/", vi: "truyền máu" },
      { en: "antigen", ipa: "/ˈæntɪdʒən/", vi: "kháng nguyên" },
      { en: "antibody", ipa: "/ˈæntibɒdi/", vi: "kháng thể" },
      { en: "immunity", ipa: "/ɪˈmjuːnəti/", vi: "miễn dịch" },
      { en: "vaccine", ipa: "/ˈvæksiːn/", vi: "vaccine" },
    ],
  },
  {
    curLessonId: "n8-34",
    resources: [
      { kind: "video", url: yt("8NUxvJS-_0k"), title: { vi: "Phổi hoạt động như thế nào?", en: "How do lungs work?" }, note: TED },
      { kind: "web", url: "https://kidshealth.org/en/kids/lungs.html", title: { vi: "Phổi và hệ hô hấp", en: "Your Lungs & Respiratory System" }, note: KH },
      { kind: "web", url: "https://kidshealth.org/en/kids/asthma.html", title: { vi: "Bệnh hen (suyễn)", en: "Asthma" }, note: `${KH} Dùng cho phần bệnh về đường hô hấp.` },
      { kind: "web", url: "https://kidshealth.org/en/kids/smoking.html", title: { vi: "Tác hại của thuốc lá", en: "Smoking Stinks!" }, note: KH },
      { kind: "web", url: "https://education.nationalgeographic.org/resource/air-pollution/", title: { vi: "Ô nhiễm không khí", en: "Air Pollution" }, note: NG },
    ],
    terms: [
      { en: "respiratory system", ipa: "/rəˈspɪrətri ˈsɪstəm/", vi: "hệ hô hấp" },
      { en: "lungs", ipa: "/lʌŋz/", vi: "phổi" },
      { en: "trachea", ipa: "/trəˈkiːə/", vi: "khí quản" },
      { en: "bronchus", ipa: "/ˈbrɒŋkəs/", vi: "phế quản" },
      { en: "alveoli", ipa: "/ælˈviːəlaɪ/", vi: "phế nang" },
      { en: "breathe", ipa: "/briːð/", vi: "thở" },
      { en: "air pollution", ipa: "/eə(r) pəˈluːʃn/", vi: "ô nhiễm không khí" },
    ],
  },
  {
    curLessonId: "n8-35",
    resources: [
      { kind: "video", url: yt("FN3MFhYPWWo"), title: { vi: "Thận hoạt động như thế nào?", en: "How do your kidneys work?" }, note: TED },
      { kind: "web", url: "https://kidshealth.org/en/kids/kidneys.html", title: { vi: "Thận của em", en: "Your Kidneys" }, note: KH },
    ],
    terms: [
      { en: "excretory system", ipa: "/ɪkˈskriːtəri ˈsɪstəm/", vi: "hệ bài tiết" },
      { en: "kidney", ipa: "/ˈkɪdni/", vi: "thận" },
      { en: "ureter", ipa: "/juˈriːtə(r)/", vi: "ống dẫn nước tiểu" },
      { en: "bladder", ipa: "/ˈblædə(r)/", vi: "bóng đái" },
      { en: "urine", ipa: "/ˈjʊərɪn/", vi: "nước tiểu" },
      { en: "kidney stone", ipa: "/ˈkɪdni stəʊn/", vi: "sỏi thận" },
    ],
  },
  {
    curLessonId: "n8-36",
    resources: [
      { kind: "video", url: yt("Iz0Q9nTZCw4"), title: { vi: "Cân bằng môi trường trong và cơ chế điều hoà ngược", en: "Homeostasis and Negative/Positive Feedback" }, note: "Nguồn: Amoeba Sisters (tiếng Anh rõ, hình vẽ dễ hiểu). Bật phụ đề CC." },
      { kind: "video", url: yt("wbh3SjzydnQ"), title: { vi: "Gan làm những việc gì?", en: "What does the liver do?" }, note: `${TED} Liên hệ vai trò của gan trong điều hoà glucose máu.` },
    ],
    terms: [
      { en: "internal environment", ipa: "/ɪnˈtɜːnl ɪnˈvaɪrənmənt/", vi: "môi trường trong (của cơ thể)" },
      { en: "homeostasis", ipa: "/ˌhəʊmiəˈsteɪsɪs/", vi: "cân bằng môi trường trong (cân bằng nội môi)" },
      { en: "blood glucose", ipa: "/blʌd ˈɡluːkəʊs/", vi: "glucose trong máu (đường huyết)" },
      { en: "blood pressure", ipa: "/blʌd ˈpreʃə(r)/", vi: "huyết áp" },
      { en: "uric acid", ipa: "/ˌjʊərɪk ˈæsɪd/", vi: "uric acid" },
      { en: "liver", ipa: "/ˈlɪvə(r)/", vi: "gan" },
    ],
  },
  {
    curLessonId: "n8-37",
    resources: [
      { kind: "video", url: yt("uU_4uA6-zcE"), title: { vi: "Dây thần kinh hoạt động thế nào?", en: "How do nerves work?" }, note: TED },
      { kind: "video", url: yt("syaQgmxb5i0"), title: { vi: "Mắt của em hoạt động thế nào?", en: "How Your Eyes Work" }, note: "Nguồn: Nemours KidsHealth (tiếng Anh dễ). Bật phụ đề CC." },
      { kind: "video", url: yt("LkGOGzpbrCk"), title: { vi: "Khoa học về thính giác", en: "The science of hearing" }, note: TED },
      { kind: "video", url: yt("8qK0hxuXOC8"), title: { vi: "Chất gây nghiện ảnh hưởng đến não như thế nào?", en: "How do drugs affect the brain?" }, note: `${TED} Dùng cho phần tác hại của chất gây nghiện; GV xem trước.` },
      { kind: "simulation", url: "https://phet.colorado.edu/en/simulations/neuron", title: { vi: "Thí nghiệm ảo: Tế bào thần kinh (nơron)", en: "Neuron (PhET)" }, note: "Nguồn: PhET, ĐH Colorado. Có giao diện tiếng Việt (mở ở mục Thí nghiệm ảo để đổi Anh/Việt)." },
      { kind: "simulation", url: "https://phet.colorado.edu/en/simulations/color-vision", title: { vi: "Thí nghiệm ảo: Mắt nhìn màu sắc", en: "Color Vision (PhET)" }, note: "Nguồn: PhET, ĐH Colorado. Minh hoạ mắt nhận biết màu nhờ ánh sáng đỏ, lục, lam." },
      { kind: "web", url: "https://kidshealth.org/en/kids/brain.html", title: { vi: "Não và hệ thần kinh", en: "Your Brain & Nervous System" }, note: KH },
      { kind: "web", url: "https://kidshealth.org/en/kids/eyes.html", title: { vi: "Mắt của em", en: "Your Eyes" }, note: KH },
      { kind: "web", url: "https://kidshealth.org/en/kids/ears.html", title: { vi: "Tai của em", en: "Your Ears" }, note: KH },
      { kind: "web", url: "https://kidshealth.org/en/kids/alcohol.html", title: { vi: "Rượu bia và cơ thể", en: "Alcohol" }, note: `${KH} Dùng cho phần chất gây nghiện.` },
    ],
    terms: [
      { en: "nervous system", ipa: "/ˈnɜːvəs ˈsɪstəm/", vi: "hệ thần kinh" },
      { en: "brain", ipa: "/breɪn/", vi: "não" },
      { en: "spinal cord", ipa: "/ˈspaɪnl kɔːd/", vi: "tuỷ sống" },
      { en: "nerve", ipa: "/nɜːv/", vi: "dây thần kinh" },
      { en: "neuron", ipa: "/ˈnjʊərɒn/", vi: "nơron (tế bào thần kinh)" },
      { en: "sense organ", ipa: "/sens ˈɔːɡən/", vi: "giác quan" },
      { en: "retina", ipa: "/ˈretɪnə/", vi: "màng lưới (võng mạc)" },
      { en: "eardrum", ipa: "/ˈɪədrʌm/", vi: "màng nhĩ" },
      { en: "short-sightedness", ipa: "/ˌʃɔːt ˈsaɪtɪdnəs/", vi: "tật cận thị" },
      { en: "addictive substance", ipa: "/əˈdɪktɪv ˈsʌbstəns/", vi: "chất gây nghiện" },
    ],
  },
  {
    curLessonId: "n8-38",
    resources: [
      { kind: "video", url: yt("-SPRPkLoKp8"), title: { vi: "Hormone hoạt động như thế nào?", en: "How do your hormones work?" }, note: TED },
      { kind: "video", url: yt("iNrUpBwU3q0"), title: { vi: "Tuyến giáp điều hoà trao đổi chất ra sao?", en: "How does the thyroid manage your metabolism?" }, note: `${TED} Liên hệ bệnh bướu cổ do thiếu iodine.` },
      { kind: "web", url: "https://kidshealth.org/en/kids/endocrine.html", title: { vi: "Hệ nội tiết của em", en: "Your Endocrine System" }, note: KH },
    ],
    terms: [
      { en: "endocrine system", ipa: "/ˈendəkrɪn ˈsɪstəm/", vi: "hệ nội tiết" },
      { en: "gland", ipa: "/ɡlænd/", vi: "tuyến" },
      { en: "hormone", ipa: "/ˈhɔːməʊn/", vi: "hormone" },
      { en: "thyroid gland", ipa: "/ˈθaɪrɔɪd ɡlænd/", vi: "tuyến giáp" },
      { en: "pancreas", ipa: "/ˈpæŋkriəs/", vi: "tuyến tuỵ" },
      { en: "insulin", ipa: "/ˈɪnsjəlɪn/", vi: "insulin" },
      { en: "diabetes", ipa: "/ˌdaɪəˈbiːtiːz/", vi: "bệnh tiểu đường (đái tháo đường)" },
      { en: "goitre", ipa: "/ˈɡɔɪtə(r)/", vi: "bệnh bướu cổ" },
    ],
  },
  {
    curLessonId: "n8-39",
    resources: [
      { kind: "video", url: yt("OxPlCkTKhzY"), title: { vi: "Khoa học về làn da", en: "The science of skin" }, note: TED },
      { kind: "web", url: "https://kidshealth.org/en/kids/skin.html", title: { vi: "Làn da của em", en: "Your Skin" }, note: KH },
      { kind: "web", url: "https://kidshealth.org/en/kids/sweat.html", title: { vi: "Mồ hôi là gì? – da giúp hạ nhiệt", en: "What's Sweat?" }, note: `${KH} Dùng cho phần điều hoà thân nhiệt.` },
    ],
    terms: [
      { en: "skin", ipa: "/skɪn/", vi: "da" },
      { en: "epidermis", ipa: "/ˌepɪˈdɜːmɪs/", vi: "lớp biểu bì" },
      { en: "dermis", ipa: "/ˈdɜːmɪs/", vi: "lớp bì" },
      { en: "sweat gland", ipa: "/swet ɡlænd/", vi: "tuyến mồ hôi" },
      { en: "body temperature", ipa: "/ˈbɒdi ˈtemprətʃə(r)/", vi: "thân nhiệt" },
      { en: "heatstroke", ipa: "/ˈhiːtstrəʊk/", vi: "cảm nóng (say nắng)" },
      { en: "first aid", ipa: "/ˌfɜːst ˈeɪd/", vi: "sơ cứu" },
    ],
  },
  {
    curLessonId: "n8-40",
    resources: [
      { kind: "video", url: yt("ayzN5f3qN8g"), title: { vi: "Kinh nguyệt diễn ra như thế nào?", en: "How menstruation works" }, note: `${TED} GV xem trước, chọn thời điểm chiếu phù hợp.` },
      { kind: "web", url: "https://kidshealth.org/en/kids/puberty.html", title: { vi: "Tất cả về tuổi dậy thì", en: "All About Puberty" }, note: KH },
      { kind: "web", url: "https://kidshealth.org/en/teens/male-repro.html", title: { vi: "Cơ quan sinh dục nam", en: "Male Reproductive System" }, note: "Nguồn: Nemours KidsHealth (bài cho tuổi teen, tiếng Anh). GV dùng để tham khảo, chọn lọc khi giới thiệu." },
      { kind: "web", url: "https://kidshealth.org/en/teens/female-repro.html", title: { vi: "Cơ quan sinh dục nữ", en: "The Female Reproductive System" }, note: "Nguồn: Nemours KidsHealth (bài cho tuổi teen, tiếng Anh). GV dùng để tham khảo, chọn lọc khi giới thiệu." },
      { kind: "web", url: "https://kidshealth.org/en/teens/std.html", title: { vi: "Các bệnh lây truyền qua đường tình dục", en: "Sexually Transmitted Diseases" }, note: "Nguồn: Nemours KidsHealth (bài cho tuổi teen). Dùng cho phần phòng tránh bệnh lây truyền qua đường sinh dục." },
    ],
    terms: [
      { en: "reproductive system", ipa: "/ˌriːprəˈdʌktɪv ˈsɪstəm/", vi: "hệ sinh dục" },
      { en: "testis", ipa: "/ˈtestɪs/", vi: "tinh hoàn" },
      { en: "ovary", ipa: "/ˈəʊvəri/", vi: "buồng trứng" },
      { en: "sperm", ipa: "/spɜːm/", vi: "tinh trùng" },
      { en: "egg cell", ipa: "/eɡ sel/", vi: "tế bào trứng" },
      { en: "puberty", ipa: "/ˈpjuːbəti/", vi: "tuổi dậy thì" },
      { en: "menstruation", ipa: "/ˌmenstruˈeɪʃn/", vi: "kinh nguyệt" },
      { en: "contraception", ipa: "/ˌkɒntrəˈsepʃn/", vi: "biện pháp tránh thai" },
    ],
  },
  // ===================== CHƯƠNG 8. SINH VẬT VÀ MÔI TRƯỜNG =====================
  {
    curLessonId: "n8-41",
    resources: [
      { kind: "video", url: yt("p15IrEuhYmo"), title: { vi: "Ngôi nhà của sinh vật – môi trường sống", en: "Home Sweet Habitat" }, note: CCK },
      { kind: "web", url: "https://education.nationalgeographic.org/resource/habitat/", title: { vi: "Môi trường sống", en: "Habitat" }, note: NG },
      { kind: "web", url: "https://education.nationalgeographic.org/resource/abiotic-factors/", title: { vi: "Nhân tố vô sinh", en: "Abiotic Factors" }, note: NG },
    ],
    terms: [
      { en: "environment", ipa: "/ɪnˈvaɪrənmənt/", vi: "môi trường" },
      { en: "habitat", ipa: "/ˈhæbɪtæt/", vi: "môi trường sống" },
      { en: "ecological factor", ipa: "/ˌiːkəˈlɒdʒɪkl ˈfæktə(r)/", vi: "nhân tố sinh thái" },
      { en: "abiotic factor", ipa: "/ˌeɪbaɪˈɒtɪk ˈfæktə(r)/", vi: "nhân tố vô sinh" },
      { en: "biotic factor", ipa: "/baɪˈɒtɪk ˈfæktə(r)/", vi: "nhân tố hữu sinh" },
      { en: "limit of tolerance", ipa: "/ˈlɪmɪt əv ˈtɒlərəns/", vi: "giới hạn sinh thái" },
    ],
  },
  {
    curLessonId: "n8-42",
    resources: [
      { kind: "video", url: yt("RBOsqmBQBQk"), title: { vi: "Sinh thái học quần thể", en: "Population Ecology – Crash Course Ecology #2" }, note: CC },
      { kind: "video", url: yt("E8dkWQVFAoA"), title: { vi: "Sự tăng dân số loài người", en: "Human Population Growth – Crash Course Ecology #3" }, note: CC },
    ],
    terms: [
      { en: "population", ipa: "/ˌpɒpjuˈleɪʃn/", vi: "quần thể" },
      { en: "species", ipa: "/ˈspiːʃiːz/", vi: "loài" },
      { en: "population size", ipa: "/ˌpɒpjuˈleɪʃn saɪz/", vi: "số lượng cá thể của quần thể" },
      { en: "population density", ipa: "/ˌpɒpjuˈleɪʃn ˈdensəti/", vi: "mật độ quần thể" },
      { en: "sex ratio", ipa: "/seks ˈreɪʃiəʊ/", vi: "tỉ lệ giới tính" },
      { en: "age group", ipa: "/eɪdʒ ɡruːp/", vi: "nhóm tuổi" },
      { en: "distribution", ipa: "/ˌdɪstrɪˈbjuːʃn/", vi: "sự phân bố" },
    ],
  },
  {
    curLessonId: "n8-43",
    resources: [
      { kind: "video", url: yt("GK_vRtHJZu4"), title: { vi: "Vì sao đa dạng sinh học quan trọng?", en: "Why is biodiversity so important?" }, note: TED },
      { kind: "video", url: yt("mFDiiSqGB7M"), title: { vi: "Quần xã: quan hệ vật săn mồi – con mồi", en: "Community Ecology II: Predators – Crash Course Ecology #5" }, note: CC },
      { kind: "web", url: "https://education.nationalgeographic.org/resource/biodiversity/", title: { vi: "Đa dạng sinh học", en: "Biodiversity" }, note: NG },
    ],
    terms: [
      { en: "community", ipa: "/kəˈmjuːnəti/", vi: "quần xã" },
      { en: "biodiversity", ipa: "/ˌbaɪəʊdaɪˈvɜːsəti/", vi: "đa dạng sinh học" },
      { en: "species composition", ipa: "/ˈspiːʃiːz ˌkɒmpəˈzɪʃn/", vi: "thành phần loài" },
      { en: "dominant species", ipa: "/ˈdɒmɪnənt ˈspiːʃiːz/", vi: "loài ưu thế" },
      { en: "predator", ipa: "/ˈpredətə(r)/", vi: "sinh vật săn mồi" },
      { en: "prey", ipa: "/preɪ/", vi: "con mồi" },
      { en: "competition", ipa: "/ˌkɒmpəˈtɪʃn/", vi: "sự cạnh tranh" },
    ],
  },
  {
    curLessonId: "n8-44",
    resources: [
      { kind: "video", url: yt("MuKs9o1s8h8"), title: { vi: "Chuỗi thức ăn kì diệu", en: "Fabulous Food Chains – Crash Course Kids #7.1" }, note: CCK },
      { kind: "video", url: yt("uB61rfeeAsM"), title: { vi: "Sinh vật phân giải", en: "The Dirt on Decomposers – Crash Course Kids #7.2" }, note: CCK },
      { kind: "video", url: yt("KQF9WdZrH_c"), title: { vi: "Hệ sinh thái là gì?", en: "What Are Ecosystems? – Crash Course Geography #15" }, note: CC },
      { kind: "video", url: yt("v6ubvEJ3KGM"), title: { vi: "Dòng năng lượng trong hệ sinh thái", en: "Ecosystem Ecology – Crash Course Ecology #7" }, note: `${CC} Dùng cho phần tháp sinh thái.` },
      { kind: "web", url: "https://education.nationalgeographic.org/resource/ecosystem/", title: { vi: "Hệ sinh thái", en: "Ecosystem" }, note: NG },
      { kind: "web", url: "https://education.nationalgeographic.org/resource/food-chain/", title: { vi: "Chuỗi thức ăn", en: "Food Chain" }, note: NG },
      { kind: "web", url: "https://education.nationalgeographic.org/resource/food-web/", title: { vi: "Lưới thức ăn", en: "Food Web" }, note: NG },
    ],
    terms: [
      { en: "ecosystem", ipa: "/ˈiːkəʊsɪstəm/", vi: "hệ sinh thái" },
      { en: "food chain", ipa: "/fuːd tʃeɪn/", vi: "chuỗi thức ăn" },
      { en: "food web", ipa: "/fuːd web/", vi: "lưới thức ăn" },
      { en: "producer", ipa: "/prəˈdjuːsə(r)/", vi: "sinh vật sản xuất" },
      { en: "consumer", ipa: "/kənˈsjuːmə(r)/", vi: "sinh vật tiêu thụ" },
      { en: "decomposer", ipa: "/ˌdiːkəmˈpəʊzə(r)/", vi: "sinh vật phân giải" },
      { en: "ecological pyramid", ipa: "/ˌiːkəˈlɒdʒɪkl ˈpɪrəmɪd/", vi: "tháp sinh thái" },
    ],
  },
  {
    curLessonId: "n8-45",
    resources: [
      { kind: "web", url: "https://education.nationalgeographic.org/resource/biosphere/", title: { vi: "Sinh quyển", en: "Biosphere" }, note: NG },
      { kind: "web", url: "https://education.nationalgeographic.org/resource/biomes/", title: { vi: "Các khu sinh học", en: "Biomes" }, note: NG },
      { kind: "web", url: "https://education.nationalgeographic.org/resource/rain-forest/", title: { vi: "Rừng mưa nhiệt đới", en: "Rainforest" }, note: NG },
      { kind: "web", url: "https://education.nationalgeographic.org/resource/desert/", title: { vi: "Hoang mạc", en: "Desert" }, note: NG },
      { kind: "web", url: "https://education.nationalgeographic.org/resource/coral-reefs/", title: { vi: "Rạn san hô", en: "Coral Reefs" }, note: NG },
      { kind: "web", url: "https://education.nationalgeographic.org/resource/marine-ecosystems/", title: { vi: "Hệ sinh thái biển", en: "Marine Ecosystems" }, note: NG },
    ],
    terms: [
      { en: "biosphere", ipa: "/ˈbaɪəʊsfɪə(r)/", vi: "sinh quyển" },
      { en: "biome", ipa: "/ˈbaɪəʊm/", vi: "khu sinh học" },
      { en: "tropical rainforest", ipa: "/ˈtrɒpɪkl ˈreɪnfɒrɪst/", vi: "rừng mưa nhiệt đới" },
      { en: "desert", ipa: "/ˈdezət/", vi: "hoang mạc" },
      { en: "grassland", ipa: "/ˈɡrɑːslænd/", vi: "thảo nguyên" },
      { en: "coral reef", ipa: "/ˈkɒrəl riːf/", vi: "rạn san hô" },
    ],
  },
  {
    curLessonId: "n8-46",
    resources: [
      { kind: "video", url: yt("spTWwqVP_2s"), title: { vi: "Mối đe doạ từ loài ngoại lai xâm hại", en: "The threat of invasive species" }, note: `${TED} Ví dụ về nguyên nhân làm mất cân bằng tự nhiên.` },
      { kind: "video", url: yt("1fkGqO0Xk94"), title: { vi: "Sinh vật làm thay đổi môi trường", en: "Big Changes in the Big Forest – Crash Course Kids #38.2" }, note: CCK },
      { kind: "video", url: yt("V49IovRSJDs"), title: { vi: "Diễn thế sinh thái", en: "Ecological Succession" }, note: "Nguồn: Bozeman Science (thầy Paul Andersen, tiếng Anh). Dùng cho HS mức E3 / mở rộng." },
      { kind: "web", url: "https://education.nationalgeographic.org/resource/keystone-species/", title: { vi: "Loài chủ chốt và sự cân bằng của hệ sinh thái", en: "Keystone Species" }, note: NG },
    ],
    terms: [
      { en: "balance of nature", ipa: "/ˈbæləns əv ˈneɪtʃə(r)/", vi: "cân bằng tự nhiên" },
      { en: "biological control", ipa: "/ˌbaɪəˈlɒdʒɪkl kənˈtrəʊl/", vi: "khống chế sinh học" },
      { en: "invasive species", ipa: "/ɪnˈveɪsɪv ˈspiːʃiːz/", vi: "loài ngoại lai xâm hại" },
      { en: "keystone species", ipa: "/ˈkiːstəʊn ˈspiːʃiːz/", vi: "loài chủ chốt" },
      { en: "deforestation", ipa: "/ˌdiːˌfɒrɪˈsteɪʃn/", vi: "nạn phá rừng" },
    ],
  },
  {
    curLessonId: "n8-47",
    resources: [
      { kind: "video", url: yt("SzcGTd8qWTg"), title: { vi: "Biến đổi khí hậu", en: "Climate Change – Crash Course Kids #41.2" }, note: CCK },
      { kind: "video", url: yt("5MSJssLAk5I"), title: { vi: "Học sinh có thể cứu động vật có nguy cơ tuyệt chủng thế nào?", en: "How kids can save endangered animals" }, note: "Nguồn: TED-Ed Student Talks — bài nói của một học sinh, tiếng Anh dễ; gợi ý cho dự án bảo vệ động vật hoang dã." },
      { kind: "simulation", url: "https://phet.colorado.edu/en/simulations/greenhouse-effect", title: { vi: "Thí nghiệm ảo: Hiệu ứng nhà kính", en: "Greenhouse Effect (PhET)" }, note: "Nguồn: PhET, ĐH Colorado. Tăng lượng khí nhà kính và quan sát nhiệt độ Trái Đất." },
      { kind: "web", url: "https://climatekids.nasa.gov/climate-change-meaning/", title: { vi: "Biến đổi khí hậu là gì?", en: "What Is Climate Change? (NASA)" }, note: "Nguồn: NASA Science – Climate Kids, tiếng Anh dễ cho HS." },
      { kind: "web", url: "https://education.nationalgeographic.org/resource/endangered-species/", title: { vi: "Loài có nguy cơ tuyệt chủng", en: "Endangered Species" }, note: NG },
      { kind: "web", url: "https://education.nationalgeographic.org/resource/wildlife-conservation/", title: { vi: "Bảo tồn động vật hoang dã", en: "Wildlife Conservation" }, note: NG },
      { kind: "web", url: "https://education.nationalgeographic.org/resource/water-pollution/", title: { vi: "Ô nhiễm nước", en: "Water Pollution" }, note: NG },
      { kind: "web", url: "https://education.nationalgeographic.org/resource/pollution/", title: { vi: "Ô nhiễm đất", en: "Land Pollution" }, note: NG },
      { kind: "web", url: "https://education.nationalgeographic.org/resource/climate-change/", title: { vi: "Biến đổi khí hậu (bài đọc)", en: "Climate Change" }, note: NG },
    ],
    terms: [
      { en: "wildlife", ipa: "/ˈwaɪldlaɪf/", vi: "động vật hoang dã" },
      { en: "endangered species", ipa: "/ɪnˈdeɪndʒəd ˈspiːʃiːz/", vi: "loài có nguy cơ tuyệt chủng" },
      { en: "pollution", ipa: "/pəˈluːʃn/", vi: "ô nhiễm" },
      { en: "pollutant", ipa: "/pəˈluːtənt/", vi: "chất gây ô nhiễm" },
      { en: "climate change", ipa: "/ˈklaɪmət tʃeɪndʒ/", vi: "biến đổi khí hậu" },
      { en: "greenhouse gas", ipa: "/ˈɡriːnhaʊs ɡæs/", vi: "khí nhà kính" },
      { en: "recycle", ipa: "/ˌriːˈsaɪkl/", vi: "tái chế" },
      { en: "conservation", ipa: "/ˌkɒnsəˈveɪʃn/", vi: "sự bảo tồn" },
    ],
  },
];

// ======================= Thí nghiệm ảo & mô hình 3D (đợt 2) =======================
// Kiểm tra ngày 23/10/2026: PhET + NetLogo Web + Learn.Genetics cho phép nhúng iframe; mô hình Sketchfab còn tồn tại,
// KHÔNG giới hạn độ tuổi, trang nhúng mở được (52/52). Chủ động bỏ mô hình toàn thân người; Bài 40 chỉ cấp tế bào / phôi.
// Thêm SAU danh sách cũ của mỗi bài → mã học liệu cũ giữ nguyên.

const phet = (slug: string, vi: string, en: string, note: string): KhoResource => ({
  kind: "simulation",
  url: `https://phet.colorado.edu/en/simulations/${slug}`,
  title: { vi: `Thí nghiệm ảo: ${vi}`, en: `${en} (PhET)` },
  note: `Nguồn: PhET, ĐH Colorado — có giao diện tiếng Việt. ${note}`,
});
const netlogo = (path: string, vi: string, en: string, note: string): KhoResource => ({
  kind: "simulation",
  url: netlogoUrl(path),
  title: { vi: `Mô phỏng: ${vi}`, en: `${en} (NetLogo)` },
  note: `Nguồn: NetLogo Web, ĐH Northwestern (giao diện tiếng Anh) — bấm setup rồi go. ${note}`,
});
const s3d = (uid: string, vi: string, en: string, author: string, note = ""): KhoResource => ({
  kind: "model3d",
  url: `https://sketchfab.com/models/${uid}`,
  title: { vi: `Mô hình 3D: ${vi}`, en },
  note: `Mô hình 3D của ${author} (Sketchfab) — xoay, phóng to bằng chuột hoặc ngón tay; chiếu toàn màn hình lên tivi.${note ? ` ${note}` : ""}`,
});

const KHO_SIMS: Record<string, KhoResource[]> = {
  "n8-30": [s3d("8a43f3a308994699a4000b17004d5220", "Các cơ quan và hệ cơ quan (có ghi tên)", "Human internal organs (labelled)", "3D4SCI", "Cho HS gọi tên từng cơ quan bằng tiếng Anh và xếp vào hệ cơ quan.")],
  "n8-31": [
    s3d("4de7b96a351a4a35b1b6e5415277ff07", "Bộ xương người", "Human skeleton", "diegoluga"),
    s3d("252887e2e755427c90d9e3d0c6d3025f", "Hộp sọ tách rời từng xương", "Exploding skull (Visible Interactive Human)", "WitmerLab – ĐH Ohio (Hoa Kỳ)"),
    s3d("0a2d68c6ec1f4ca783336c96f3c0a5fd", "Khớp gối", "Knee anatomy", "Bộ môn Giải phẫu – ĐH Dundee (Anh)"),
    s3d("cd8e31d740824d6b93791d52d53be525", "Các xương bàn tay", "Bones of the hand", "pearsetoomey"),
    s3d("8c1bcc3685cd40b3bd6b42e0445522a5", "Các cơ vùng đầu (tô màu)", "Colour-coded head muscle chart", "a4s"),
  ],
  "n8-32": [
    s3d("8c4c69035f4f4773813533d7ca56e516", "Ống tiêu hoá", "Gastrointestinal tract", "Ebers"),
    s3d("e0f1952de7204654ba469c3e887a029b", "Dạ dày", "Human stomach", "neshallads"),
    s3d("9cc281349c314cc4859e26af238f9cd5", "Mặt cắt răng", "Tooth cross-section", "Ebers"),
    s3d("9fa44e0421b44960affbb79ff18a38ee", "Lông ruột (vi nhung mao) – nơi hấp thụ chất dinh dưỡng", "Intestinal microvilli", "h3ydari96"),
    s3d("3a920101c4304eacaa3a422faacfc660", "Ruột", "Bowel anatomy", "Bộ môn Giải phẫu – ĐH Dundee (Anh)"),
  ],
  "n8-33": [
    s3d("775d6629622740de8a5ed61a959c7506", "Tim người đang đập", "Human heart (animated)", "michel.paschalis"),
    s3d("168b474fba564f688048212e99b4159d", "Tim người (chi tiết, chuyển động)", "Realistic human heart (animated)", "docjana"),
    s3d("246576050a644cb4ae16840922385e39", "Hành trình bên trong động mạch", "Arterial vessel tour", "bblakesley"),
    s3d("3ae309d331a049918b5788718ee58f35", "Các thành phần của máu", "Components of blood", "ARLOOPA (học liệu AR)"),
    s3d("657f7b34ab2e43878c4f366e3e940ebd", "Hồng cầu", "Red blood cells", "_Bonehead14"),
    s3d("4b0561323abb4a71af3b61e8b4951ca3", "Bạch cầu", "White blood cells", "h3ydari96"),
    netlogo("Biology/Virus", "Virus lây lan và miễn dịch", "Virus", "Liên hệ miễn dịch: người khỏi bệnh có miễn dịch."),
    netlogo("Networks/Virus on a Network", "Dịch lây qua tiếp xúc – vì sao cần vaccine", "Virus on a Network", "Tăng “gain-resistance-chance” (như tiêm vaccine), giảm số tiếp xúc rồi so sánh."),
  ],
  "n8-34": [
    phet("gases-intro", "Thể tích và áp suất – cơ chế thở", "Gases Intro", "Kéo rộng hộp khí ↔ lồng ngực nở ra khi hít vào."),
    phet("diffusion", "Khuếch tán – trao đổi khí ở phế nang", "Diffusion", "Oxygen và carbon dioxide đi từ nơi nồng độ cao đến nơi thấp."),
    s3d("ce09f4099a68467880f46e61eb9a3531", "Phổi", "Human lungs", "neshallads"),
    s3d("1cd55d26c1254ab7a5d0845fb9a207fe", "Đường dẫn khí", "Anatomy of the airways", "UMC Groningen (Hà Lan)"),
    s3d("f15898fffdca4c5792efb2774ddab372", "Phế quản và phế nang", "Bronchi and alveoli", "zames1992"),
  ],
  "n8-35": [
    s3d("0215aaf9e9a243cdafca249a979680b0", "Mặt cắt thận", "Kidney cross-section", "zames1992"),
    s3d("30319ce9c5a441bdb6feeb9926c15284", "Nephron – đơn vị chức năng của thận", "Nephron", "Ebers"),
    s3d("d7851420a5b84802aacd7e70e6ddb0c7", "Cầu thận – nơi lọc máu", "Glomerulus of the human kidney", "bblakesley"),
    phet("membrane-transport", "Vận chuyển các chất qua màng tế bào (mở rộng)", "Membrane Transport", "Liên hệ: thận hấp thụ lại chất có ích."),
  ],
  "n8-36": [
    s3d("b34ba50e38fd455bae43bd07b7ed2d3b", "Tuyến tuỵ và tá tràng – điều hoà đường huyết", "Pancreas and duodenum", "Ebers"),
    s3d("ed05d3b7b49b4014a09d7a9d62e4f421", "Các cơ quan trong ổ bụng (gan, tuỵ, thận…)", "Abdomen anatomy", "UMC Groningen (Hà Lan)"),
  ],
  "n8-37": [
    s3d("c1518abfd4d64539b0cf093716e25d4c", "Các thuỳ não", "Lobes of the brain", "ĐH Georgia (Hoa Kỳ)"),
    s3d("f3232919b5ac47fe8ad532905f20e86b", "Não, thân não và mắt", "Brain, brain stem and the eyes", "Ebers"),
    s3d("2e6be1399756494b9f185ce8c5900911", "Hệ thần kinh", "The nervous system", "Bộ môn Giải phẫu – ĐH Dundee (Anh)"),
    s3d("05984ac2e2d1459fb9e3a0fab47ccb8e", "Cấu tạo tế bào thần kinh (nơron)", "Nerve cell anatomy", "zames1992"),
    s3d("c6bde6cd35764f108dde933ad2c34142", "Tuỷ sống và dây thần kinh", "Nerves with a skeletal cross-section", "Ebers"),
    s3d("9fc8c2d381b34220a330c68876840783", "Mặt cắt mắt", "Eye cross-section", "zames1992"),
    s3d("6529d87d70604e37b6a15ec70c173b96", "Cấu tạo mắt", "Complete eye anatomy", "3D4SCI"),
    s3d("4f5438fc9337454587ec4a2c30c8c42f", "Mặt cắt tai", "Ear cross-section", "Ebers"),
    phet("geometric-optics", "Thấu kính tạo ảnh – mắt và tật cận thị", "Geometric Optics", "Ảnh rõ trên màn ↔ ảnh trên màng lưới."),
    phet("sound-waves", "Sóng âm – tai nghe âm thanh", "Sound Waves", "Âm quá to làm hại màng nhĩ."),
    {
      kind: "simulation",
      url: "https://learn.genetics.utah.edu/content/addiction/mouse/",
      title: { vi: "Mô phỏng: Chất gây nghiện tác động lên não (Mouse Party)", en: "Mouse Party (Learn.Genetics)" },
      note: "Nguồn: Learn.Genetics, ĐH Utah (tiếng Anh). Chọn chú chuột dùng nicotine, rượu… để xem tín hiệu giữa các nơron bị thay đổi. GV xem trước.",
    },
  ],
  "n8-38": [
    s3d("5238a9dfeee4455d84ffc03211aa8798", "Tuyến giáp (liên hệ bệnh bướu cổ)", "Thyroid gland", "GS. BS. Gustavo Penna"),
    s3d("8acf64dc315b49308b4fcbd47e48b92b", "Mặt cắt tuyến tuỵ (liên hệ bệnh tiểu đường)", "Pancreas cross-section", "h3ydari96"),
  ],
  "n8-39": [
    s3d("56c98c3710d94360a3481dc81aa4910f", "Cấu tạo da (lớp biểu bì, lớp bì, tuyến mồ hôi)", "Anatomy of the skin", "UMC Groningen (Hà Lan)"),
    s3d("d6d0a676fb9144638008db9154eed14c", "Mặt cắt da", "Skin cross-section", "zames1992"),
  ],
  "n8-40": [
    s3d("176d526066ca4c33b4b5fdfe33998e76", "Sự thụ tinh (trứng và tinh trùng)", "Egg and sperm fertilization", "ARLOOPA (học liệu AR)", "GV xem trước khi chiếu."),
    s3d("1045d02f9485466884380b4ce8931f2b", "Các giai đoạn phát triển của phôi thai", "Fetal development stages", "Ebers", "GV xem trước khi chiếu."),
  ],
  "n8-41": [
    netlogo("Biology/Evolution/Bug Hunt Camouflage", "Săn bọ – màu ngụy trang hợp với môi trường", "Bug Hunt Camouflage", "Kẻ săn mồi là nhân tố hữu sinh."),
    s3d("c32d977c14e04e5ebc1fbef9b6111957", "Rễ cây rừng ngập mặn – thích nghi với môi trường", "Mangrove tree roots", "lucq22"),
    s3d("fb499e4ae4c749f58a9f10f60e38cf1a", "Xương rồng saguaro – thích nghi với nơi khô hạn", "Saguaro cactus", "PlantCatalog"),
    s3d("cf04f5ad535e4775902b4668ef827a89", "Địa y (quét thật) – sinh vật nhạy với ô nhiễm không khí", "Lichen macro scan", "TShahan"),
  ],
  "n8-42": [
    netlogo("Biology/Simple Birth Rates", "Tỉ lệ sinh và số lượng quần thể", "Simple Birth Rates", ""),
    phet("natural-selection", "Quần thể thỏ thay đổi theo thức ăn, kẻ thù, môi trường", "Natural Selection", "Thêm sói / bớt thức ăn rồi xem số lượng cá thể."),
  ],
  "n8-43": [
    netlogo("Biology/Wolf Sheep Predation", "Sói – cừu – cỏ: vật săn mồi và con mồi", "Wolf Sheep Predation", "Quan hệ giữa các loài trong quần xã."),
    s3d("78140c7df7214a1792470885f31d8f40", "Ong mật – thụ phấn cho hoa (quan hệ hỗ trợ)", "The honeybee", "Striga"),
  ],
  "n8-44": [
    netlogo("Biology/Rabbits Grass Weeds", "Thỏ – cỏ – cỏ dại: chuỗi thức ăn", "Rabbits Grass Weeds", "Vẽ chuỗi thức ăn từ mô hình."),
    s3d("dbb33dd9d5d746a1a0b36e1c059b6b3d", "Bọ hung – sinh vật phân giải", "Dung beetle (animated)", "Zacxophone"),
    s3d("0de8bc6c368f4870a8ece254783feeec", "Nấm – sinh vật phân giải", "Blue oyster mushrooms", "hialda"),
  ],
  "n8-45": [
    s3d("39abb5860a584e3fb2ec6cee5ecce2db", "Rạn san hô trên và dưới mặt nước", "Coral reef – above and below", "kevin_pauly"),
    s3d("99865b3ea39040b18786b8654921a75d", "Hoang mạc nóng", "Hot desert biome", "artfromheath"),
    netlogo("Biology/Daisyworld", "Thế giới hoa cúc – sinh vật và khí hậu", "Daisyworld", "Sinh quyển và khí hậu ảnh hưởng lẫn nhau."),
  ],
  "n8-46": [
    netlogo("Earth Science/Fire", "Cháy rừng và mật độ cây", "Fire", "Thảo luận biện pháp phòng cháy rừng."),
    netlogo("Biology/Wolf Sheep Predation", "Khi mất vật săn mồi – cân bằng tự nhiên bị phá vỡ", "Wolf Sheep Predation", "Cho số sói bằng 0 rồi quan sát cừu và cỏ."),
  ],
  "n8-47": [
    phet("molecules-and-light", "Vì sao CO₂ là khí nhà kính", "Molecules and Light", ""),
    netlogo("Earth Science/Climate Change", "Mô hình biến đổi khí hậu", "Climate Change", "Thêm CO₂ và xem nhiệt độ Trái Đất."),
    s3d("c438e81e796d41d9a6ae4cc147ef8d4f", "Rùa biển quản đồng (loài bị đe doạ)", "Loggerhead sea turtle", "DigitalLife3D (quét 3D động vật thật)"),
    s3d("e69458ef8176402d919df421e444da86", "Đồi mồi – loài cực kì nguy cấp, có ở biển Việt Nam", "Hawksbill sea turtle", "DigitalLife3D (quét 3D động vật thật)"),
    s3d("2edecaaa1c7f4b27aed5647e351f1fa7", "Xương tê tê – loài bị săn bắt trái phép", "Pangolin skeleton", "holliday"),
    s3d("2aeeb8958bc64240962b093705abffdf", "Voi châu Á – loài nguy cấp", "Asian elephant", "jeremielouvetz"),
    s3d("ca23feee0020421e873bcd34295f1903", "Linh dương saiga – loài cực kì nguy cấp", "Saiga antelope", "TShahan"),
  ],
};
for (const l of KHO_KHTN8) l.resources.push(...(KHO_SIMS[l.curLessonId] ?? []));

/** Mã tài liệu cố định của học liệu thứ i trong bài (chạy lại không tạo trùng) */
export const khoResourceId = (curLessonId: string, i: number) => `kho-${curLessonId}-${String(i + 1).padStart(2, "0")}`;
export const khoCommonId = (i: number) => `kho-n8-chung-${String(i + 1).padStart(2, "0")}`;

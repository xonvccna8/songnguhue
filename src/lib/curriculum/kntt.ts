// Mục lục SGK Khoa học tự nhiên 8 bộ "Kết nối tri thức với cuộc sống" — CHỈ mạch "Vật sống" (phần Sinh học, Bài 30–47).
// Trang chỉ phục vụ lớp 8 (đã gỡ lớp 6, 7, 9 ngày 24/10/2026 để kho học liệu gọn, không rối).
// Số chương, số bài giữ đúng như SGK (đối chiếu mục lục SGK trên VietJack / Lời giải hay, 10/2026).
// YCCĐ (yêu cầu cần đạt) bám theo Chương trình GDPT 2018 môn KHTN (Thông tư 32/2018/TT-BGDĐT), viết gọn cho từng bài.
// LƯU Ý: câu chữ YCCĐ và bản dịch tiếng Anh chưa đối chiếu từng chữ với văn bản gốc — tổ chuyên môn cần rà lại.
import type { Strand } from "@/lib/curriculum/types";

type RawOutcome = [vi: string, en: string];
type RawLesson = [no: number, vi: string, en: string, outcomes?: RawOutcome[]];
type RawChapter = [no: number, strand: Strand, vi: string, en: string, lessons: RawLesson[]];

export const KNTT: Record<number, RawChapter[]> = {
  // ===================== LỚP 8 =====================
  8: [
    [7, "cn", "Sinh học cơ thể người", "Human biology", [
      [30, "Khái quát về cơ thể người", "Overview of the human body", [
        ["Nêu được tên và vai trò chính của các cơ quan và hệ cơ quan trong cơ thể người.", "Name the organs and organ systems of the human body and state their main roles."],
        ["Nêu được sự phối hợp giữa các cơ quan và hệ cơ quan.", "Explain how organs and organ systems work together."],
      ]],
      [31, "Hệ vận động ở người", "The human musculoskeletal system", [
        ["Nêu được chức năng của hệ vận động; mô tả được cấu tạo sơ lược các cơ quan của hệ vận động.", "State the functions of the musculoskeletal system and describe its organs."],
        ["Giải thích được sự co cơ và khả năng chịu tải của xương.", "Explain muscle contraction and how bones carry loads."],
        ["Nêu được một số bệnh, tật về hệ vận động và cách phòng chống.", "Name some musculoskeletal disorders and how to prevent them."],
      ]],
      [32, "Dinh dưỡng và tiêu hoá ở người", "Human nutrition and digestion", [
        ["Nêu được khái niệm dinh dưỡng, chất dinh dưỡng; chức năng và các cơ quan của hệ tiêu hoá.", "Define nutrition and nutrients; state the functions and organs of the digestive system."],
        ["Nêu được một số bệnh về đường tiêu hoá, cách phòng chống và khái niệm an toàn thực phẩm.", "Name some digestive diseases, their prevention, and what food safety means."],
        ["Xây dựng được chế độ dinh dưỡng hợp lí cho bản thân và gia đình.", "Plan a balanced diet for yourself and your family."],
      ]],
      [33, "Máu và hệ tuần hoàn của cơ thể người", "Blood and the human circulatory system", [
        ["Nêu được chức năng của máu, hệ tuần hoàn và của từng thành phần của máu.", "State the functions of blood, the circulatory system and each blood component."],
        ["Nêu được khái niệm nhóm máu, nguyên tắc truyền máu, miễn dịch, kháng nguyên, kháng thể, vaccine.", "Explain blood groups, transfusion rules, immunity, antigens, antibodies and vaccines."],
        ["Nêu được một số bệnh về máu, tim mạch và cách phòng chống.", "Name some blood and heart diseases and how to prevent them."],
      ]],
      [34, "Hệ hô hấp ở người", "The human respiratory system", [
        ["Nêu được chức năng của hệ hô hấp; kể tên và mô tả sơ lược các cơ quan của hệ hô hấp.", "State the functions of the respiratory system and describe its organs."],
        ["Nêu được một số bệnh về phổi, đường hô hấp, cách phòng tránh và vai trò của chống ô nhiễm không khí.", "Name some lung and airway diseases, their prevention, and why fighting air pollution matters."],
      ]],
      [35, "Hệ bài tiết ở người", "The human excretory system", [
        ["Nêu được chức năng của hệ bài tiết; kể tên các bộ phận của hệ bài tiết nước tiểu.", "State the functions of the excretory system and name the parts of the urinary system."],
        ["Nêu được một số bệnh về hệ bài tiết và cách phòng chống.", "Name some excretory diseases and how to prevent them."],
      ]],
      [36, "Điều hoà môi trường trong của cơ thể người", "Regulating the body's internal environment", [
        ["Nêu được khái niệm môi trường trong, cân bằng môi trường trong và vai trò của việc duy trì nó.", "Define the internal environment and homeostasis, and why it must be kept stable."],
        ["Nêu được một số chỉ số sinh lí (glucose, uric acid trong máu, huyết áp) và ý nghĩa.", "Name some physiological indicators (blood glucose, uric acid, blood pressure) and what they mean."],
      ]],
      [37, "Hệ thần kinh và các giác quan ở người", "The human nervous system and sense organs", [
        ["Nêu được chức năng của hệ thần kinh, các giác quan và kể tên hai bộ phận của hệ thần kinh.", "State the functions of the nervous system and sense organs; name its two main parts."],
        ["Trình bày được cấu tạo, chức năng của mắt, tai; một số bệnh về mắt, tai và cách phòng tránh.", "Describe the structure and function of the eye and ear; name some eye and ear diseases and their prevention."],
        ["Nêu được tác hại của các chất gây nghiện đối với hệ thần kinh.", "Explain how addictive substances harm the nervous system."],
      ]],
      [38, "Hệ nội tiết ở người", "The human endocrine system", [
        ["Kể được tên và nêu được chức năng của các tuyến nội tiết.", "Name the endocrine glands and state their functions."],
        ["Nêu được một số bệnh về hệ nội tiết (tiểu đường, bướu cổ) và cách phòng chống.", "Name some endocrine diseases (diabetes, goitre) and how to prevent them."],
      ]],
      [39, "Da và điều hoà thân nhiệt ở người", "Skin and body temperature regulation", [
        ["Nêu được cấu tạo sơ lược và chức năng của da.", "Describe the basic structure and functions of the skin."],
        ["Nêu được vai trò và cơ chế duy trì thân nhiệt; biện pháp chống cảm nóng, cảm lạnh và cách sơ cứu.", "Explain body temperature and how it is kept stable; prevent and give first aid for heatstroke and chills."],
      ]],
      [40, "Sinh sản ở người", "Human reproduction", [
        ["Nêu được chức năng của hệ sinh dục; kể tên các cơ quan sinh dục nam, nữ.", "State the functions of the reproductive system and name male and female reproductive organs."],
        ["Nêu được hiện tượng kinh nguyệt, cách phòng tránh thai và ý nghĩa bảo vệ sức khoẻ sinh sản vị thành niên.", "Explain menstruation, contraception and adolescent reproductive health."],
        ["Nêu được một số bệnh lây truyền qua đường sinh dục và cách phòng tránh.", "Name some sexually transmitted infections and how to prevent them."],
      ]],
    ]],
    [8, "mt", "Sinh vật và môi trường", "Living things and the environment", [
      [41, "Môi trường và các nhân tố sinh thái", "The environment and ecological factors", [
        ["Nêu được khái niệm môi trường sống; phân biệt được bốn môi trường sống chủ yếu.", "Define a habitat and tell apart the four main types of habitat."],
        ["Nêu được khái niệm nhân tố sinh thái (vô sinh, hữu sinh) và giới hạn sinh thái.", "Define ecological factors (abiotic and biotic) and the limits of tolerance."],
      ]],
      [42, "Quần thể sinh vật", "Populations", [
        ["Phát biểu được khái niệm quần thể và các đặc trưng cơ bản: số lượng, mật độ, tỉ lệ giới tính, nhóm tuổi, phân bố.", "Define a population and its key features: size, density, sex ratio, age groups and distribution."],
        ["Đề xuất được một số biện pháp bảo vệ quần thể.", "Suggest ways to protect a population."],
      ]],
      [43, "Quần xã sinh vật", "Communities", [
        ["Phát biểu được khái niệm quần xã và các đặc trưng cơ bản: độ đa dạng, thành phần loài.", "Define a community and its key features: diversity and species composition."],
        ["Đề xuất được một số biện pháp bảo vệ đa dạng sinh học trong quần xã.", "Suggest ways to protect biodiversity in a community."],
      ]],
      [44, "Hệ sinh thái", "Ecosystems", [
        ["Phát biểu được khái niệm hệ sinh thái; nêu được các thành phần và ví dụ các kiểu hệ sinh thái.", "Define an ecosystem, name its components and give examples of ecosystem types."],
        ["Nêu được khái niệm chuỗi, lưới thức ăn; sinh vật sản xuất, tiêu thụ, phân giải; tháp sinh thái.", "Explain food chains, food webs, producers, consumers, decomposers and ecological pyramids."],
      ]],
      [45, "Sinh quyển", "The biosphere", [
        ["Nêu được khái niệm sinh quyển.", "Define the biosphere."],
        ["Nêu được đặc điểm của các khu sinh học chủ yếu trên cạn và dưới nước.", "Describe the main land and aquatic biomes."],
      ]],
      [46, "Cân bằng tự nhiên", "The balance of nature", [
        ["Nêu được khái niệm cân bằng tự nhiên và các nguyên nhân làm mất cân bằng tự nhiên.", "Define the balance of nature and describe what disturbs it."],
        ["Trình bày được một số biện pháp bảo vệ, duy trì cân bằng tự nhiên.", "Describe ways to protect and maintain the balance of nature."],
      ]],
      [47, "Bảo vệ môi trường", "Protecting the environment", [
        ["Trình bày được sự cần thiết phải bảo vệ động vật hoang dã.", "Explain why wildlife must be protected."],
        ["Nêu được nguyên nhân gây ô nhiễm môi trường và biện pháp hạn chế; điều tra được ô nhiễm ở địa phương.", "Name causes of pollution and ways to reduce it; survey local pollution."],
        ["Nêu được khái niệm biến đổi khí hậu và các biện pháp thích ứng.", "Explain climate change and ways to adapt to it."],
      ]],
    ]],
  ],
};

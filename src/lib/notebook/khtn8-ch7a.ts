// Vở ghi KHTN 8 — Chương 7 "Sinh học cơ thể người" (Bài 30–35). Bám SGK Kết nối tri thức với cuộc sống.
// GV có thể đối chiếu, chỉnh câu chữ cho phù hợp lớp mình.
import type { NoteLesson } from "@/lib/notebook/types";

export const NOTES_CH7A: NoteLesson[] = [
  // ============================ BÀI 30 ============================
  {
    id: "n8-30",
    theory: [
      {
        h: "Các phần của cơ thể người",
        en: "Parts of the human body",
        points: [
          "Cơ thể người gồm 3 phần: **đầu**, **thân** và **tay chân** (chi).",
          "Thân có **khoang ngực** và **khoang bụng**, ngăn cách nhau bởi **cơ hoành** (diaphragm).",
          "Khoang ngực chứa tim, phổi. Khoang bụng chứa dạ dày, ruột, gan, tuỵ, thận, bóng đái và cơ quan sinh sản.",
        ],
      },
      {
        h: "Các cấp tổ chức của cơ thể",
        en: "Levels of organisation",
        points: [
          "Tế bào → **mô** (tissue) → **cơ quan** (organ) → **hệ cơ quan** (organ system) → **cơ thể** (organism).",
          "Tế bào là đơn vị cấu tạo và chức năng của cơ thể.",
        ],
      },
      {
        h: "Các hệ cơ quan và chức năng chính",
        en: "Organ systems and their functions",
        points: ["Mỗi hệ cơ quan gồm nhiều cơ quan cùng thực hiện một chức năng chung."],
        table: {
          head: ["Hệ cơ quan", "Các cơ quan chính", "Chức năng chính"],
          rows: [
            ["Vận động", "Xương, cơ, khớp", "Nâng đỡ, bảo vệ, giúp cơ thể vận động"],
            ["Tiêu hoá", "Ống tiêu hoá, tuyến tiêu hoá", "Biến đổi thức ăn thành chất dinh dưỡng, hấp thụ"],
            ["Tuần hoàn", "Tim, mạch máu", "Vận chuyển O₂, chất dinh dưỡng, chất thải"],
            ["Hô hấp", "Đường dẫn khí, phổi", "Lấy O₂, thải CO₂"],
            ["Bài tiết", "Thận, ống dẫn nước tiểu, bóng đái, ống đái", "Lọc máu, thải chất thải (nước tiểu)"],
            ["Thần kinh và giác quan", "Não, tuỷ sống, dây thần kinh, mắt, tai…", "Điều khiển, điều hoà, phối hợp hoạt động; tiếp nhận kích thích"],
            ["Nội tiết", "Các tuyến nội tiết", "Tiết hormone điều hoà hoạt động cơ thể"],
            ["Sinh dục", "Cơ quan sinh dục nam, nữ", "Sinh sản, duy trì nòi giống"],
          ],
        },
      },
      {
        h: "Sự phối hợp giữa các hệ cơ quan",
        en: "How organ systems work together",
        points: [
          "Các hệ cơ quan hoạt động **phối hợp** (coordination) nhịp nhàng dưới sự điều khiển của **hệ thần kinh** và **hệ nội tiết**.",
          "Ví dụ khi chạy: hệ vận động hoạt động mạnh → hệ hô hấp thở nhanh, sâu để lấy nhiều O₂; hệ tuần hoàn tim đập nhanh để vận chuyển O₂ tới cơ; da tiết mồ hôi để toả nhiệt.",
        ],
      },
    ],
    remember: [
      "Cơ thể người gồm đầu, thân, tay chân; khoang ngực và khoang bụng ngăn cách bởi cơ hoành.",
      "Tế bào → mô → cơ quan → hệ cơ quan → cơ thể.",
      "Các hệ cơ quan phối hợp với nhau dưới sự điều khiển của hệ thần kinh và hệ nội tiết.",
    ],
    sentences: [
      { en: "The human body has three parts: the head, the trunk and the limbs.", vi: "Cơ thể người có ba phần: đầu, thân và tay chân." },
      { en: "An organ system is a group of organs that work together.", vi: "Hệ cơ quan là một nhóm cơ quan cùng hoạt động." },
      { en: "The diaphragm separates the chest from the abdomen.", vi: "Cơ hoành ngăn cách khoang ngực với khoang bụng." },
    ],
    mcq: [
      { q: "Khoang ngực ngăn cách với khoang bụng nhờ", options: ["cơ liên sườn", "cơ hoành", "xương sườn", "cơ bụng"], answer: 1 },
      { q: "Cơ quan nào nằm trong khoang ngực?", options: ["Dạ dày", "Gan", "Phổi", "Thận"], answer: 2 },
      { q: "Hệ cơ quan có chức năng lấy O₂ và thải CO₂ là", options: ["hệ tuần hoàn", "hệ hô hấp", "hệ tiêu hoá", "hệ bài tiết"], answer: 1 },
      { q: "Hệ cơ quan điều khiển, điều hoà và phối hợp hoạt động của các hệ khác là", options: ["hệ thần kinh", "hệ vận động", "hệ sinh dục", "hệ bài tiết"], answer: 0 },
    ],
    tf: [
      { q: "Cơ quan là đơn vị cấu tạo và chức năng nhỏ nhất của cơ thể.", answer: false },
      { q: "Tim và các mạch máu thuộc hệ tuần hoàn.", answer: true },
      { q: "Khi chạy, nhịp tim và nhịp thở đều tăng.", answer: true },
      { q: "Các hệ cơ quan trong cơ thể hoạt động riêng rẽ, không liên quan với nhau.", answer: false },
    ],
    fill: [
      { q: "A group of similar cells forms a ___.", vi: "Một nhóm tế bào giống nhau tạo thành một mô.", answer: "tissue" },
      { q: "The heart is an ___ of the circulatory system.", vi: "Tim là một cơ quan của hệ tuần hoàn.", answer: "organ" },
      { q: "Organ systems work together. This is called ___.", vi: "Các hệ cơ quan cùng hoạt động — gọi là sự phối hợp.", answer: "coordination" },
    ],
    essay: [
      {
        q: "Kể tên các hệ cơ quan trong cơ thể người và chức năng chính của mỗi hệ.",
        answer: "Vận động (nâng đỡ, vận động); tiêu hoá (biến đổi, hấp thụ thức ăn); tuần hoàn (vận chuyển chất); hô hấp (trao đổi khí); bài tiết (thải chất thải); thần kinh – giác quan (điều khiển, tiếp nhận kích thích); nội tiết (tiết hormone điều hoà); sinh dục (sinh sản).",
      },
      {
        q: "Lấy một ví dụ cho thấy các hệ cơ quan phối hợp với nhau khi em chơi thể thao.",
        answer: "Khi đá bóng: cơ và xương hoạt động mạnh (vận động) → cần nhiều O₂ và năng lượng → thở nhanh, sâu (hô hấp), tim đập nhanh đưa máu giàu O₂ tới cơ (tuần hoàn), da tiết mồ hôi toả nhiệt (bài tiết); hệ thần kinh điều khiển toàn bộ.",
      },
    ],
  },

  // ============================ BÀI 31 ============================
  {
    id: "n8-31",
    theory: [
      {
        h: "Cấu tạo và chức năng của hệ vận động",
        en: "Structure and functions of the musculoskeletal system",
        points: [
          "Hệ vận động gồm **bộ xương** (skeleton) và **hệ cơ** (muscles), nối với nhau ở **khớp** (joint).",
          "Bộ xương gồm 3 phần: xương đầu, xương thân (cột sống, xương sườn, xương ức), xương chi (tay, chân).",
          "Chức năng: tạo khung nâng đỡ, giữ hình dáng cơ thể; bảo vệ các cơ quan bên trong (hộp sọ bảo vệ não, lồng ngực bảo vệ tim, phổi); giúp cơ thể **vận động**.",
          "Các loại khớp: **khớp động** (cử động dễ, vd khớp gối), **khớp bán động** (cử động hạn chế, vd khớp giữa các đốt sống), **khớp bất động** (không cử động, vd khớp hộp sọ).",
        ],
      },
      {
        h: "Xương chịu tải và sự co cơ",
        en: "Bones carry loads; muscles contract",
        points: [
          "Xương có **chất hữu cơ** (giúp xương mềm dẻo, đàn hồi) và **chất vô cơ** – chủ yếu muối calcium (giúp xương cứng chắc) → xương vừa **cứng** vừa **đàn hồi**, chịu được tải trọng lớn.",
          "Xương dài có đầu xương (mô xương xốp) và thân xương hình ống (mô xương cứng, khoang xương chứa tuỷ) → vững chắc mà nhẹ.",
          "Bắp cơ gồm nhiều bó cơ, mỗi bó gồm nhiều tế bào cơ (sợi cơ). Khi có kích thích, **cơ co** (muscle contraction) ngắn lại, kéo xương → cơ thể cử động.",
        ],
      },
      {
        h: "Một số bệnh, tật về hệ vận động",
        en: "Disorders and prevention",
        points: [
          "Bệnh, tật thường gặp: **loãng xương**, **cong vẹo cột sống**, **gãy xương**, thoái hoá khớp, viêm khớp.",
          "Phòng tránh: ăn đủ chất (calcium, protein, vitamin D), tắm nắng sớm; tập thể dục đều đặn; ngồi học đúng **tư thế** (posture); mang vác vừa sức, đeo cặp hai quai.",
          "Sơ cứu gãy xương cẳng tay: đặt nẹp, lót gạc, băng cố định chỗ gãy, rồi đưa đến cơ sở y tế.",
        ],
      },
    ],
    remember: [
      "Hệ vận động gồm xương và cơ: nâng đỡ, bảo vệ, vận động.",
      "Xương vừa cứng (chất vô cơ) vừa đàn hồi (chất hữu cơ) nên chịu tải tốt.",
      "Cơ co kéo xương làm cơ thể cử động. Ngồi đúng tư thế, ăn đủ calcium để xương khoẻ.",
    ],
    sentences: [
      { en: "The skeleton supports and protects the body.", vi: "Bộ xương nâng đỡ và bảo vệ cơ thể." },
      { en: "When a muscle contracts, it pulls on a bone.", vi: "Khi cơ co, nó kéo xương." },
      { en: "Calcium makes bones hard and strong.", vi: "Calcium làm xương cứng và chắc." },
    ],
    mcq: [
      { q: "Hộp sọ có chức năng bảo vệ", options: ["tim", "não", "phổi", "dạ dày"], answer: 1 },
      { q: "Khớp giữa các xương hộp sọ là", options: ["khớp động", "khớp bán động", "khớp bất động", "khớp gối"], answer: 2 },
      { q: "Thành phần giúp xương cứng chắc là", options: ["chất hữu cơ", "muối calcium", "tuỷ xương", "sụn"], answer: 1 },
      { q: "Thói quen nào giúp phòng cong vẹo cột sống?", options: ["Đeo cặp một bên vai", "Nằm đọc sách", "Ngồi học đúng tư thế", "Mang vác quá nặng"], answer: 2 },
    ],
    tf: [
      { q: "Hệ vận động gồm bộ xương và hệ cơ.", answer: true },
      { q: "Khi cơ co, bắp cơ dài ra.", answer: false },
      { q: "Người già dễ bị loãng xương hơn trẻ em.", answer: true },
      { q: "Khớp gối là khớp bất động.", answer: false },
    ],
    fill: [
      { q: "Bones meet at a ___.", vi: "Các xương gặp nhau ở khớp.", answer: "joint" },
      { q: "A ___ pulls on a bone to move the body.", vi: "Cơ kéo xương để cơ thể cử động.", answer: "muscle" },
      { q: "Sit with a good ___ when you study.", vi: "Hãy ngồi đúng tư thế khi học.", answer: "posture" },
    ],
    essay: [
      { q: "Giải thích vì sao xương vừa cứng vừa đàn hồi.", answer: "Xương có chất vô cơ (chủ yếu muối calcium) làm xương cứng chắc và chất hữu cơ làm xương mềm dẻo, đàn hồi. Nhờ kết hợp hai thành phần, xương chịu được tải trọng lớn mà không dễ gãy." },
      { q: "Nêu 3 việc em làm hằng ngày để có hệ vận động khoẻ mạnh.", answer: "Gợi ý: ngồi học đúng tư thế, đeo cặp hai quai; tập thể dục, chơi thể thao vừa sức; ăn đủ chất (sữa, tôm, cá… giàu calcium), tắm nắng sớm để có vitamin D." },
    ],
  },

  // ============================ BÀI 32 ============================
  {
    id: "n8-32",
    theory: [
      {
        h: "Dinh dưỡng và chất dinh dưỡng",
        en: "Nutrition and nutrients",
        points: [
          "**Dinh dưỡng** (nutrition) là quá trình thu nhận, biến đổi và sử dụng chất dinh dưỡng để duy trì sự sống.",
          "**Chất dinh dưỡng** (nutrients): carbohydrate (chất bột đường), lipid (chất béo), protein (chất đạm), vitamin, chất khoáng; ngoài ra cơ thể còn cần nước và chất xơ.",
        ],
      },
      {
        h: "Hệ tiêu hoá ở người",
        en: "The human digestive system",
        points: [
          "Gồm **ống tiêu hoá** (miệng → hầu → thực quản → **dạ dày** → **ruột non** → **ruột già** → hậu môn) và **tuyến tiêu hoá** (tuyến nước bọt, tuyến vị, gan, tuỵ, tuyến ruột).",
          "Miệng: răng nghiền nhỏ, lưỡi đảo trộn; enzyme trong nước bọt biến đổi một phần tinh bột.",
          "Dạ dày: co bóp nhào trộn; enzyme pepsin biến đổi một phần protein.",
          "Ruột non: nơi **tiêu hoá** (digestion) hoá học chủ yếu nhờ dịch tuỵ, dịch mật, dịch ruột; và là nơi **hấp thụ** chất dinh dưỡng vào máu.",
          "Ruột già: hấp thụ lại nước, tạo phân và thải ra ngoài.",
        ],
      },
      {
        h: "Bệnh về tiêu hoá và an toàn thực phẩm",
        en: "Digestive diseases and food safety",
        points: [
          "Bệnh thường gặp: sâu răng, viêm loét dạ dày, tiêu chảy, táo bón, ngộ độc thực phẩm.",
          "Phòng tránh: vệ sinh răng miệng; ăn chín, uống sôi; ăn đúng giờ, không ăn quá no; rửa tay trước khi ăn.",
          "**An toàn thực phẩm** (food safety): thực phẩm không gây hại cho sức khoẻ người dùng. Nguyên nhân mất an toàn: nhiễm vi sinh vật, hoá chất, chất bảo quản quá mức, thực phẩm ôi thiu, hết hạn.",
        ],
      },
      {
        h: "Xây dựng chế độ dinh dưỡng hợp lí",
        en: "A balanced diet",
        points: [
          "Nguyên tắc: cung cấp **đủ năng lượng**, **đủ chất** và **cân đối** các nhóm chất; phù hợp lứa tuổi, giới tính, hoạt động.",
          "Dùng **tháp dinh dưỡng** để chọn lượng thức ăn: ăn nhiều ngũ cốc, rau, quả; ăn vừa phải thịt, cá, trứng, sữa; ăn ít dầu mỡ, đường, muối.",
        ],
      },
    ],
    remember: [
      "Hệ tiêu hoá gồm ống tiêu hoá và tuyến tiêu hoá.",
      "Ruột non là nơi tiêu hoá hoá học chủ yếu và hấp thụ chất dinh dưỡng.",
      "Ăn đủ, cân đối, an toàn; ăn chín uống sôi để phòng bệnh tiêu hoá.",
    ],
    sentences: [
      { en: "Most digestion and absorption happen in the small intestine.", vi: "Phần lớn sự tiêu hoá và hấp thụ diễn ra ở ruột non." },
      { en: "A balanced diet gives us enough energy and nutrients.", vi: "Chế độ ăn cân bằng cho ta đủ năng lượng và chất dinh dưỡng." },
      { en: "Wash your hands before you eat.", vi: "Hãy rửa tay trước khi ăn." },
    ],
    mcq: [
      { q: "Cơ quan nào KHÔNG thuộc ống tiêu hoá?", options: ["Thực quản", "Dạ dày", "Gan", "Ruột non"], answer: 2 },
      { q: "Chất dinh dưỡng được hấp thụ chủ yếu ở", options: ["dạ dày", "ruột non", "ruột già", "thực quản"], answer: 1 },
      { q: "Ruột già có chức năng chính là", options: ["hấp thụ lại nước, tạo phân", "tiết enzyme pepsin", "nghiền nhỏ thức ăn", "tiết dịch mật"], answer: 0 },
      { q: "Việc làm nào giúp phòng ngộ độc thực phẩm?", options: ["Ăn thức ăn ôi thiu", "Ăn chín, uống sôi", "Dùng thực phẩm hết hạn", "Để thức ăn sống lẫn thức ăn chín"], answer: 1 },
    ],
    tf: [
      { q: "Ở dạ dày, protein được biến đổi một phần nhờ enzyme pepsin.", answer: true },
      { q: "Gan và tuỵ là các tuyến tiêu hoá.", answer: true },
      { q: "Ăn càng nhiều đường, muối thì cơ thể càng khoẻ.", answer: false },
      { q: "Chế độ ăn của mọi người đều giống nhau, không phụ thuộc lứa tuổi.", answer: false },
    ],
    fill: [
      { q: "The ___ mixes food with gastric juice.", vi: "Dạ dày nhào trộn thức ăn với dịch vị.", answer: "stomach" },
      { q: "Nutrients pass into the blood in the small ___.", vi: "Chất dinh dưỡng đi vào máu ở ruột non.", answer: "intestine" },
      { q: "Proteins, lipids and vitamins are ___.", vi: "Protein, lipid và vitamin là các chất dinh dưỡng.", answer: "nutrients" },
    ],
    essay: [
      { q: "Trình bày đường đi của thức ăn trong ống tiêu hoá và vai trò của ruột non.", answer: "Miệng → hầu → thực quản → dạ dày → ruột non → ruột già → hậu môn. Ruột non có đủ enzyme (dịch tuỵ, dịch ruột, dịch mật) để biến đổi hoàn toàn thức ăn thành chất đơn giản và hấp thụ chất dinh dưỡng vào máu." },
      { q: "Lập thực đơn một bữa trưa hợp lí cho học sinh lớp 8 và giải thích.", answer: "Gợi ý: cơm (carbohydrate), cá kho hoặc thịt (protein, lipid), canh rau (vitamin, chất khoáng, chất xơ), quả chuối (vitamin). Đủ các nhóm chất, cân đối, ít dầu mỡ, ít muối." },
    ],
  },

  // ============================ BÀI 33 ============================
  {
    id: "n8-33",
    theory: [
      {
        h: "Máu và chức năng của máu",
        en: "Blood and its functions",
        points: [
          "**Máu** (blood) gồm **huyết tương** (plasma, khoảng 55%) và **tế bào máu** (khoảng 45%).",
          "**Hồng cầu** (red blood cells): vận chuyển O₂ và CO₂. **Bạch cầu** (white blood cells): bảo vệ cơ thể. **Tiểu cầu** (platelets): tham gia đông máu.",
          "Huyết tương: vận chuyển chất dinh dưỡng, hormone, kháng thể, chất thải.",
        ],
      },
      {
        h: "Miễn dịch, kháng nguyên, kháng thể, vaccine",
        en: "Immunity, antigens, antibodies, vaccines",
        points: [
          "**Miễn dịch** (immunity): khả năng cơ thể không mắc một bệnh nào đó dù sống trong môi trường có tác nhân gây bệnh.",
          "**Kháng nguyên** (antigen): chất lạ (vd trên vi khuẩn, virus) kích thích cơ thể tạo ra kháng thể.",
          "**Kháng thể** (antibody): protein do bạch cầu tạo ra, gắn với kháng nguyên để vô hiệu hoá chúng.",
          "**Vaccine**: chế phẩm từ mầm bệnh đã chết, đã làm yếu hoặc một phần của mầm bệnh; tiêm vào cơ thể giúp tạo **miễn dịch chủ động**.",
        ],
      },
      {
        h: "Nhóm máu và nguyên tắc truyền máu",
        en: "Blood groups and transfusion",
        points: [
          "Hệ nhóm máu ABO có 4 nhóm: A, B, AB, O.",
          "Nguyên tắc truyền máu: xét nghiệm trước; chọn nhóm máu phù hợp sao cho kháng nguyên của người cho không bị kháng thể của người nhận gây kết dính; không truyền máu nhiễm mầm bệnh.",
        ],
        table: {
          head: ["Nhóm máu", "Kháng nguyên trên hồng cầu", "Kháng thể trong huyết tương"],
          rows: [
            ["A", "A", "β (anti-B)"],
            ["B", "B", "α (anti-A)"],
            ["AB", "A và B", "Không có"],
            ["O", "Không có", "α và β"],
          ],
        },
      },
      {
        h: "Hệ tuần hoàn",
        en: "The circulatory system",
        points: [
          "Gồm **tim** (heart) và **hệ mạch** (blood vessels): động mạch, tĩnh mạch, mao mạch.",
          "Tim có 4 ngăn: 2 tâm nhĩ, 2 tâm thất; có van giúp máu chảy một chiều. Tim co bóp đẩy máu đi khắp cơ thể.",
          "**Vòng tuần hoàn nhỏ**: tâm thất phải → động mạch phổi → phổi (nhận O₂, thải CO₂) → tĩnh mạch phổi → tâm nhĩ trái.",
          "**Vòng tuần hoàn lớn**: tâm thất trái → động mạch chủ → các cơ quan → tĩnh mạch chủ → tâm nhĩ phải.",
        ],
      },
      {
        h: "Bệnh về máu, tim mạch và cách phòng",
        en: "Blood and heart diseases",
        points: [
          "Bệnh thường gặp: thiếu máu, máu khó đông, huyết áp cao, xơ vữa động mạch, nhồi máu cơ tim.",
          "Phòng: ăn uống hợp lí, ít mỡ, ít muối; tập thể dục đều; không hút thuốc lá, không uống rượu bia; khám sức khoẻ định kì.",
          "Khi bị chảy máu: dùng băng, gạc ép chặt vết thương; chảy máu động mạch cần buộc garô và đưa ngay đến cơ sở y tế.",
        ],
      },
    ],
    remember: [
      "Máu gồm huyết tương và tế bào máu (hồng cầu, bạch cầu, tiểu cầu).",
      "Kháng thể chống lại kháng nguyên; vaccine giúp cơ thể có miễn dịch chủ động.",
      "Tim 4 ngăn; máu đi theo vòng tuần hoàn lớn và vòng tuần hoàn nhỏ.",
    ],
    sentences: [
      { en: "Red blood cells carry oxygen around the body.", vi: "Hồng cầu vận chuyển oxygen đi khắp cơ thể." },
      { en: "Antibodies fight against antigens.", vi: "Kháng thể chống lại kháng nguyên." },
      { en: "The heart pumps blood through the blood vessels.", vi: "Tim bơm máu đi qua các mạch máu." },
    ],
    mcq: [
      { q: "Tế bào máu vận chuyển O₂ là", options: ["bạch cầu", "tiểu cầu", "hồng cầu", "tế bào lympho"], answer: 2 },
      { q: "Người có nhóm máu AB có", options: ["kháng nguyên A và B", "kháng thể α và β", "không có kháng nguyên", "chỉ kháng nguyên A"], answer: 0 },
      { q: "Máu từ tâm thất trái được đẩy vào", options: ["động mạch phổi", "động mạch chủ", "tĩnh mạch chủ", "tĩnh mạch phổi"], answer: 1 },
      { q: "Tiêm vaccine giúp cơ thể", options: ["có miễn dịch chủ động", "tăng huyết áp", "đông máu nhanh", "giảm hồng cầu"], answer: 0 },
    ],
    tf: [
      { q: "Tiểu cầu tham gia vào quá trình đông máu.", answer: true },
      { q: "Người nhóm máu O không có kháng nguyên A và B trên hồng cầu.", answer: true },
      { q: "Ở vòng tuần hoàn nhỏ, máu đi qua phổi để nhận O₂.", answer: true },
      { q: "Kháng thể là chất lạ xâm nhập vào cơ thể.", answer: false },
    ],
    fill: [
      { q: "The liquid part of blood is called ___.", vi: "Phần lỏng của máu gọi là huyết tương.", answer: "plasma" },
      { q: "White blood cells make ___ to fight germs.", vi: "Bạch cầu tạo kháng thể để chống mầm bệnh.", answer: "antibodies" },
      { q: "A ___ helps the body become immune to a disease.", vi: "Vaccine giúp cơ thể miễn dịch với một bệnh.", answer: "vaccine" },
    ],
    essay: [
      { q: "Trình bày đường đi của máu trong vòng tuần hoàn nhỏ và vòng tuần hoàn lớn.", answer: "Nhỏ: tâm thất phải → động mạch phổi → mao mạch phổi (trao đổi khí, máu thành đỏ tươi) → tĩnh mạch phổi → tâm nhĩ trái. Lớn: tâm thất trái → động mạch chủ → mao mạch các cơ quan (trao đổi chất, máu thành đỏ thẫm) → tĩnh mạch chủ → tâm nhĩ phải." },
      { q: "Vì sao người nhóm máu O có thể truyền cho người nhóm máu A, nhưng người nhóm máu A không truyền được cho người nhóm máu O?", answer: "Hồng cầu nhóm O không có kháng nguyên A, B nên không bị kháng thể của người nhận làm kết dính. Hồng cầu nhóm A có kháng nguyên A, sẽ bị kháng thể α trong huyết tương người nhóm O gây kết dính (ngưng máu) → nguy hiểm." },
    ],
  },

  // ============================ BÀI 34 ============================
  {
    id: "n8-34",
    theory: [
      {
        h: "Cấu tạo và chức năng của hệ hô hấp",
        en: "The respiratory system",
        points: [
          "Hệ hô hấp gồm **đường dẫn khí** (mũi, họng, thanh quản, **khí quản** – trachea, **phế quản** – bronchi) và hai lá **phổi** (lungs).",
          "Đường dẫn khí: dẫn khí ra vào phổi; làm ấm, làm ẩm và làm sạch không khí.",
          "Phổi: nơi **trao đổi khí** giữa cơ thể và môi trường. Phổi có rất nhiều **phế nang** (alveoli) với thành mỏng, bao quanh bởi mao mạch → diện tích trao đổi khí lớn.",
        ],
      },
      {
        h: "Hô hấp và trao đổi khí",
        en: "Breathing and gas exchange",
        points: [
          "Thông khí ở phổi nhờ cử động hô hấp: **hít vào** (cơ liên sườn ngoài và cơ hoành co → lồng ngực mở rộng → không khí vào phổi) và **thở ra** (các cơ dãn → lồng ngực thu nhỏ → không khí ra ngoài).",
          "Trao đổi khí ở phổi: O₂ từ phế nang khuếch tán vào máu; CO₂ từ máu khuếch tán vào phế nang.",
          "Trao đổi khí ở tế bào: O₂ từ máu vào tế bào; CO₂ từ tế bào vào máu.",
        ],
      },
      {
        h: "Bệnh về hô hấp và cách phòng",
        en: "Respiratory diseases and prevention",
        points: [
          "Bệnh thường gặp: viêm đường hô hấp, viêm phổi, lao phổi, hen (suyễn), ung thư phổi.",
          "Tác nhân: vi khuẩn, virus; khói thuốc lá; bụi, khí độc từ **ô nhiễm không khí** (air pollution).",
          "Phòng: đeo khẩu trang nơi bụi, nơi đông người; không hút thuốc lá; trồng cây xanh; giữ vệ sinh nhà ở; tiêm vaccine; tập thở sâu, luyện tập thể thao.",
        ],
      },
    ],
    remember: [
      "Hệ hô hấp gồm đường dẫn khí và phổi; chức năng là lấy O₂, thải CO₂.",
      "Trao đổi khí ở phế nang theo cơ chế khuếch tán.",
      "Không hút thuốc, đeo khẩu trang, trồng cây xanh để bảo vệ hệ hô hấp.",
    ],
    sentences: [
      { en: "We breathe in oxygen and breathe out carbon dioxide.", vi: "Chúng ta hít vào oxygen và thở ra carbon dioxide." },
      { en: "Gas exchange happens in the alveoli.", vi: "Sự trao đổi khí diễn ra ở các phế nang." },
      { en: "Smoking damages the lungs.", vi: "Hút thuốc làm hại phổi." },
    ],
    mcq: [
      { q: "Trao đổi khí giữa cơ thể và môi trường diễn ra ở", options: ["khí quản", "phế quản", "phế nang", "thanh quản"], answer: 2 },
      { q: "Khi hít vào, cơ hoành", options: ["co, lồng ngực mở rộng", "dãn, lồng ngực thu nhỏ", "không thay đổi", "co, lồng ngực thu nhỏ"], answer: 0 },
      { q: "Ở phổi, khí CO₂ đi từ", options: ["phế nang vào máu", "máu vào phế nang", "tế bào vào phế nang", "phế nang vào tế bào"], answer: 1 },
      { q: "Biện pháp nào KHÔNG giúp bảo vệ hệ hô hấp?", options: ["Trồng cây xanh", "Đeo khẩu trang", "Hút thuốc lá", "Tiêm vaccine"], answer: 2 },
    ],
    tf: [
      { q: "Mũi giúp làm ấm, làm ẩm và làm sạch không khí.", answer: true },
      { q: "Phổi có nhiều phế nang nên diện tích trao đổi khí lớn.", answer: true },
      { q: "Khi thở ra, lồng ngực mở rộng.", answer: false },
      { q: "Khói thuốc lá chỉ gây hại cho người hút, không gây hại cho người xung quanh.", answer: false },
    ],
    fill: [
      { q: "Air goes down the ___ to the lungs.", vi: "Không khí đi xuống khí quản để vào phổi.", answer: "trachea" },
      { q: "Each lung has millions of tiny air sacs called ___.", vi: "Mỗi lá phổi có hàng triệu túi khí nhỏ gọi là phế nang.", answer: "alveoli" },
      { q: "Wear a mask to protect yourself from air ___.", vi: "Đeo khẩu trang để tự bảo vệ khỏi ô nhiễm không khí.", answer: "pollution" },
    ],
    essay: [
      { q: "Trình bày quá trình trao đổi khí ở phổi và ở tế bào.", answer: "Ở phổi: nồng độ O₂ trong phế nang cao hơn trong máu nên O₂ khuếch tán vào máu; CO₂ trong máu cao hơn nên khuếch tán vào phế nang. Ở tế bào: O₂ từ máu khuếch tán vào tế bào; CO₂ từ tế bào khuếch tán vào máu." },
      { q: "Vì sao không nên hút thuốc lá và cần tránh hút thuốc lá thụ động?", answer: "Khói thuốc chứa nhiều chất độc (nicotine, CO, hắc ín…) làm tổn thương đường hô hấp, giảm hiệu quả trao đổi khí, gây viêm phế quản, ung thư phổi. Người hít khói thuốc thụ động cũng bị các tác hại này." },
    ],
  },

  // ============================ BÀI 35 ============================
  {
    id: "n8-35",
    theory: [
      {
        h: "Bài tiết và các cơ quan bài tiết",
        en: "Excretion",
        points: [
          "**Bài tiết** là quá trình lọc và thải ra môi trường các chất thải, chất độc, chất dư thừa của cơ thể → giữ ổn định môi trường trong.",
          "Các cơ quan bài tiết: **phổi** thải CO₂; **da** thải mồ hôi; **thận** thải nước tiểu (nhiều chất thải nhất).",
        ],
      },
      {
        h: "Hệ bài tiết nước tiểu",
        en: "The urinary system",
        points: [
          "Gồm 2 quả **thận** (kidneys), 2 **ống dẫn nước tiểu** (ureters), **bóng đái** (bladder) và **ống đái**.",
          "Mỗi quả thận có khoảng 1 triệu **đơn vị chức năng (nephron)** gồm cầu thận, nang cầu thận và ống thận.",
          "Tạo **nước tiểu** (urine): máu được lọc ở cầu thận tạo nước tiểu đầu; ở ống thận, các chất cần thiết được hấp thụ lại, chất thải được bài tiết tiếp → nước tiểu chính thức → bóng đái → thải ra ngoài.",
        ],
      },
      {
        h: "Bệnh về hệ bài tiết và cách phòng",
        en: "Kidney diseases and prevention",
        points: [
          "Bệnh thường gặp: **sỏi thận** (kidney stones), viêm cầu thận, suy thận, viêm đường tiết niệu.",
          "Phòng: uống đủ nước; không nhịn tiểu; ăn uống hợp lí, ít muối, ít đồ chua mặn; giữ vệ sinh cơ thể; không lạm dụng thuốc.",
          "Người suy thận nặng có thể được chạy thận nhân tạo hoặc ghép thận.",
        ],
      },
    ],
    remember: [
      "Phổi, da, thận là các cơ quan bài tiết; thận thải nhiều chất thải nhất.",
      "Hệ bài tiết nước tiểu: thận → ống dẫn nước tiểu → bóng đái → ống đái.",
      "Uống đủ nước, không nhịn tiểu, ăn ít muối để bảo vệ thận.",
    ],
    sentences: [
      { en: "The kidneys filter the blood and make urine.", vi: "Thận lọc máu và tạo ra nước tiểu." },
      { en: "Urine is stored in the bladder.", vi: "Nước tiểu được chứa ở bóng đái." },
      { en: "Drink enough water every day.", vi: "Hãy uống đủ nước mỗi ngày." },
    ],
    mcq: [
      { q: "Cơ quan bài tiết thải CO₂ là", options: ["da", "thận", "phổi", "gan"], answer: 2 },
      { q: "Đơn vị chức năng của thận là", options: ["nephron", "phế nang", "neuron", "tiểu cầu"], answer: 0 },
      { q: "Nước tiểu được chứa tạm thời ở", options: ["thận", "bóng đái", "ống dẫn nước tiểu", "ống thận"], answer: 1 },
      { q: "Thói quen nào dễ gây sỏi thận?", options: ["Uống đủ nước", "Ăn nhiều rau", "Thường xuyên nhịn tiểu", "Tập thể dục"], answer: 2 },
    ],
    tf: [
      { q: "Da cũng là một cơ quan bài tiết.", answer: true },
      { q: "Nước tiểu đầu được tạo ra ở ống thận.", answer: false },
      { q: "Ăn quá mặn có hại cho thận.", answer: true },
      { q: "Mỗi người chỉ có một quả thận.", answer: false },
    ],
    fill: [
      { q: "The ___ filter waste from the blood.", vi: "Thận lọc chất thải khỏi máu.", answer: "kidneys" },
      { q: "Urine flows from the kidneys to the bladder through the ___.", vi: "Nước tiểu chảy từ thận xuống bóng đái qua ống dẫn nước tiểu.", answer: "ureters" },
      { q: "Holding urine for a long time can cause kidney ___.", vi: "Nhịn tiểu lâu có thể gây sỏi thận.", answer: "stones" },
    ],
    essay: [
      { q: "Trình bày quá trình tạo thành nước tiểu ở thận.", answer: "Máu theo động mạch thận vào cầu thận, được lọc tạo nước tiểu đầu trong nang cầu thận. Nước tiểu đầu đi qua ống thận: các chất cần thiết (nước, glucose, muối…) được hấp thụ lại vào máu; các chất thải được bài tiết tiếp vào ống thận → nước tiểu chính thức." },
      { q: "Nêu 4 thói quen tốt giúp bảo vệ hệ bài tiết nước tiểu.", answer: "Uống đủ nước mỗi ngày; không nhịn tiểu lâu; ăn uống hợp lí, hạn chế muối, đồ chua mặn; giữ vệ sinh cơ thể; không tự ý dùng thuốc." },
    ],
  },
];

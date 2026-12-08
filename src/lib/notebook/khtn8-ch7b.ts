// Vở ghi KHTN 8 — Chương 7 "Sinh học cơ thể người" (Bài 36–40). Bám SGK Kết nối tri thức với cuộc sống.
import type { NoteLesson } from "@/lib/notebook/types";

export const NOTES_CH7B: NoteLesson[] = [
  // ============================ BÀI 36 ============================
  {
    id: "n8-36",
    theory: [
      {
        h: "Môi trường trong và cân bằng môi trường trong",
        en: "The internal environment and homeostasis",
        points: [
          "**Môi trường trong** (internal environment) của cơ thể gồm **máu**, **nước mô** và **bạch huyết**; tế bào nhận chất dinh dưỡng, O₂ và thải chất thải qua môi trường trong.",
          "**Cân bằng môi trường trong** (homeostasis) là sự duy trì ổn định các điều kiện lí, hoá của môi trường trong (nhiệt độ, nồng độ glucose, muối, pH, huyết áp…).",
          "Vai trò: giúp tế bào và cơ thể hoạt động bình thường. Khi mất cân bằng → rối loạn hoạt động, gây bệnh, thậm chí tử vong.",
        ],
      },
      {
        h: "Một số chỉ số sinh lí của cơ thể",
        en: "Some physiological indicators",
        points: ["Xét nghiệm máu, đo huyết áp giúp phát hiện sớm sự mất cân bằng môi trường trong."],
        table: {
          head: ["Chỉ số", "Giá trị bình thường (người trưởng thành)", "Khi bất thường"],
          rows: [
            ["**Glucose máu** lúc đói (blood glucose)", "Khoảng 3,9 – 6,4 mmol/L", "Cao kéo dài → nguy cơ bệnh tiểu đường"],
            ["**Uric acid** trong máu", "Nam ≈ 180 – 420 µmol/L; nữ ≈ 150 – 360 µmol/L", "Cao → nguy cơ bệnh gout"],
            ["**Huyết áp** (blood pressure)", "Khoảng 120/80 mmHg (tâm thu/tâm trương)", "Từ 140/90 mmHg trở lên → huyết áp cao"],
            ["Thân nhiệt", "Khoảng 37 °C", "Sốt khi trên 37,5 °C"],
          ],
        },
      },
      {
        h: "Các cơ quan tham gia điều hoà",
        en: "Organs that keep the balance",
        points: [
          "**Thận** điều hoà lượng nước, muối, pH; thải chất thải. **Phổi** thải CO₂. **Gan** (liver) điều hoà lượng glucose trong máu, khử độc.",
          "Hệ thần kinh và hệ nội tiết (vd hormone insulin, glucagon của tuỵ) điều khiển các quá trình điều hoà.",
        ],
      },
    ],
    remember: [
      "Môi trường trong gồm máu, nước mô, bạch huyết.",
      "Cân bằng môi trường trong giúp tế bào hoạt động bình thường.",
      "Glucose máu, uric acid, huyết áp là các chỉ số giúp đánh giá sức khoẻ.",
    ],
    sentences: [
      { en: "Homeostasis keeps the internal environment stable.", vi: "Cân bằng nội môi giữ cho môi trường trong ổn định." },
      { en: "Normal blood pressure is about 120 over 80.", vi: "Huyết áp bình thường khoảng 120 trên 80." },
      { en: "The liver helps control blood glucose.", vi: "Gan giúp điều hoà lượng glucose trong máu." },
    ],
    mcq: [
      { q: "Môi trường trong của cơ thể gồm", options: ["máu, nước mô, bạch huyết", "máu, nước tiểu, mồ hôi", "dịch vị, dịch ruột, mật", "nước bọt, máu, nước mô"], answer: 0 },
      { q: "Chỉ số glucose máu lúc đói cao kéo dài là dấu hiệu nguy cơ bệnh", options: ["gout", "tiểu đường", "cận thị", "loãng xương"], answer: 1 },
      { q: "Chỉ số uric acid trong máu cao làm tăng nguy cơ bệnh", options: ["gout", "bướu cổ", "hen", "thiếu máu"], answer: 0 },
      { q: "Huyết áp bình thường của người trưởng thành khoảng", options: ["80/40 mmHg", "120/80 mmHg", "180/120 mmHg", "200/100 mmHg"], answer: 1 },
    ],
    tf: [
      { q: "Cân bằng môi trường trong giúp tế bào hoạt động bình thường.", answer: true },
      { q: "Thận tham gia điều hoà lượng nước và muối trong cơ thể.", answer: true },
      { q: "Môi trường trong luôn thay đổi mạnh, không cần ổn định.", answer: false },
      { q: "Ăn nhiều nội tạng động vật, uống nhiều bia có thể làm tăng uric acid trong máu.", answer: true },
    ],
    fill: [
      { q: "Keeping the internal environment stable is called ___.", vi: "Giữ môi trường trong ổn định gọi là cân bằng nội môi.", answer: "homeostasis" },
      { q: "The ___ stores glucose and removes poisons.", vi: "Gan dự trữ glucose và khử chất độc.", answer: "liver" },
      { q: "Blood ___ is measured in mmHg.", vi: "Huyết áp được đo bằng mmHg.", answer: "pressure" },
    ],
    essay: [
      { q: "Thế nào là cân bằng môi trường trong? Vì sao cần duy trì cân bằng môi trường trong?", answer: "Là sự duy trì ổn định các điều kiện lí, hoá của môi trường trong. Cần duy trì vì tế bào chỉ hoạt động bình thường trong điều kiện ổn định; mất cân bằng gây rối loạn, bệnh tật (tiểu đường, gout, huyết áp cao…)." },
      { q: "Kết quả xét nghiệm của một người: glucose máu lúc đói 9,0 mmol/L. Em nhận xét gì và nên khuyên người đó điều gì?", answer: "Glucose máu cao hơn mức bình thường (3,9–6,4 mmol/L) → có nguy cơ tiểu đường. Nên đi khám bác sĩ; hạn chế đồ ngọt, tinh bột tinh chế; ăn nhiều rau; tập thể dục đều đặn; kiểm tra đường huyết định kì." },
    ],
  },

  // ============================ BÀI 37 ============================
  {
    id: "n8-37",
    theory: [
      {
        h: "Hệ thần kinh",
        en: "The nervous system",
        points: [
          "Hệ thần kinh gồm **bộ phận trung ương** (não – brain, tuỷ sống – spinal cord) và **bộ phận ngoại biên** (dây thần kinh – nerves, hạch thần kinh).",
          "Đơn vị cấu tạo của hệ thần kinh là **tế bào thần kinh (neuron)**, gồm thân, sợi nhánh và sợi trục.",
          "Chức năng: điều khiển, điều hoà và phối hợp hoạt động của các cơ quan, giúp cơ thể thích nghi với môi trường.",
          "Một số bệnh: Alzheimer, Parkinson, động kinh. Phòng: ngủ đủ, học tập – nghỉ ngơi hợp lí, tránh căng thẳng, không dùng chất kích thích.",
        ],
      },
      {
        h: "Tác hại của chất gây nghiện",
        en: "Harm of addictive substances",
        points: [
          "**Chất gây nghiện** (addictive substances): ma tuý, rượu bia, thuốc lá… làm rối loạn, tổn thương hệ thần kinh, gây nghiện, giảm trí nhớ, hại sức khoẻ và gây hậu quả xấu cho gia đình, xã hội.",
          "Học sinh cần: nói KHÔNG với ma tuý, rượu bia, thuốc lá (kể cả thuốc lá điện tử); tuyên truyền cho bạn bè, người thân.",
        ],
      },
      {
        h: "Mắt – cơ quan thị giác",
        en: "The eye",
        points: [
          "Cầu mắt có 3 lớp màng: màng cứng (phía trước là **giác mạc** trong suốt), màng mạch (có mống mắt, đồng tử), **màng lưới** (retina – chứa tế bào thụ cảm thị giác). Bên trong có thể thuỷ tinh (như thấu kính) và dịch thuỷ tinh.",
          "Ánh sáng → giác mạc → thể thuỷ tinh → ảnh hiện trên màng lưới → dây thần kinh thị giác → não → ta nhìn thấy vật.",
          "Tật, bệnh về mắt: **cận thị** (short-sightedness, đeo kính phân kì), viễn thị (kính hội tụ), loạn thị; đau mắt đỏ, đau mắt hột. Phòng: đọc sách đủ ánh sáng, giữ khoảng cách 30 – 35 cm, không xem màn hình quá lâu, giữ vệ sinh mắt.",
        ],
      },
      {
        h: "Tai – cơ quan thính giác",
        en: "The ear",
        points: [
          "Tai gồm **tai ngoài** (vành tai, ống tai, **màng nhĩ** – eardrum), **tai giữa** (chuỗi xương tai, vòi tai), **tai trong** (ốc tai – thu nhận âm thanh, bộ phận tiền đình – giữ thăng bằng).",
          "Âm thanh → màng nhĩ rung → chuỗi xương tai → ốc tai → dây thần kinh thính giác → não.",
          "Bệnh về tai: viêm tai giữa, ù tai, điếc. Phòng: vệ sinh tai đúng cách, không ngoáy tai bằng vật nhọn, tránh tiếng ồn lớn, không đeo tai nghe với âm lượng quá to.",
        ],
      },
    ],
    remember: [
      "Hệ thần kinh: trung ương (não, tuỷ sống) và ngoại biên (dây thần kinh, hạch thần kinh); đơn vị cấu tạo là neuron.",
      "Chất gây nghiện làm tổn thương hệ thần kinh — nói KHÔNG với ma tuý, rượu bia, thuốc lá.",
      "Mắt nhìn nhờ ảnh trên màng lưới; tai nghe nhờ màng nhĩ rung và ốc tai.",
    ],
    sentences: [
      { en: "The brain and the spinal cord make up the central nervous system.", vi: "Não và tuỷ sống tạo thành bộ phận thần kinh trung ương." },
      { en: "Light forms an image on the retina.", vi: "Ánh sáng tạo ảnh trên màng lưới." },
      { en: "Say no to drugs, alcohol and tobacco.", vi: "Hãy nói không với ma tuý, rượu bia và thuốc lá." },
    ],
    mcq: [
      { q: "Bộ phận trung ương của hệ thần kinh gồm", options: ["não và tuỷ sống", "dây thần kinh và hạch thần kinh", "não và dây thần kinh", "tuỷ sống và hạch thần kinh"], answer: 0 },
      { q: "Đơn vị cấu tạo của hệ thần kinh là", options: ["nephron", "neuron", "hồng cầu", "phế nang"], answer: 1 },
      { q: "Người bị cận thị cần đeo", options: ["kính lão", "kính phân kì", "kính hội tụ", "kính râm"], answer: 1 },
      { q: "Bộ phận của tai rung lên khi có sóng âm truyền tới là", options: ["vành tai", "màng nhĩ", "ốc tai", "vòi tai"], answer: 1 },
    ],
    tf: [
      { q: "Màng lưới chứa các tế bào thụ cảm thị giác.", answer: true },
      { q: "Thuốc lá điện tử không gây hại cho hệ thần kinh.", answer: false },
      { q: "Nghe nhạc bằng tai nghe âm lượng quá to lâu ngày có thể làm giảm thính lực.", answer: true },
      { q: "Tuỷ sống thuộc bộ phận thần kinh ngoại biên.", answer: false },
    ],
    fill: [
      { q: "A nerve cell is called a ___.", vi: "Tế bào thần kinh gọi là nơron.", answer: "neuron" },
      { q: "Sound makes the ___ vibrate.", vi: "Âm thanh làm màng nhĩ rung.", answer: "eardrum" },
      { q: "People with short-___ cannot see far objects clearly.", vi: "Người cận thị không nhìn rõ vật ở xa.", answer: "sightedness" },
    ],
    essay: [
      { q: "Nêu nguyên nhân gây tật cận thị và cách phòng tránh ở học sinh.", answer: "Nguyên nhân: đọc sách, xem màn hình ở khoảng cách quá gần, thiếu ánh sáng, nhìn lâu không nghỉ; cầu mắt dài hoặc thể thuỷ tinh quá phồng. Phòng: giữ khoảng cách 30–35 cm, đủ ánh sáng, nghỉ mắt sau 30–45 phút (nhìn xa), hạn chế điện thoại, khám mắt định kì." },
      { q: "Vì sao chúng ta phải nói KHÔNG với chất gây nghiện?", answer: "Chất gây nghiện làm tổn thương, rối loạn hệ thần kinh, gây nghiện khó bỏ, giảm trí nhớ, học tập sa sút, hại tim, phổi, gan; dẫn tới vi phạm pháp luật, tốn kém, ảnh hưởng gia đình và xã hội." },
    ],
  },

  // ============================ BÀI 38 ============================
  {
    id: "n8-38",
    theory: [
      {
        h: "Hệ nội tiết và hormone",
        en: "The endocrine system and hormones",
        points: [
          "Hệ nội tiết gồm các **tuyến nội tiết** (endocrine glands); tuyến nội tiết tiết **hormone** trực tiếp vào máu.",
          "Hormone được máu đưa tới cơ quan đích, điều hoà các quá trình sinh lí (sinh trưởng, trao đổi chất, sinh sản…). Lượng hormone rất nhỏ nhưng tác dụng mạnh.",
        ],
      },
      {
        h: "Các tuyến nội tiết chính",
        en: "Main endocrine glands",
        points: ["Mỗi tuyến tiết hormone riêng; các tuyến phối hợp với nhau dưới sự điều khiển của hệ thần kinh."],
        table: {
          head: ["Tuyến nội tiết", "Hormone chính", "Chức năng"],
          rows: [
            ["Tuyến yên", "Hormone tăng trưởng (GH) và hormone điều khiển các tuyến khác", "Kích thích sinh trưởng; điều khiển hoạt động các tuyến nội tiết khác"],
            ["**Tuyến giáp** (thyroid gland)", "Thyroxine (TH) — cần iodine", "Điều hoà trao đổi chất và chuyển hoá năng lượng"],
            ["**Tuyến tuỵ** (pancreas)", "**Insulin**, glucagon", "Insulin làm giảm, glucagon làm tăng glucose máu"],
            ["Tuyến trên thận", "Adrenaline, cortisol…", "Tăng nhịp tim, huyết áp khi căng thẳng; điều hoà trao đổi chất"],
            ["Tuyến sinh dục", "Testosterone (nam); estrogen, progesterone (nữ)", "Phát triển đặc điểm giới tính, sinh sản"],
          ],
        },
      },
      {
        h: "Một số bệnh về nội tiết",
        en: "Endocrine diseases",
        points: [
          "**Bệnh tiểu đường** (diabetes): glucose máu cao kéo dài do thiếu insulin hoặc tế bào không đáp ứng với insulin. Phòng: hạn chế đồ ngọt, ăn nhiều rau, tập thể dục, giữ cân nặng hợp lí.",
          "**Bệnh bướu cổ** (goitre): do thiếu iodine → tuyến giáp to ra. Phòng: dùng muối iodine, ăn hải sản.",
          "Rối loạn hormone tăng trưởng có thể gây bệnh lùn hoặc khổng lồ.",
        ],
      },
    ],
    remember: [
      "Tuyến nội tiết tiết hormone trực tiếp vào máu.",
      "Insulin của tuyến tuỵ làm giảm glucose máu; thiếu insulin → tiểu đường.",
      "Thiếu iodine → bướu cổ; dùng muối iodine để phòng.",
    ],
    sentences: [
      { en: "Endocrine glands release hormones into the blood.", vi: "Tuyến nội tiết tiết hormone vào máu." },
      { en: "Insulin lowers the level of glucose in the blood.", vi: "Insulin làm giảm lượng glucose trong máu." },
      { en: "A lack of iodine can cause goitre.", vi: "Thiếu iodine có thể gây bệnh bướu cổ." },
    ],
    mcq: [
      { q: "Tuyến nội tiết đổ hormone vào", options: ["ống dẫn", "máu", "ruột", "bóng đái"], answer: 1 },
      { q: "Hormone làm giảm lượng glucose trong máu là", options: ["glucagon", "adrenaline", "insulin", "thyroxine"], answer: 2 },
      { q: "Bệnh bướu cổ do thiếu", options: ["calcium", "iodine", "sắt", "vitamin C"], answer: 1 },
      { q: "Tuyến điều khiển hoạt động của nhiều tuyến nội tiết khác là", options: ["tuyến yên", "tuyến giáp", "tuyến tuỵ", "tuyến trên thận"], answer: 0 },
    ],
    tf: [
      { q: "Hormone có lượng rất nhỏ nhưng tác dụng mạnh.", answer: true },
      { q: "Tuyến giáp tiết hormone insulin.", answer: false },
      { q: "Ăn quá nhiều đồ ngọt, ít vận động làm tăng nguy cơ tiểu đường.", answer: true },
      { q: "Tuyến nội tiết và tuyến tiêu hoá đều có ống dẫn chất tiết.", answer: false },
    ],
    fill: [
      { q: "The pancreas makes ___.", vi: "Tuyến tuỵ tạo ra insulin.", answer: "insulin" },
      { q: "The thyroid ___ needs iodine.", vi: "Tuyến giáp cần iodine.", answer: "gland" },
      { q: "A ___ is a chemical messenger carried by the blood.", vi: "Hormone là chất truyền tin hoá học được máu vận chuyển.", answer: "hormone" },
    ],
    essay: [
      { q: "Phân biệt tuyến nội tiết và tuyến ngoại tiết. Cho ví dụ.", answer: "Tuyến nội tiết không có ống dẫn, chất tiết (hormone) ngấm thẳng vào máu (vd tuyến giáp, tuyến yên). Tuyến ngoại tiết có ống dẫn đưa chất tiết ra ngoài hoặc vào cơ quan (vd tuyến nước bọt, tuyến mồ hôi). Tuyến tuỵ vừa nội tiết vừa ngoại tiết." },
      { q: "Vì sao nên dùng muối iodine trong bữa ăn hằng ngày?", answer: "Iodine là thành phần của hormone tuyến giáp. Thiếu iodine, tuyến giáp không tạo đủ hormone và phì to ra gây bướu cổ; trẻ em chậm lớn, kém phát triển trí tuệ. Dùng muối iodine giúp phòng các bệnh này." },
    ],
  },

  // ============================ BÀI 39 ============================
  {
    id: "n8-39",
    theory: [
      {
        h: "Cấu tạo và chức năng của da",
        en: "Structure and functions of the skin",
        points: [
          "**Da** (skin) gồm 3 lớp: **lớp biểu bì** (epidermis – có tầng sừng và tầng tế bào sống), **lớp bì** (dermis – có thụ quan, **tuyến mồ hôi**, tuyến nhờn, mạch máu, lông và bao lông), **lớp mỡ dưới da**.",
          "Chức năng: bảo vệ cơ thể (chống vi khuẩn, tia tử ngoại, va đập); tiếp nhận kích thích (cảm giác nóng, lạnh, đau…); **điều hoà thân nhiệt**; bài tiết mồ hôi.",
          "Bệnh về da: mụn trứng cá, nấm da, ghẻ, bỏng. Chăm sóc da: tắm rửa thường xuyên, chống nắng, ăn uống đủ chất, không nặn mụn.",
        ],
      },
      {
        h: "Thân nhiệt và cơ chế điều hoà",
        en: "Body temperature regulation",
        points: [
          "**Thân nhiệt** (body temperature) của người luôn ổn định khoảng **37 °C** nhờ cân bằng giữa sinh nhiệt và toả nhiệt; giúp các quá trình sống diễn ra bình thường.",
          "Khi trời nóng: mạch máu dưới da **dãn** → toả nhiệt nhiều; tăng tiết **mồ hôi**, mồ hôi bay hơi lấy bớt nhiệt.",
          "Khi trời lạnh: mạch máu dưới da **co** → giảm toả nhiệt; cơ chân lông co (sởn gai ốc); cơ run để sinh nhiệt.",
          "Hệ thần kinh điều khiển các phản ứng điều hoà thân nhiệt.",
        ],
      },
      {
        h: "Phòng chống cảm nóng, cảm lạnh và sơ cứu",
        en: "Heatstroke, chills and first aid",
        points: [
          "Phòng **cảm nóng** (heatstroke): đội mũ, che ô khi ra nắng; uống đủ nước; tránh hoạt động mạnh dưới nắng gắt. Phòng cảm lạnh: mặc ấm, giữ ấm cổ, chân, tay.",
          "**Sơ cứu** (first aid) cảm nóng: đưa người bệnh vào chỗ thoáng mát, nới rộng quần áo, chườm khăn mát, cho uống nước; nếu nặng đưa đến cơ sở y tế.",
          "Sơ cứu cảm lạnh: đưa vào nơi ấm, ủ ấm bằng chăn, cho uống nước ấm.",
        ],
      },
    ],
    remember: [
      "Da gồm lớp biểu bì, lớp bì và lớp mỡ dưới da; da bảo vệ, cảm giác, điều hoà thân nhiệt, bài tiết.",
      "Thân nhiệt ổn định khoảng 37 °C. Nóng: mạch dãn, ra mồ hôi; lạnh: mạch co, run.",
      "Cảm nóng: đưa vào chỗ mát, chườm mát, cho uống nước.",
    ],
    sentences: [
      { en: "Sweat helps to cool the body down.", vi: "Mồ hôi giúp làm mát cơ thể." },
      { en: "Our normal body temperature is about 37 degrees Celsius.", vi: "Thân nhiệt bình thường của chúng ta khoảng 37 độ C." },
      { en: "Move a person with heatstroke to a cool place.", vi: "Đưa người bị cảm nóng vào chỗ mát." },
    ],
    mcq: [
      { q: "Tuyến mồ hôi nằm ở", options: ["lớp biểu bì", "lớp bì", "lớp mỡ dưới da", "tầng sừng"], answer: 1 },
      { q: "Thân nhiệt bình thường của người khoảng", options: ["35 °C", "37 °C", "39 °C", "40 °C"], answer: 1 },
      { q: "Khi trời nóng, mạch máu dưới da", options: ["co lại", "dãn ra", "không đổi", "đông lại"], answer: 1 },
      { q: "Việc nào nên làm khi sơ cứu người bị cảm nóng?", options: ["Đắp chăn dày", "Cho uống nước nóng", "Đưa vào chỗ thoáng mát", "Để ngoài nắng"], answer: 2 },
    ],
    tf: [
      { q: "Da có chức năng bảo vệ cơ thể khỏi vi khuẩn.", answer: true },
      { q: "Khi trời lạnh, cơ thể tăng tiết mồ hôi.", answer: false },
      { q: "Sởn gai ốc là phản ứng giúp giảm mất nhiệt khi lạnh.", answer: true },
      { q: "Nặn mụn bằng tay giúp da nhanh khỏi.", answer: false },
    ],
    fill: [
      { q: "The outer layer of the skin is the ___.", vi: "Lớp ngoài cùng của da là lớp biểu bì.", answer: "epidermis" },
      { q: "Sweat comes from sweat ___.", vi: "Mồ hôi được tiết ra từ tuyến mồ hôi.", answer: "glands" },
      { q: "Drink water and wear a hat to prevent ___.", vi: "Uống nước và đội mũ để phòng cảm nóng.", answer: "heatstroke" },
    ],
    essay: [
      { q: "Trình bày cơ chế điều hoà thân nhiệt khi trời nóng và khi trời lạnh.", answer: "Nóng: mạch máu dưới da dãn, tăng lượng máu qua da để toả nhiệt; tuyến mồ hôi tăng tiết, mồ hôi bay hơi lấy nhiệt. Lạnh: mạch máu dưới da co lại, giảm toả nhiệt; cơ chân lông co; cơ run sinh nhiệt; tăng chuyển hoá. Các phản ứng do hệ thần kinh điều khiển." },
      { q: "Một bạn bị choáng, mặt đỏ, người nóng sau khi đá bóng dưới trời nắng gắt. Em sẽ sơ cứu như thế nào?", answer: "Đưa bạn vào chỗ râm mát, thoáng gió; cho nằm, kê cao chân; nới rộng quần áo; chườm khăn ướt mát lên trán, nách, bẹn; cho uống nước mát từng ngụm nhỏ (nếu tỉnh); báo thầy cô, gọi y tế nếu không đỡ." },
    ],
  },

  // ============================ BÀI 40 ============================
  {
    id: "n8-40",
    theory: [
      {
        h: "Hệ sinh dục",
        en: "The reproductive system",
        points: [
          "Chức năng của **hệ sinh dục** (reproductive system): sinh sản, duy trì nòi giống; tiết hormone sinh dục.",
          "Cơ quan sinh dục nam: **tinh hoàn** (testis – sản sinh tinh trùng và hormone testosterone), mào tinh, ống dẫn tinh, túi tinh, tuyến tiền liệt, dương vật.",
          "Cơ quan sinh dục nữ: **buồng trứng** (ovary – sản sinh trứng và hormone estrogen, progesterone), ống dẫn trứng, tử cung, âm đạo.",
          "**Tuổi dậy thì** (puberty): cơ thể có những thay đổi về hình thái, sinh lí và tâm lí; bắt đầu có khả năng sinh sản.",
        ],
      },
      {
        h: "Thụ tinh, thụ thai và kinh nguyệt",
        en: "Fertilisation, pregnancy and menstruation",
        points: [
          "**Thụ tinh**: tinh trùng (sperm) kết hợp với **tế bào trứng** (egg cell) tạo thành hợp tử, thường xảy ra ở ống dẫn trứng.",
          "**Thụ thai**: hợp tử phân chia thành phôi, di chuyển xuống và làm tổ ở lớp niêm mạc tử cung, phát triển thành thai.",
          "**Kinh nguyệt** (menstruation): nếu trứng không được thụ tinh, lớp niêm mạc tử cung bong ra, thoát ra ngoài cùng máu. Hiện tượng lặp lại theo chu kì khoảng 28 – 32 ngày.",
        ],
      },
      {
        h: "Bảo vệ sức khoẻ sinh sản vị thành niên",
        en: "Adolescent reproductive health",
        points: [
          "Nguyên tắc **tránh thai** (contraception): ngăn trứng chín và rụng; ngăn tinh trùng gặp trứng; ngăn hợp tử làm tổ. Mang thai ở tuổi vị thành niên ảnh hưởng xấu đến sức khoẻ, học tập, tương lai.",
          "Bệnh lây truyền qua đường sinh dục: HIV/AIDS, giang mai, lậu, sùi mào gà (do HPV)… Phòng: không quan hệ tình dục sớm, quan hệ tình dục an toàn, không dùng chung kim tiêm, tiêm vaccine HPV.",
          "Giữ vệ sinh cơ quan sinh dục; khi có thắc mắc, hãy hỏi cha mẹ, thầy cô, cán bộ y tế.",
        ],
      },
    ],
    remember: [
      "Tinh hoàn sản sinh tinh trùng; buồng trứng sản sinh trứng.",
      "Thụ tinh tạo hợp tử; hợp tử làm tổ ở tử cung gọi là thụ thai.",
      "Giữ vệ sinh, phòng tránh mang thai sớm và bệnh lây truyền qua đường sinh dục.",
    ],
    sentences: [
      { en: "Fertilisation happens when a sperm joins an egg cell.", vi: "Thụ tinh xảy ra khi tinh trùng kết hợp với tế bào trứng." },
      { en: "Puberty is a time when our bodies change.", vi: "Tuổi dậy thì là thời kì cơ thể chúng ta thay đổi." },
      { en: "Ask parents, teachers or doctors when you have questions.", vi: "Hãy hỏi cha mẹ, thầy cô hoặc bác sĩ khi em có thắc mắc." },
    ],
    mcq: [
      { q: "Cơ quan sản sinh tinh trùng là", options: ["tinh hoàn", "túi tinh", "ống dẫn tinh", "tuyến tiền liệt"], answer: 0 },
      { q: "Sự thụ tinh thường diễn ra ở", options: ["buồng trứng", "ống dẫn trứng", "tử cung", "âm đạo"], answer: 1 },
      { q: "Chu kì kinh nguyệt thường kéo dài khoảng", options: ["7 – 10 ngày", "14 ngày", "28 – 32 ngày", "60 ngày"], answer: 2 },
      { q: "Biện pháp nào giúp phòng bệnh lây truyền qua đường sinh dục?", options: ["Dùng chung kim tiêm", "Quan hệ tình dục an toàn", "Không giữ vệ sinh", "Không đi khám khi có dấu hiệu bệnh"], answer: 1 },
    ],
    tf: [
      { q: "Buồng trứng tiết hormone estrogen.", answer: true },
      { q: "Hợp tử làm tổ ở buồng trứng.", answer: false },
      { q: "Kinh nguyệt xảy ra khi trứng không được thụ tinh.", answer: true },
      { q: "HIV có thể lây qua việc dùng chung kim tiêm.", answer: true },
    ],
    fill: [
      { q: "Eggs are made in the ___.", vi: "Trứng được tạo ra ở buồng trứng.", answer: "ovary" },
      { q: "Sperm are made in the ___.", vi: "Tinh trùng được tạo ra ở tinh hoàn.", answer: "testis" },
      { q: "Body changes begin at ___.", vi: "Các thay đổi của cơ thể bắt đầu ở tuổi dậy thì.", answer: "puberty" },
    ],
    essay: [
      { q: "Thế nào là thụ tinh, thụ thai? Điều kiện cần cho sự thụ thai là gì?", answer: "Thụ tinh: tinh trùng kết hợp với trứng tạo hợp tử. Thụ thai: hợp tử phân chia thành phôi, làm tổ và phát triển trong lớp niêm mạc tử cung. Điều kiện: trứng gặp tinh trùng và được thụ tinh; phôi phải bám và làm tổ được ở niêm mạc tử cung." },
      { q: "Vì sao cần tránh mang thai ở tuổi vị thành niên?", answer: "Cơ thể chưa phát triển hoàn chỉnh nên dễ sảy thai, đẻ non, nguy hiểm tính mạng mẹ và con; ảnh hưởng học tập, tâm lí, kinh tế và tương lai; nạo phá thai có thể gây vô sinh." },
    ],
  },
];

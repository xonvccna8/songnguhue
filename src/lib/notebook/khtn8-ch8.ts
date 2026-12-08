// Vở ghi KHTN 8 — Chương 8 "Sinh vật và môi trường" (Bài 41–47). Bám SGK Kết nối tri thức với cuộc sống.
import type { NoteLesson } from "@/lib/notebook/types";

export const NOTES_CH8: NoteLesson[] = [
  // ============================ BÀI 41 ============================
  {
    id: "n8-41",
    theory: [
      {
        h: "Môi trường sống của sinh vật",
        en: "Habitats",
        points: [
          "**Môi trường sống** (habitat) là nơi sống của sinh vật, bao gồm tất cả các yếu tố xung quanh sinh vật, có tác động trực tiếp hoặc gián tiếp lên sinh vật.",
          "Có 4 môi trường sống chủ yếu: **trên cạn**, **dưới nước**, **trong đất** và **sinh vật** (cơ thể sinh vật khác, vd giun đũa sống trong ruột người).",
        ],
      },
      {
        h: "Nhân tố sinh thái",
        en: "Ecological factors",
        points: [
          "**Nhân tố sinh thái** (ecological factor) là những yếu tố của môi trường tác động tới sinh vật.",
          "**Nhân tố vô sinh** (abiotic factors): ánh sáng, nhiệt độ, độ ẩm, nước, đất, không khí…",
          "**Nhân tố hữu sinh** (biotic factors): các sinh vật khác và con người. Con người tác động mạnh mẽ tới môi trường (tích cực và tiêu cực).",
        ],
      },
      {
        h: "Giới hạn sinh thái",
        en: "Limits of tolerance",
        points: [
          "**Giới hạn sinh thái** (limit of tolerance) là khoảng giá trị xác định của một nhân tố sinh thái mà trong đó sinh vật có thể tồn tại và phát triển ổn định.",
          "Gồm: **giới hạn dưới**, **giới hạn trên** và **khoảng thuận lợi** (sinh vật sống tốt nhất). Ngoài giới hạn, sinh vật sẽ chết.",
          "Ví dụ: cá rô phi ở Việt Nam sống được từ 5 °C (giới hạn dưới) đến 42 °C (giới hạn trên), phát triển tốt nhất ở khoảng 30 °C.",
        ],
      },
    ],
    remember: [
      "Có 4 môi trường sống: trên cạn, dưới nước, trong đất, sinh vật.",
      "Nhân tố sinh thái gồm nhân tố vô sinh và nhân tố hữu sinh (kể cả con người).",
      "Mỗi loài có một giới hạn sinh thái riêng với mỗi nhân tố.",
    ],
    sentences: [
      { en: "A habitat is the place where an organism lives.", vi: "Môi trường sống là nơi sinh vật sống." },
      { en: "Light and temperature are abiotic factors.", vi: "Ánh sáng và nhiệt độ là các nhân tố vô sinh." },
      { en: "Each species can only live within its limits of tolerance.", vi: "Mỗi loài chỉ sống được trong giới hạn sinh thái của nó." },
    ],
    mcq: [
      { q: "Giun đũa kí sinh trong ruột người sống ở môi trường", options: ["trên cạn", "dưới nước", "trong đất", "sinh vật"], answer: 3 },
      { q: "Nhân tố nào là nhân tố hữu sinh?", options: ["Ánh sáng", "Nhiệt độ", "Con mồi", "Độ ẩm"], answer: 2 },
      { q: "Khoảng giá trị của nhân tố sinh thái mà sinh vật sống tốt nhất gọi là", options: ["giới hạn dưới", "giới hạn trên", "khoảng thuận lợi", "điểm gây chết"], answer: 2 },
      { q: "Nhân tố nào là nhân tố vô sinh?", options: ["Cây cỏ", "Vi khuẩn", "Con người", "Nước"], answer: 3 },
    ],
    tf: [
      { q: "Con người là một nhân tố hữu sinh.", answer: true },
      { q: "Sinh vật vẫn sống tốt khi nhiệt độ vượt quá giới hạn trên.", answer: false },
      { q: "Đất vừa là môi trường sống vừa là một nhân tố vô sinh.", answer: true },
      { q: "Mọi loài đều có giới hạn sinh thái giống nhau.", answer: false },
    ],
    fill: [
      { q: "Water, light and soil are ___ factors.", vi: "Nước, ánh sáng và đất là các nhân tố vô sinh.", answer: "abiotic" },
      { q: "Plants and animals are ___ factors.", vi: "Thực vật và động vật là các nhân tố hữu sinh.", answer: "biotic" },
      { q: "A fish lives in a water ___.", vi: "Cá sống trong môi trường nước.", answer: "habitat" },
    ],
    essay: [
      { q: "Phân biệt nhân tố vô sinh và nhân tố hữu sinh. Lấy 2 ví dụ mỗi loại tác động lên cây lúa.", answer: "Vô sinh: các yếu tố không sống của môi trường (vd ánh sáng, nước, nhiệt độ ảnh hưởng tới quang hợp, sinh trưởng của lúa). Hữu sinh: các sinh vật và con người (vd sâu đục thân, cỏ dại cạnh tranh; con người bón phân, tưới nước)." },
      { q: "Cá chép Việt Nam sống được ở 2 °C – 44 °C, thuận lợi ở 28 °C. Hãy chỉ ra giới hạn dưới, giới hạn trên và điểm thuận lợi.", answer: "Giới hạn dưới: 2 °C; giới hạn trên: 44 °C; điểm thuận lợi: 28 °C. Dưới 2 °C hoặc trên 44 °C cá sẽ chết." },
    ],
  },

  // ============================ BÀI 42 ============================
  {
    id: "n8-42",
    theory: [
      {
        h: "Khái niệm quần thể",
        en: "What is a population?",
        points: [
          "**Quần thể sinh vật** (population) là tập hợp các cá thể **cùng loài** (species), cùng sống trong một khoảng không gian xác định, vào một thời điểm nhất định và có khả năng sinh sản tạo thành thế hệ mới.",
          "Ví dụ: các cây thông trong một rừng thông; đàn voi trong vườn quốc gia Yok Đôn. Không phải quần thể: một lồng gà ngoài chợ, các con cá trong một ao có nhiều loài.",
        ],
      },
      {
        h: "Các đặc trưng cơ bản của quần thể",
        en: "Key features of a population",
        points: [
          "**Số lượng cá thể** (population size): tổng số cá thể của quần thể; thay đổi theo mùa, năm, nguồn sống.",
          "**Mật độ** (population density): số cá thể trên một đơn vị diện tích hoặc thể tích, vd 5 cây/m².",
          "**Tỉ lệ giới tính** (sex ratio): tỉ lệ cá thể đực / cá thể cái; ảnh hưởng tới khả năng sinh sản.",
          "**Nhóm tuổi** (age groups): trước sinh sản, sinh sản, sau sinh sản; biểu diễn bằng tháp tuổi (phát triển, ổn định, suy thoái).",
          "**Phân bố** (distribution): đều, theo nhóm, ngẫu nhiên.",
        ],
      },
      {
        h: "Bảo vệ quần thể",
        en: "Protecting populations",
        points: [
          "Biện pháp: bảo vệ môi trường sống; cấm săn bắt, khai thác quá mức; xây dựng khu bảo tồn, vườn quốc gia; nhân giống loài quý hiếm; tuyên truyền ý thức bảo vệ.",
        ],
      },
    ],
    remember: [
      "Quần thể: các cá thể cùng loài, cùng nơi, cùng thời điểm, sinh sản được.",
      "Đặc trưng: số lượng, mật độ, tỉ lệ giới tính, nhóm tuổi, phân bố.",
      "Bảo vệ môi trường sống và không săn bắt quá mức để bảo vệ quần thể.",
    ],
    sentences: [
      { en: "A population is a group of organisms of the same species.", vi: "Quần thể là một nhóm sinh vật cùng loài." },
      { en: "Population density is the number of individuals per unit area.", vi: "Mật độ quần thể là số cá thể trên một đơn vị diện tích." },
      { en: "We should protect the habitats of animals.", vi: "Chúng ta nên bảo vệ môi trường sống của động vật." },
    ],
    mcq: [
      { q: "Tập hợp nào là một quần thể sinh vật?", options: ["Các con cá trong một ao", "Các cây thông trong một rừng thông", "Một lồng gà ngoài chợ", "Các loài chim trong vườn"], answer: 1 },
      { q: "Số cá thể trên một đơn vị diện tích hoặc thể tích gọi là", options: ["số lượng cá thể", "mật độ quần thể", "tỉ lệ giới tính", "nhóm tuổi"], answer: 1 },
      { q: "Tháp tuổi có đáy rộng (nhiều cá thể trẻ) là tháp", options: ["phát triển", "ổn định", "suy thoái", "cân bằng"], answer: 0 },
      { q: "Biện pháp nào giúp bảo vệ quần thể?", options: ["Săn bắt quá mức", "Phá rừng", "Xây dựng khu bảo tồn", "Đốt rừng làm rẫy"], answer: 2 },
    ],
    tf: [
      { q: "Các cá thể trong một quần thể thuộc cùng một loài.", answer: true },
      { q: "Mật độ quần thể luôn cố định, không thay đổi.", answer: false },
      { q: "Tỉ lệ giới tính ảnh hưởng tới khả năng sinh sản của quần thể.", answer: true },
      { q: "Một đàn gà gồm nhiều loài gà khác nhau là một quần thể.", answer: false },
    ],
    fill: [
      { q: "All the frogs of one ___ in a pond form a population.", vi: "Tất cả ếch cùng một loài trong ao tạo thành một quần thể.", answer: "species" },
      { q: "The number of males to females is the sex ___.", vi: "Tỉ lệ đực trên cái là tỉ lệ giới tính.", answer: "ratio" },
      { q: "Population ___ = number of individuals ÷ area.", vi: "Mật độ quần thể = số cá thể ÷ diện tích.", answer: "density" },
    ],
    essay: [
      { q: "Một quần thể cá có 600 cá thể sống trong ao rộng 200 m². Tính mật độ quần thể. Nếu nuôi quá dày thì điều gì xảy ra?", answer: "Mật độ = 600 : 200 = 3 cá thể/m². Nuôi quá dày: thiếu thức ăn, oxygen, nơi ở; cạnh tranh gay gắt; dễ dịch bệnh → cá chậm lớn, chết nhiều." },
      { q: "Đề xuất 3 biện pháp bảo vệ quần thể voi ở Việt Nam.", answer: "Bảo vệ, mở rộng rừng là môi trường sống của voi; nghiêm cấm săn bắt, buôn bán ngà voi; xây dựng khu bảo tồn, hành lang di chuyển; tuyên truyền người dân cùng bảo vệ." },
    ],
  },

  // ============================ BÀI 43 ============================
  {
    id: "n8-43",
    theory: [
      {
        h: "Khái niệm quần xã",
        en: "What is a community?",
        points: [
          "**Quần xã sinh vật** (community) là tập hợp các quần thể sinh vật **khác loài**, cùng sống trong một không gian và thời gian nhất định, có mối quan hệ gắn bó với nhau như một thể thống nhất.",
          "Ví dụ: quần xã rừng mưa nhiệt đới, quần xã ao hồ, quần xã rạn san hô.",
        ],
      },
      {
        h: "Các đặc trưng cơ bản của quần xã",
        en: "Key features of a community",
        points: [
          "**Độ đa dạng**: mức độ phong phú về số lượng loài trong quần xã. Quần xã càng nhiều loài thì càng ổn định.",
          "**Thành phần loài** (species composition): gồm **loài ưu thế** (dominant species – có số lượng nhiều, vai trò quan trọng, vd cây lúa ở ruộng lúa) và **loài đặc trưng** (chỉ có ở một quần xã, vd cây cọ ở vùng đồi Phú Thọ).",
          "Các loài trong quần xã có quan hệ hỗ trợ (cộng sinh, hợp tác…) và quan hệ đối địch: **cạnh tranh** (competition), sinh vật ăn sinh vật (**vật săn mồi** – predator và **con mồi** – prey), kí sinh.",
        ],
      },
      {
        h: "Bảo vệ đa dạng sinh học trong quần xã",
        en: "Protecting biodiversity",
        points: [
          "**Đa dạng sinh học** (biodiversity) giúp quần xã ổn định, cung cấp lương thực, thuốc, không khí sạch…",
          "Biện pháp: chống phá rừng, săn bắt trái phép; trồng rừng; xây dựng khu bảo tồn; hạn chế ô nhiễm; không thả loài ngoại lai; tuyên truyền, giáo dục.",
        ],
      },
    ],
    remember: [
      "Quần xã: nhiều quần thể khác loài cùng sống, gắn bó với nhau.",
      "Đặc trưng: độ đa dạng và thành phần loài (loài ưu thế, loài đặc trưng).",
      "Bảo vệ đa dạng sinh học giúp quần xã ổn định.",
    ],
    sentences: [
      { en: "A community is made up of many different populations.", vi: "Quần xã gồm nhiều quần thể khác nhau." },
      { en: "A predator hunts and eats its prey.", vi: "Vật săn mồi săn và ăn con mồi." },
      { en: "Biodiversity keeps a community stable.", vi: "Đa dạng sinh học giữ cho quần xã ổn định." },
    ],
    mcq: [
      { q: "Quần xã sinh vật là tập hợp các", options: ["cá thể cùng loài", "quần thể khác loài", "nhân tố vô sinh", "cá thể cùng giới tính"], answer: 1 },
      { q: "Loài có số lượng nhiều, giữ vai trò quan trọng trong quần xã là", options: ["loài ưu thế", "loài đặc trưng", "loài ngoại lai", "loài hiếm"], answer: 0 },
      { q: "Quan hệ giữa mèo và chuột là quan hệ", options: ["cộng sinh", "hợp tác", "vật săn mồi – con mồi", "kí sinh"], answer: 2 },
      { q: "Quần xã càng có nhiều loài thì", options: ["càng kém ổn định", "càng ổn định", "càng dễ bị tiêu diệt", "không thay đổi gì"], answer: 1 },
    ],
    tf: [
      { q: "Các loài trong quần xã không có mối quan hệ với nhau.", answer: false },
      { q: "Cây lúa là loài ưu thế trong quần xã ruộng lúa.", answer: true },
      { q: "Phá rừng làm giảm đa dạng sinh học.", answer: true },
      { q: "Quần xã chỉ gồm một loài sinh vật.", answer: false },
    ],
    fill: [
      { q: "The variety of living things is called ___.", vi: "Sự phong phú của sinh vật gọi là đa dạng sinh học.", answer: "biodiversity" },
      { q: "The owl is a ___ and the mouse is its prey.", vi: "Cú là vật săn mồi, chuột là con mồi.", answer: "predator" },
      { q: "Plants fight for light. This is ___.", vi: "Cây tranh giành ánh sáng — đó là sự cạnh tranh.", answer: "competition" },
    ],
    essay: [
      { q: "Phân biệt quần thể và quần xã sinh vật.", answer: "Quần thể gồm các cá thể cùng loài; quần xã gồm nhiều quần thể khác loài. Quan hệ trong quần thể là quan hệ cùng loài (hỗ trợ, cạnh tranh); trong quần xã có thêm quan hệ khác loài (cộng sinh, vật săn mồi – con mồi, kí sinh…)." },
      { q: "Học sinh có thể làm gì để góp phần bảo vệ đa dạng sinh học?", answer: "Gợi ý: không bắt chim, không mua bán động vật hoang dã; trồng và chăm sóc cây xanh; phân loại rác, không xả rác ra sông hồ; tuyên truyền bạn bè, gia đình bảo vệ thiên nhiên." },
    ],
  },

  // ============================ BÀI 44 ============================
  {
    id: "n8-44",
    theory: [
      {
        h: "Khái niệm và thành phần của hệ sinh thái",
        en: "What is an ecosystem?",
        points: [
          "**Hệ sinh thái** (ecosystem) bao gồm **quần xã sinh vật** và **môi trường sống** của quần xã (sinh cảnh); các sinh vật luôn tác động lẫn nhau và tác động qua lại với môi trường, tạo thành một hệ thống hoàn chỉnh, tương đối ổn định.",
          "Thành phần: **vô sinh** (đất, nước, không khí, ánh sáng, nhiệt độ…) và **hữu sinh**: **sinh vật sản xuất** (producer – cây xanh), **sinh vật tiêu thụ** (consumer – động vật), **sinh vật phân giải** (decomposer – vi khuẩn, nấm).",
          "Các kiểu hệ sinh thái: **tự nhiên** – trên cạn (rừng, sa mạc, thảo nguyên), dưới nước (biển, sông, hồ); **nhân tạo** (đồng ruộng, ao nuôi cá, thành phố).",
        ],
      },
      {
        h: "Chuỗi thức ăn và lưới thức ăn",
        en: "Food chains and food webs",
        points: [
          "**Chuỗi thức ăn** (food chain) là một dãy nhiều loài sinh vật có quan hệ dinh dưỡng với nhau; loài đứng trước là thức ăn của loài đứng sau. Ví dụ: Cỏ → Thỏ → Cáo → Vi khuẩn.",
          "Mỗi loài là một **mắt xích**. Chuỗi thức ăn thường bắt đầu bằng sinh vật sản xuất.",
          "**Lưới thức ăn** (food web) gồm nhiều chuỗi thức ăn có chung nhiều mắt xích.",
        ],
      },
      {
        h: "Tháp sinh thái",
        en: "Ecological pyramids",
        points: [
          "**Tháp sinh thái** (ecological pyramid) gồm nhiều hình chữ nhật xếp chồng lên nhau, biểu diễn các bậc dinh dưỡng: tháp số lượng, tháp sinh khối, tháp năng lượng.",
          "Năng lượng giảm dần qua mỗi bậc dinh dưỡng (phần lớn mất đi qua hô hấp, chất thải) → tháp năng lượng luôn có đáy rộng, đỉnh hẹp.",
        ],
      },
    ],
    remember: [
      "Hệ sinh thái = quần xã sinh vật + môi trường sống.",
      "Sinh vật sản xuất → sinh vật tiêu thụ → sinh vật phân giải.",
      "Nhiều chuỗi thức ăn có mắt xích chung tạo thành lưới thức ăn.",
    ],
    sentences: [
      { en: "Grass is eaten by a rabbit, and the rabbit is eaten by a fox.", vi: "Cỏ là thức ăn của thỏ, thỏ là thức ăn của cáo." },
      { en: "Green plants are producers.", vi: "Cây xanh là sinh vật sản xuất." },
      { en: "Decomposers break down dead plants and animals.", vi: "Sinh vật phân giải phân huỷ xác thực vật và động vật." },
    ],
    mcq: [
      { q: "Trong hệ sinh thái, cây xanh là", options: ["sinh vật sản xuất", "sinh vật tiêu thụ bậc 1", "sinh vật phân giải", "sinh vật kí sinh"], answer: 0 },
      { q: "Nấm và vi khuẩn trong đất thường là", options: ["sinh vật sản xuất", "sinh vật tiêu thụ", "sinh vật phân giải", "vật săn mồi"], answer: 2 },
      { q: "Hệ sinh thái nào là hệ sinh thái nhân tạo?", options: ["Rừng mưa nhiệt đới", "Rạn san hô", "Đồng ruộng", "Sa mạc"], answer: 2 },
      { q: "Trong chuỗi: Lúa → Châu chấu → Ếch → Rắn, sinh vật tiêu thụ bậc 2 là", options: ["lúa", "châu chấu", "ếch", "rắn"], answer: 2 },
    ],
    tf: [
      { q: "Chuỗi thức ăn thường bắt đầu bằng sinh vật sản xuất.", answer: true },
      { q: "Năng lượng tăng dần qua mỗi bậc dinh dưỡng.", answer: false },
      { q: "Ao nuôi cá là một hệ sinh thái nhân tạo.", answer: true },
      { q: "Lưới thức ăn chỉ gồm một chuỗi thức ăn.", answer: false },
    ],
    fill: [
      { q: "Grass → rabbit → fox is a food ___.", vi: "Cỏ → thỏ → cáo là một chuỗi thức ăn.", answer: "chain" },
      { q: "Animals that eat other living things are ___.", vi: "Động vật ăn sinh vật khác là sinh vật tiêu thụ.", answer: "consumers" },
      { q: "A forest with its living and non-living things is an ___.", vi: "Một khu rừng cùng sinh vật và môi trường là một hệ sinh thái.", answer: "ecosystem" },
    ],
    essay: [
      { q: "Cho các sinh vật: cỏ, thỏ, châu chấu, ếch, rắn, đại bàng, vi khuẩn. Hãy viết 3 chuỗi thức ăn và chỉ ra sinh vật sản xuất.", answer: "Ví dụ: Cỏ → Thỏ → Đại bàng → Vi khuẩn; Cỏ → Châu chấu → Ếch → Rắn → Vi khuẩn; Cỏ → Thỏ → Rắn → Đại bàng → Vi khuẩn. Sinh vật sản xuất: cỏ." },
      { q: "Vì sao nói sinh vật phân giải có vai trò rất quan trọng trong hệ sinh thái?", answer: "Sinh vật phân giải (vi khuẩn, nấm) phân huỷ xác sinh vật, chất thải thành chất vô cơ trả lại môi trường cho cây xanh sử dụng → khép kín vòng tuần hoàn vật chất, làm sạch môi trường." },
    ],
  },

  // ============================ BÀI 45 ============================
  {
    id: "n8-45",
    theory: [
      {
        h: "Khái niệm sinh quyển",
        en: "The biosphere",
        points: [
          "**Sinh quyển** (biosphere) là toàn bộ sinh vật sống trên Trái Đất cùng với các nhân tố vô sinh của môi trường. Sinh quyển gồm các lớp đất, nước và không khí có sinh vật sinh sống.",
          "Sinh quyển là hệ sinh thái lớn nhất trên Trái Đất.",
        ],
      },
      {
        h: "Các khu sinh học chủ yếu",
        en: "Main biomes",
        points: ["Sinh quyển được chia thành nhiều **khu sinh học** (biomes) theo khí hậu, đặc điểm địa lí và sinh vật."],
        table: {
          head: ["Khu sinh học", "Đặc điểm khí hậu", "Sinh vật tiêu biểu"],
          rows: [
            ["**Rừng mưa nhiệt đới** (tropical rainforest)", "Nóng, ẩm, mưa nhiều quanh năm", "Rất đa dạng: cây gỗ lớn nhiều tầng, khỉ, vẹt…"],
            ["**Hoang mạc** (desert)", "Rất khô, nóng ban ngày, lạnh ban đêm", "Xương rồng, lạc đà, bò sát"],
            ["**Thảo nguyên** (grassland)", "Khô, có mùa mưa ngắn", "Cỏ, ngựa vằn, sư tử"],
            ["Rừng lá rộng ôn đới", "Bốn mùa rõ rệt", "Cây sồi, phong; hươu, gấu"],
            ["Rừng lá kim phương bắc (taiga)", "Lạnh, mùa đông dài", "Thông, vân sam; nai sừng tấm"],
            ["Đồng rêu đới lạnh (tundra)", "Rất lạnh, đất đóng băng", "Rêu, địa y; tuần lộc, cáo bắc cực"],
            ["Khu sinh học nước ngọt", "Sông, suối, hồ, ao", "Cá, tôm, thực vật thuỷ sinh"],
            ["Khu sinh học biển", "Vùng ven bờ, vùng khơi", "Rạn san hô (coral reef), cá, rong biển"],
          ],
        },
      },
    ],
    remember: [
      "Sinh quyển: toàn bộ sinh vật và môi trường sống của chúng trên Trái Đất.",
      "Các khu sinh học trên cạn, nước ngọt và biển có khí hậu và sinh vật khác nhau.",
      "Rừng mưa nhiệt đới có độ đa dạng sinh học cao nhất trên cạn.",
    ],
    sentences: [
      { en: "The biosphere includes all living things on Earth.", vi: "Sinh quyển bao gồm mọi sinh vật trên Trái Đất." },
      { en: "A desert is very dry.", vi: "Hoang mạc rất khô." },
      { en: "Coral reefs are home to many sea animals.", vi: "Rạn san hô là nhà của nhiều loài động vật biển." },
    ],
    mcq: [
      { q: "Hệ sinh thái lớn nhất trên Trái Đất là", options: ["rừng mưa nhiệt đới", "đại dương", "sinh quyển", "hoang mạc"], answer: 2 },
      { q: "Khu sinh học có khí hậu nóng, ẩm, mưa nhiều quanh năm là", options: ["hoang mạc", "rừng mưa nhiệt đới", "đồng rêu đới lạnh", "thảo nguyên"], answer: 1 },
      { q: "Xương rồng, lạc đà là sinh vật tiêu biểu của", options: ["hoang mạc", "rừng lá kim", "đồng rêu", "rạn san hô"], answer: 0 },
      { q: "Rạn san hô thuộc khu sinh học", options: ["nước ngọt", "biển", "trên cạn", "đồng rêu"], answer: 1 },
    ],
    tf: [
      { q: "Sinh quyển chỉ gồm các sinh vật sống trên cạn.", answer: false },
      { q: "Ở đồng rêu đới lạnh, đất thường bị đóng băng.", answer: true },
      { q: "Rừng mưa nhiệt đới có độ đa dạng sinh học rất cao.", answer: true },
      { q: "Hoang mạc có lượng mưa lớn quanh năm.", answer: false },
    ],
    fill: [
      { q: "All the ecosystems on Earth make up the ___.", vi: "Tất cả hệ sinh thái trên Trái Đất tạo thành sinh quyển.", answer: "biosphere" },
      { q: "A large area with a similar climate and living things is a ___.", vi: "Một vùng rộng có khí hậu và sinh vật giống nhau là một khu sinh học.", answer: "biome" },
      { q: "Zebras and lions live in the ___.", vi: "Ngựa vằn và sư tử sống ở thảo nguyên.", answer: "grassland" },
    ],
    essay: [
      { q: "Nêu đặc điểm khí hậu và sinh vật của khu sinh học rừng mưa nhiệt đới. Việt Nam có kiểu rừng này không?", answer: "Khí hậu nóng, ẩm, mưa nhiều quanh năm; thực vật rậm rạp nhiều tầng, động vật rất đa dạng (khỉ, vượn, chim, côn trùng…). Việt Nam có rừng mưa nhiệt đới, vd vườn quốc gia Cúc Phương, Cát Tiên." },
      { q: "Vì sao sinh vật ở hoang mạc thường có lá biến thành gai hoặc thân mọng nước?", answer: "Hoang mạc rất khô, thiếu nước. Lá biến thành gai giúp giảm thoát hơi nước; thân mọng nước giúp dự trữ nước → thích nghi với môi trường khô hạn." },
    ],
  },

  // ============================ BÀI 46 ============================
  {
    id: "n8-46",
    theory: [
      {
        h: "Khái niệm cân bằng tự nhiên",
        en: "The balance of nature",
        points: [
          "**Cân bằng tự nhiên** (balance of nature) là trạng thái ổn định tự nhiên của quần thể, quần xã, hệ sinh thái: số lượng cá thể của mỗi quần thể luôn dao động quanh một mức ổn định.",
          "Cơ chế: **khống chế sinh học** (biological control) – số lượng cá thể của loài này bị số lượng cá thể của loài khác kìm hãm (vd mèo – chuột, chim sâu – sâu).",
        ],
      },
      {
        h: "Nguyên nhân làm mất cân bằng tự nhiên",
        en: "What disturbs the balance",
        points: [
          "Nguyên nhân tự nhiên: thiên tai (bão, lũ, hạn hán, cháy rừng), dịch bệnh.",
          "Nguyên nhân do con người: **phá rừng** (deforestation), săn bắt quá mức, gây ô nhiễm môi trường, du nhập **loài ngoại lai xâm hại** (invasive species, vd ốc bươu vàng, cây mai dương), khai thác tài nguyên quá mức.",
        ],
      },
      {
        h: "Biện pháp bảo vệ, duy trì cân bằng tự nhiên",
        en: "Protecting the balance of nature",
        points: [
          "Bảo vệ, trồng rừng; xây dựng khu bảo tồn; cấm săn bắt động vật hoang dã; bảo vệ **loài chủ chốt** (keystone species).",
          "Kiểm soát loài ngoại lai; hạn chế ô nhiễm; sử dụng tài nguyên hợp lí; dùng thiên địch thay thuốc trừ sâu hoá học.",
        ],
      },
    ],
    remember: [
      "Cân bằng tự nhiên: số lượng cá thể dao động quanh mức ổn định nhờ khống chế sinh học.",
      "Con người là nguyên nhân chính làm mất cân bằng tự nhiên (phá rừng, săn bắt, ô nhiễm, loài ngoại lai).",
      "Trồng rừng, bảo tồn, dùng thiên địch giúp duy trì cân bằng tự nhiên.",
    ],
    sentences: [
      { en: "Cats keep the number of mice under control.", vi: "Mèo kìm hãm số lượng chuột." },
      { en: "Deforestation upsets the balance of nature.", vi: "Nạn phá rừng làm mất cân bằng tự nhiên." },
      { en: "Invasive species can harm local plants and animals.", vi: "Loài ngoại lai xâm hại có thể làm hại thực vật và động vật bản địa." },
    ],
    mcq: [
      { q: "Hiện tượng số lượng cá thể của loài này bị kìm hãm bởi loài khác gọi là", options: ["cạnh tranh", "khống chế sinh học", "cộng sinh", "di cư"], answer: 1 },
      { q: "Ốc bươu vàng ở Việt Nam là ví dụ về", options: ["loài ưu thế", "loài đặc trưng", "loài ngoại lai xâm hại", "loài chủ chốt"], answer: 2 },
      { q: "Hoạt động nào làm mất cân bằng tự nhiên?", options: ["Trồng rừng", "Phá rừng làm nương rẫy", "Xây khu bảo tồn", "Dùng thiên địch"], answer: 1 },
      { q: "Dùng ong mắt đỏ diệt sâu đục thân lúa là biện pháp", options: ["đấu tranh sinh học", "dùng thuốc hoá học", "đốt đồng", "săn bắt"], answer: 0 },
    ],
    tf: [
      { q: "Trong trạng thái cân bằng, số lượng cá thể của quần thể không bao giờ thay đổi.", answer: false },
      { q: "Săn bắt quá mức có thể làm mất cân bằng tự nhiên.", answer: true },
      { q: "Cháy rừng là một nguyên nhân làm mất cân bằng tự nhiên.", answer: true },
      { q: "Thả loài ngoại lai vào tự nhiên luôn có lợi.", answer: false },
    ],
    fill: [
      { q: "Cutting down too many trees is called ___.", vi: "Chặt quá nhiều cây gọi là nạn phá rừng.", answer: "deforestation" },
      { q: "Using natural enemies to control pests is biological ___.", vi: "Dùng thiên địch để kiểm soát sâu hại là đấu tranh sinh học.", answer: "control" },
      { q: "The golden apple snail is an ___ species in Viet Nam.", vi: "Ốc bươu vàng là loài ngoại lai xâm hại ở Việt Nam.", answer: "invasive" },
    ],
    essay: [
      { q: "Trong một khu rừng, nếu con người săn bắt hết hổ thì số lượng hươu, nai và cỏ sẽ thay đổi như thế nào?", answer: "Không còn hổ khống chế, hươu nai tăng nhanh → ăn nhiều cỏ, cây non → cỏ, cây non giảm mạnh → thiếu thức ăn, hươu nai chết nhiều, rừng bị suy thoái → mất cân bằng tự nhiên." },
      { q: "Nêu 4 biện pháp bảo vệ, duy trì cân bằng tự nhiên ở địa phương em.", answer: "Gợi ý: trồng và bảo vệ cây xanh, rừng; không săn bắt chim, thú hoang dã; không thả loài ngoại lai (ốc bươu vàng, cá dọn bể…); hạn chế thuốc trừ sâu, dùng thiên địch; phân loại, xử lí rác thải." },
    ],
  },

  // ============================ BÀI 47 ============================
  {
    id: "n8-47",
    theory: [
      {
        h: "Bảo vệ động vật hoang dã",
        en: "Protecting wildlife",
        points: [
          "**Động vật hoang dã** (wildlife) có vai trò quan trọng: duy trì cân bằng tự nhiên, đa dạng sinh học; cung cấp nguồn gen, dược liệu; có giá trị khoa học, du lịch.",
          "Nhiều loài đang là **loài có nguy cơ tuyệt chủng** (endangered species) do săn bắt, buôn bán trái phép và mất môi trường sống (vd tê tê, voi, hổ, rùa biển, voọc).",
          "Biện pháp: không săn bắt, mua bán, sử dụng sản phẩm từ động vật hoang dã; bảo vệ môi trường sống; xây dựng khu bảo tồn; cứu hộ động vật; **bảo tồn** (conservation).",
        ],
      },
      {
        h: "Ô nhiễm môi trường",
        en: "Pollution",
        points: [
          "**Ô nhiễm môi trường** (pollution) là sự thay đổi tính chất của môi trường, gây ảnh hưởng xấu đến con người và sinh vật.",
          "Nguyên nhân: khí thải từ nhà máy, xe cộ; rác thải sinh hoạt, rác thải nhựa; nước thải chưa xử lí; lạm dụng thuốc bảo vệ thực vật, phân bón hoá học; chất phóng xạ… (gọi chung là **chất gây ô nhiễm** – pollutants).",
          "Biện pháp hạn chế: xử lí rác thải, nước thải, khí thải; phân loại rác, **tái chế** (recycle); dùng năng lượng sạch (mặt trời, gió); trồng cây xanh; hạn chế đồ nhựa dùng một lần; dùng phương tiện công cộng, xe đạp.",
        ],
      },
      {
        h: "Biến đổi khí hậu và thích ứng",
        en: "Climate change and adaptation",
        points: [
          "**Biến đổi khí hậu** (climate change) là sự thay đổi của khí hậu trong thời gian dài, chủ yếu do con người thải nhiều **khí nhà kính** (greenhouse gases, vd CO₂, CH₄) làm Trái Đất nóng lên.",
          "Biểu hiện: nhiệt độ trung bình tăng, nước biển dâng, băng tan, thời tiết cực đoan (bão mạnh, hạn hán, lũ lụt, xâm nhập mặn).",
          "Thích ứng: trồng rừng ngập mặn, đê biển; chọn giống cây chịu hạn, chịu mặn; tiết kiệm điện, nước; giảm phát thải khí nhà kính.",
        ],
      },
    ],
    remember: [
      "Bảo vệ động vật hoang dã: không săn bắt, buôn bán; bảo vệ môi trường sống.",
      "Ô nhiễm do khí thải, rác thải, nước thải, hoá chất; hạn chế bằng xử lí, tái chế, năng lượng sạch.",
      "Biến đổi khí hậu do khí nhà kính; cần giảm phát thải và chủ động thích ứng.",
    ],
    sentences: [
      { en: "Many endangered species need our protection.", vi: "Nhiều loài có nguy cơ tuyệt chủng cần chúng ta bảo vệ." },
      { en: "We can reduce, reuse and recycle waste.", vi: "Chúng ta có thể giảm thiểu, tái sử dụng và tái chế rác thải." },
      { en: "Greenhouse gases cause global warming.", vi: "Khí nhà kính gây ra hiện tượng Trái Đất nóng lên." },
    ],
    mcq: [
      { q: "Khí nhà kính chủ yếu gây biến đổi khí hậu là", options: ["O₂", "N₂", "CO₂", "H₂"], answer: 2 },
      { q: "Việc làm nào góp phần giảm ô nhiễm môi trường?", options: ["Đốt rác thải nhựa", "Phân loại rác, tái chế", "Xả nước thải ra sông", "Dùng nhiều túi nilon"], answer: 1 },
      { q: "Tê tê, hổ, voi ở Việt Nam là những loài", options: ["ngoại lai", "có nguy cơ tuyệt chủng", "gây hại", "ưu thế"], answer: 1 },
      { q: "Biện pháp thích ứng với nước biển dâng ở vùng ven biển là", options: ["phá rừng ngập mặn", "trồng rừng ngập mặn", "khai thác cát bừa bãi", "san lấp kênh rạch"], answer: 1 },
    ],
    tf: [
      { q: "Ô nhiễm môi trường chỉ ảnh hưởng đến động vật, không ảnh hưởng đến con người.", answer: false },
      { q: "Sử dụng năng lượng mặt trời giúp giảm phát thải khí nhà kính.", answer: true },
      { q: "Mua bán sản phẩm từ động vật hoang dã là vi phạm pháp luật.", answer: true },
      { q: "Biến đổi khí hậu làm thời tiết ổn định hơn.", answer: false },
    ],
    fill: [
      { q: "Smoke from factories causes air ___.", vi: "Khói từ nhà máy gây ô nhiễm không khí.", answer: "pollution" },
      { q: "We should ___ plastic bottles.", vi: "Chúng ta nên tái chế chai nhựa.", answer: "recycle" },
      { q: "Rising temperature and sea levels are signs of climate ___.", vi: "Nhiệt độ và mực nước biển tăng là dấu hiệu của biến đổi khí hậu.", answer: "change" },
    ],
    essay: [
      { q: "Điều tra một vấn đề ô nhiễm môi trường ở địa phương em: nêu nguyên nhân, tác hại và đề xuất biện pháp.", answer: "Gợi ý: rác thải sinh hoạt vứt ra kênh rạch. Nguyên nhân: ý thức kém, thiếu thùng rác, chưa phân loại. Tác hại: nước bốc mùi, cá chết, muỗi phát triển, gây bệnh. Biện pháp: đặt thùng rác, phân loại rác, tổ chức nhặt rác, tuyên truyền, xử phạt." },
      { q: "Biến đổi khí hậu ảnh hưởng đến Việt Nam như thế nào? Em có thể làm gì để góp phần giảm biến đổi khí hậu?", answer: "Ảnh hưởng: nắng nóng kéo dài, bão lũ mạnh hơn, hạn hán, xâm nhập mặn ở đồng bằng sông Cửu Long, nước biển dâng. Em có thể: tiết kiệm điện, nước; đi xe đạp, đi bộ; trồng cây; hạn chế đồ nhựa; phân loại và tái chế rác." },
    ],
  },
];

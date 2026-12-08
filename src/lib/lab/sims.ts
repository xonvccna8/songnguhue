// Thí nghiệm ảo dựng sẵn: mô phỏng PhET (Đại học Colorado, miễn phí, giấy phép CC-BY) cho KHTN 8.
// Mỗi mô phỏng có nhiệm vụ song ngữ + từ vựng để HS vừa làm thí nghiệm vừa luyện tiếng Anh.
// Chạy trong iframe; giao diện mô phỏng đổi được Anh / Việt (phetUrl). Hàm thuần, có test trong tests/lab.test.ts
import type { Bi } from "@/lib/live/types";
import { fold } from "@/lib/curriculum";
import { netlogoUrl, phetSlug } from "@/lib/library/resources";

export type LabTopic = "life" | "matter" | "energy" | "earth";

export const LAB_TOPICS: Record<LabTopic, { vi: string; en: string; color: string; soft: string }> = {
  life: { vi: "Vật sống", en: "Living things", color: "#178A47", soft: "#E1F5E8" },
  matter: { vi: "Chất và sự biến đổi", en: "Matter and change", color: "#0C8C9C", soft: "#DDF4F6" },
  energy: { vi: "Năng lượng và sự biến đổi", en: "Energy and change", color: "#C99A1F", soft: "#FFF4D6" },
  earth: { vi: "Trái Đất và bầu trời", en: "Earth and sky", color: "#7A4CC2", soft: "#F0E9FB" },
};

export interface LabSim {
  /** Mã PhET (vd "neuron") — hoặc mã riêng khi dùng `url` (NetLogo, Learn.Genetics) */
  slug: string;
  /** Mô phỏng không phải PhET: link chạy trực tiếp (không đổi Anh/Việt được) */
  url?: string;
  source?: "phet" | "netlogo" | "utah";
  title: Bi;
  grades: number[];
  topic: LabTopic;
  about: Bi;
  tasks: Bi[];
  vocab: { en: string; vi: string }[];
}

export const LAB_SIMS: LabSim[] = [
  // ---------- Vật sống ----------
  {
    slug: "natural-selection",
    title: { en: "Natural Selection", vi: "Chọn lọc tự nhiên" },
    grades: [8],
    topic: "life",
    about: { en: "Watch a rabbit population change over many generations.", vi: "Quan sát quần thể thỏ thay đổi qua nhiều thế hệ." },
    tasks: [
      { en: "Add a mate, then add wolves. Which fur colour survives better in the snow?", vi: "Thêm bạn tình rồi thêm sói. Màu lông nào sống sót tốt hơn trên tuyết?" },
      { en: "Change the environment to the equator. What happens to the brown rabbits?", vi: "Đổi môi trường sang xích đạo. Thỏ lông nâu thay đổi thế nào?" },
      { en: "Complete: “Rabbits with ___ fur survive because ___.”", vi: "Hoàn thành câu: “Thỏ lông ___ sống sót vì ___.”" },
    ],
    vocab: [
      { en: "population", vi: "quần thể" },
      { en: "generation", vi: "thế hệ" },
      { en: "mutation", vi: "đột biến" },
      { en: "natural selection", vi: "chọn lọc tự nhiên" },
    ],
  },
  {
    slug: "neuron",
    title: { en: "Neuron", vi: "Tế bào thần kinh" },
    grades: [8],
    topic: "life",
    about: { en: "Stimulate a neuron and watch the signal travel.", vi: "Kích thích nơron và quan sát xung thần kinh lan truyền." },
    tasks: [
      { en: "Press “Stimulate Neuron”. Which way does the signal move?", vi: "Bấm “Stimulate Neuron”. Tín hiệu đi theo chiều nào?" },
      { en: "Turn on “Show Charges”. What changes on the membrane?", vi: "Bật “Show Charges”. Điện tích trên màng thay đổi thế nào?" },
      { en: "Say in English: “A neuron sends ___ signals.”", vi: "Nói bằng tiếng Anh: “A neuron sends ___ signals.”" },
    ],
    vocab: [
      { en: "neuron", vi: "nơron (tế bào thần kinh)" },
      { en: "signal", vi: "tín hiệu" },
      { en: "membrane", vi: "màng tế bào" },
      { en: "stimulus", vi: "kích thích" },
    ],
  },
  {
    slug: "color-vision",
    title: { en: "Color Vision", vi: "Mắt nhìn màu sắc" },
    grades: [8],
    topic: "life",
    about: { en: "Mix red, green and blue light and see what the eye sees.", vi: "Trộn ánh sáng đỏ, lục, lam và xem mắt nhìn thấy màu gì." },
    tasks: [
      { en: "Turn on red and green light fully. What colour do you see?", vi: "Bật hết ánh sáng đỏ và lục. Em thấy màu gì?" },
      { en: "Make white light. Which lights did you use?", vi: "Tạo ánh sáng trắng. Em đã dùng những đèn nào?" },
      { en: "Explain: “The eye sees ___ when ___.”", vi: "Giải thích: “Mắt thấy màu ___ khi ___.”" },
    ],
    vocab: [
      { en: "eye", vi: "mắt" },
      { en: "light", vi: "ánh sáng" },
      { en: "colour", vi: "màu sắc" },
      { en: "filter", vi: "kính lọc" },
    ],
  },
  {
    slug: "diffusion",
    title: { en: "Diffusion", vi: "Sự khuếch tán" },
    grades: [8],
    topic: "life",
    about: { en: "See how particles spread from high to low concentration — like gases in leaves and lungs.", vi: "Xem các hạt lan từ nơi nồng độ cao đến nơi thấp — như khí trao đổi ở lá và phổi." },
    tasks: [
      { en: "Put particles on the left only, then remove the divider. What happens?", vi: "Chỉ cho hạt vào bên trái rồi bỏ vách ngăn. Điều gì xảy ra?" },
      { en: "Raise the temperature. Is diffusion faster or slower?", vi: "Tăng nhiệt độ. Khuếch tán nhanh hơn hay chậm hơn?" },
      { en: "Connect: how does oxygen enter a leaf or the blood?", vi: "Liên hệ: khí oxygen đi vào lá hoặc máu bằng cách nào?" },
    ],
    vocab: [
      { en: "diffusion", vi: "khuếch tán" },
      { en: "particle", vi: "hạt" },
      { en: "concentration", vi: "nồng độ" },
      { en: "temperature", vi: "nhiệt độ" },
    ],
  },
  // ---------- KHTN 8 · Sinh học cơ thể người (PhET) ----------
  {
    slug: "gases-intro",
    title: { en: "Gases Intro", vi: "Thể tích và áp suất – mô hình cơ chế thở" },
    grades: [8],
    topic: "life",
    about: { en: "Make the box bigger or smaller and watch the pressure — just like your chest when you breathe.", vi: "Làm hộp to ra hay nhỏ lại và xem áp suất thay đổi — giống lồng ngực khi em thở." },
    tasks: [
      { en: "Open “Laws”. Pump in some gas, keep the temperature constant, then make the box wider. What happens to the pressure?", vi: "Mở “Laws”, bơm khí vào, giữ nhiệt độ không đổi rồi kéo rộng hộp. Áp suất thay đổi thế nào?" },
      { en: "Link: when the diaphragm moves down, the chest gets bigger, the pressure inside goes ___, so air moves ___.", vi: "Liên hệ: khi cơ hoành hạ xuống, lồng ngực rộng ra, áp suất bên trong ___, nên không khí đi ___." },
      { en: "Say: “When I breathe in, my chest gets bigger.”", vi: "Nói: “When I breathe in, my chest gets bigger.”" },
    ],
    vocab: [
      { en: "breathe in", vi: "hít vào" },
      { en: "diaphragm", vi: "cơ hoành" },
      { en: "pressure", vi: "áp suất" },
      { en: "volume", vi: "thể tích" },
    ],
  },
  {
    slug: "membrane-transport",
    title: { en: "Membrane Transport", vi: "Vận chuyển các chất qua màng tế bào" },
    grades: [8],
    topic: "life",
    about: { en: "See how particles cross the cell membrane through channels and pumps (extension).", vi: "Xem các chất đi qua màng tế bào nhờ kênh và bơm (mở rộng — liên hệ hấp thụ ở ruột, lọc ở thận)." },
    tasks: [
      { en: "Add particles outside the cell. Add a channel. Which way do the particles move?", vi: "Thêm chất ở ngoài tế bào, thêm kênh. Các chất đi theo chiều nào?" },
      { en: "Remove the channel. Can the particles still get in?", vi: "Bỏ kênh đi. Chất còn đi vào được không?" },
      { en: "Link: the small intestine absorbs nutrients and the kidneys take back useful substances in a similar way.", vi: "Liên hệ: ruột non hấp thụ chất dinh dưỡng, thận hấp thụ lại chất có ích theo cách tương tự." },
    ],
    vocab: [
      { en: "cell membrane", vi: "màng tế bào" },
      { en: "channel", vi: "kênh" },
      { en: "absorb", vi: "hấp thụ" },
    ],
  },
  {
    slug: "geometric-optics",
    title: { en: "Geometric Optics", vi: "Thấu kính và ảnh – mắt nhìn vật thế nào" },
    grades: [8],
    topic: "life",
    about: { en: "A lens makes an image on a screen — like the eye's lens makes an image on the retina.", vi: "Thấu kính tạo ảnh trên màn — giống thể thuỷ tinh của mắt tạo ảnh trên màng lưới." },
    tasks: [
      { en: "Use a convex lens. Move the object. When is the image sharp on the screen? Is it upside down?", vi: "Dùng thấu kính hội tụ, di chuyển vật. Khi nào ảnh rõ trên màn? Ảnh có bị ngược không?" },
      { en: "Make the lens fatter (more curved). Where does the image form now?", vi: "Làm thấu kính phồng hơn. Ảnh hiện ra ở đâu?" },
      { en: "Link: in short-sighted eyes the image forms in front of the retina. Which lens helps?", vi: "Liên hệ: mắt cận thị có ảnh hiện trước màng lưới. Cần đeo kính loại gì?" },
    ],
    vocab: [
      { en: "lens", vi: "thấu kính" },
      { en: "retina", vi: "màng lưới" },
      { en: "image", vi: "ảnh" },
      { en: "short-sightedness", vi: "tật cận thị" },
    ],
  },
  {
    slug: "sound-waves",
    title: { en: "Sound Waves", vi: "Sóng âm – tai nghe âm thanh thế nào" },
    grades: [8],
    topic: "life",
    about: { en: "See and hear sound waves; change how high and how loud the sound is.", vi: "Nhìn và nghe sóng âm; đổi độ cao, độ to của âm." },
    tasks: [
      { en: "Turn on “Play sound”. Increase the frequency. Is the sound higher or lower?", vi: "Bật “Play sound”, tăng tần số. Âm cao hơn hay trầm hơn?" },
      { en: "Increase the amplitude. What changes?", vi: "Tăng biên độ. Điều gì thay đổi?" },
      { en: "Link: sound waves make the eardrum vibrate. Why can very loud sounds damage the ear?", vi: "Liên hệ: sóng âm làm màng nhĩ rung. Vì sao âm quá to có hại cho tai?" },
    ],
    vocab: [
      { en: "eardrum", vi: "màng nhĩ" },
      { en: "vibrate", vi: "rung, dao động" },
      { en: "loud", vi: "to" },
    ],
  },
  {
    slug: "mouse-party",
    url: "https://learn.genetics.utah.edu/content/addiction/mouse/",
    source: "utah",
    title: { en: "Mouse Party", vi: "Chất gây nghiện tác động lên não" },
    grades: [8],
    topic: "life",
    about: { en: "Visit mice on different drugs and see how each drug changes the signals between neurons.", vi: "Xem mỗi chất gây nghiện làm thay đổi tín hiệu giữa các nơron như thế nào (Learn.Genetics – ĐH Utah)." },
    tasks: [
      { en: "Choose the mouse on nicotine. How does nicotine change the signal between neurons?", vi: "Chọn chú chuột dùng nicotine (thuốc lá). Nicotine làm thay đổi tín hiệu giữa các nơron thế nào?" },
      { en: "Choose the mouse on alcohol. What does alcohol do to the brain?", vi: "Chọn chú chuột dùng rượu. Rượu tác động lên não ra sao?" },
      { en: "Say: “Drugs change the way neurons send signals.”", vi: "Nói: “Drugs change the way neurons send signals.”" },
    ],
    vocab: [
      { en: "addiction", vi: "sự nghiện" },
      { en: "neuron", vi: "nơron" },
      { en: "signal", vi: "tín hiệu" },
    ],
  },
  {
    slug: "nl-virus",
    url: netlogoUrl("Biology/Virus"),
    source: "netlogo",
    title: { en: "Virus", vi: "Virus lây lan và miễn dịch" },
    grades: [8],
    topic: "life",
    about: { en: "Watch a virus spread in a population. Some people get sick, some recover and become immune.", vi: "Xem virus lây trong một nhóm người: người bệnh, người khỏi bệnh và có miễn dịch." },
    tasks: [
      { en: "Click setup, then go. Watch the graph: sick, immune and healthy. What happens over time?", vi: "Bấm setup rồi go. Xem đồ thị người bệnh, có miễn dịch, khoẻ mạnh thay đổi thế nào." },
      { en: "Lower “infectiousness” (like wearing masks, washing hands). What changes?", vi: "Giảm “infectiousness” (như đeo khẩu trang, rửa tay). Điều gì thay đổi?" },
      { en: "Explain: why does having many immune people slow the virus down?", vi: "Giải thích: vì sao khi nhiều người có miễn dịch thì dịch lây chậm lại?" },
    ],
    vocab: [
      { en: "virus", vi: "virus" },
      { en: "immunity", vi: "miễn dịch" },
      { en: "infection", vi: "sự nhiễm bệnh" },
    ],
  },
  {
    slug: "nl-virus-network",
    url: netlogoUrl("Networks/Virus on a Network"),
    source: "netlogo",
    title: { en: "Virus on a Network", vi: "Dịch lây qua tiếp xúc – vì sao cần vaccine" },
    grades: [8],
    topic: "life",
    about: { en: "A virus spreads through people's contacts. Try fewer contacts and more resistance (like a vaccine).", vi: "Virus lây qua các mối tiếp xúc. Thử giảm tiếp xúc và tăng khả năng kháng bệnh (như tiêm vaccine)." },
    tasks: [
      { en: "Click setup, then go. How many people get infected?", vi: "Bấm setup rồi go. Bao nhiêu người bị nhiễm?" },
      { en: "Increase “gain-resistance-chance” (like vaccination). Run again. Compare.", vi: "Tăng “gain-resistance-chance” (giống tiêm vaccine), chạy lại và so sánh." },
      { en: "Lower “average-node-degree” (fewer contacts). What happens?", vi: "Giảm “average-node-degree” (ít tiếp xúc hơn). Điều gì xảy ra?" },
    ],
    vocab: [
      { en: "vaccine", vi: "vaccine" },
      { en: "spread", vi: "lây lan" },
      { en: "resistant", vi: "có khả năng kháng" },
    ],
  },
  // ---------- KHTN 8 · Sinh vật và môi trường (NetLogo) ----------
  {
    slug: "nl-bug-hunt",
    url: netlogoUrl("Biology/Evolution/Bug Hunt Camouflage"),
    source: "netlogo",
    title: { en: "Bug Hunt Camouflage", vi: "Săn bọ – màu ngụy trang hợp với môi trường" },
    grades: [8],
    topic: "life",
    about: { en: "You are a bird! Catch the bugs you can see. Watch the bugs' colours change over generations.", vi: "Em là con chim! Bắt những con bọ em nhìn thấy. Xem màu của bọ thay đổi qua các thế hệ." },
    tasks: [
      { en: "Click setup, then go. Click on bugs to catch them for one minute.", vi: "Bấm setup rồi go. Bấm vào bọ để bắt trong một phút." },
      { en: "Which bug colours are left? Why?", vi: "Còn lại những con bọ màu gì? Vì sao?" },
      { en: "Link: the predator is a biotic factor. How does it affect the bug population?", vi: "Liên hệ: kẻ săn mồi là nhân tố hữu sinh. Nó ảnh hưởng thế nào tới quần thể bọ?" },
    ],
    vocab: [
      { en: "camouflage", vi: "ngụy trang" },
      { en: "predator", vi: "sinh vật săn mồi" },
      { en: "biotic factor", vi: "nhân tố hữu sinh" },
    ],
  },
  {
    slug: "nl-birth-rates",
    url: netlogoUrl("Biology/Simple Birth Rates"),
    source: "netlogo",
    title: { en: "Simple Birth Rates", vi: "Tỉ lệ sinh và số lượng quần thể" },
    grades: [8],
    topic: "life",
    about: { en: "Two populations share one place. Change their birth rates and see which one grows.", vi: "Hai quần thể sống chung một nơi. Đổi tỉ lệ sinh và xem quần thể nào tăng." },
    tasks: [
      { en: "Click setup, then go. Watch the red and blue populations.", vi: "Bấm setup rồi go. Theo dõi quần thể đỏ và xanh." },
      { en: "Give the red population a slightly higher fertility. What happens after a long time?", vi: "Cho quần thể đỏ tỉ lệ sinh cao hơn một chút. Lâu dần điều gì xảy ra?" },
      { en: "Say: “The population with more births grows faster.”", vi: "Nói: “The population with more births grows faster.”" },
    ],
    vocab: [
      { en: "population", vi: "quần thể" },
      { en: "birth rate", vi: "tỉ lệ sinh" },
      { en: "population size", vi: "số lượng cá thể" },
    ],
  },
  {
    slug: "nl-wolf-sheep",
    url: netlogoUrl("Biology/Wolf Sheep Predation"),
    source: "netlogo",
    title: { en: "Wolf Sheep Predation", vi: "Sói – cừu – cỏ: vật săn mồi và con mồi" },
    grades: [8],
    topic: "life",
    about: { en: "Wolves eat sheep, sheep eat grass. Watch the numbers go up and down in the community.", vi: "Sói ăn cừu, cừu ăn cỏ. Xem số lượng mỗi loài tăng giảm trong quần xã." },
    tasks: [
      { en: "Choose “sheep-wolves-grass”. Click setup, then go. Describe the graph of wolves and sheep.", vi: "Chọn “sheep-wolves-grass”, bấm setup rồi go. Mô tả đồ thị số sói và cừu." },
      { en: "Set the number of wolves to 0. What happens to the sheep and the grass?", vi: "Cho số sói bằng 0. Cừu và cỏ thay đổi thế nào?" },
      { en: "Explain how predators help keep the balance of nature.", vi: "Giải thích vì sao vật săn mồi giúp giữ cân bằng tự nhiên." },
    ],
    vocab: [
      { en: "predator", vi: "sinh vật săn mồi" },
      { en: "prey", vi: "con mồi" },
      { en: "balance of nature", vi: "cân bằng tự nhiên" },
    ],
  },
  {
    slug: "nl-rabbits",
    url: netlogoUrl("Biology/Rabbits Grass Weeds"),
    source: "netlogo",
    title: { en: "Rabbits Grass Weeds", vi: "Thỏ – cỏ – cỏ dại: chuỗi thức ăn" },
    grades: [8],
    topic: "life",
    about: { en: "Rabbits eat grass and weeds. Change how fast the plants grow and watch the food chain.", vi: "Thỏ ăn cỏ và cỏ dại. Đổi tốc độ cây mọc và theo dõi chuỗi thức ăn." },
    tasks: [
      { en: "Click setup, then go. How do the rabbits and the grass change together?", vi: "Bấm setup rồi go. Thỏ và cỏ cùng thay đổi thế nào?" },
      { en: "Increase “grass-grow-rate”. What happens to the rabbits?", vi: "Tăng “grass-grow-rate”. Số thỏ thay đổi ra sao?" },
      { en: "Draw the food chain: sun → ___ → ___.", vi: "Vẽ chuỗi thức ăn: Mặt Trời → ___ → ___." },
    ],
    vocab: [
      { en: "food chain", vi: "chuỗi thức ăn" },
      { en: "producer", vi: "sinh vật sản xuất" },
      { en: "consumer", vi: "sinh vật tiêu thụ" },
    ],
  },
  {
    slug: "nl-fire",
    url: netlogoUrl("Earth Science/Fire"),
    source: "netlogo",
    title: { en: "Fire", vi: "Cháy rừng và mật độ cây" },
    grades: [8],
    topic: "earth",
    about: { en: "A fire starts on one side of a forest. How much of the forest burns?", vi: "Lửa bắt đầu từ một phía của khu rừng. Bao nhiêu phần rừng bị cháy?" },
    tasks: [
      { en: "Set density to 55%, click setup, then go. How much burns?", vi: "Đặt mật độ 55%, bấm setup rồi go. Bao nhiêu phần rừng bị cháy?" },
      { en: "Try 60% and 65%. What do you notice?", vi: "Thử 60% và 65%. Em thấy điều gì?" },
      { en: "Suggest two ways people can prevent forest fires.", vi: "Đề xuất hai cách con người phòng chống cháy rừng." },
    ],
    vocab: [
      { en: "forest fire", vi: "cháy rừng" },
      { en: "density", vi: "mật độ" },
      { en: "prevent", vi: "phòng tránh" },
    ],
  },
  {
    slug: "nl-daisyworld",
    url: netlogoUrl("Biology/Daisyworld"),
    source: "netlogo",
    title: { en: "Daisyworld", vi: "Thế giới hoa cúc – sinh vật điều hoà khí hậu" },
    grades: [8],
    topic: "earth",
    about: { en: "White and black daisies change how much sunlight the planet keeps. Can living things keep the temperature stable?", vi: "Cúc trắng và cúc đen làm thay đổi lượng ánh sáng hành tinh giữ lại. Sinh vật có giữ được nhiệt độ ổn định không?" },
    tasks: [
      { en: "Click setup, then go. Watch the white and black daisies and the temperature.", vi: "Bấm setup rồi go. Theo dõi cúc trắng, cúc đen và nhiệt độ." },
      { en: "Make the sun brighter. Which daisies grow more? What happens to the temperature?", vi: "Làm Mặt Trời sáng hơn. Loại cúc nào phát triển? Nhiệt độ thay đổi ra sao?" },
      { en: "Link: the biosphere and the climate affect each other.", vi: "Liên hệ: sinh quyển và khí hậu ảnh hưởng lẫn nhau." },
    ],
    vocab: [
      { en: "biosphere", vi: "sinh quyển" },
      { en: "climate", vi: "khí hậu" },
      { en: "temperature", vi: "nhiệt độ" },
    ],
  },
  {
    slug: "nl-climate",
    url: netlogoUrl("Earth Science/Climate Change"),
    source: "netlogo",
    title: { en: "Climate Change (model)", vi: "Mô hình biến đổi khí hậu" },
    grades: [8],
    topic: "earth",
    about: { en: "Sunlight comes in, heat goes out. Add CO₂ and clouds and watch the Earth's temperature.", vi: "Ánh sáng chiếu vào, nhiệt toả ra. Thêm CO₂, thêm mây và theo dõi nhiệt độ Trái Đất." },
    tasks: [
      { en: "Click setup, then go. Wait until the temperature is steady.", vi: "Bấm setup rồi go. Chờ đến khi nhiệt độ ổn định." },
      { en: "Click “add CO₂” several times. What happens to the temperature?", vi: "Bấm “add CO₂” vài lần. Nhiệt độ thay đổi thế nào?" },
      { en: "Suggest ways to reduce CO₂ at your school.", vi: "Đề xuất cách giảm CO₂ ở trường em." },
    ],
    vocab: [
      { en: "carbon dioxide", vi: "carbon dioxide" },
      { en: "global warming", vi: "sự nóng lên toàn cầu" },
      { en: "climate change", vi: "biến đổi khí hậu" },
    ],
  },
  {
    slug: "greenhouse-effect",
    title: { en: "Greenhouse Effect", vi: "Hiệu ứng nhà kính" },
    grades: [8],
    topic: "earth",
    about: { en: "Add greenhouse gases to the air and watch the Earth's temperature.", vi: "Thêm khí nhà kính vào khí quyển và theo dõi nhiệt độ Trái Đất." },
    tasks: [
      { en: "Start the sun. Wait until the temperature is steady. Write it down.", vi: "Bật Mặt Trời, chờ nhiệt độ ổn định và ghi lại." },
      { en: "Increase the greenhouse gas concentration. What happens to the temperature?", vi: "Tăng nồng độ khí nhà kính. Nhiệt độ thay đổi ra sao?" },
      { en: "Compare the “Ice Age” and “Today” settings.", vi: "So sánh thời kì băng hà và ngày nay." },
    ],
    vocab: [
      { en: "greenhouse gas", vi: "khí nhà kính" },
      { en: "atmosphere", vi: "khí quyển" },
      { en: "infrared", vi: "tia hồng ngoại" },
    ],
  },
  {
    slug: "molecules-and-light",
    title: { en: "Molecules and Light", vi: "Phân tử và ánh sáng – vì sao CO₂ giữ nhiệt" },
    grades: [8],
    topic: "earth",
    about: { en: "Shine different kinds of light on molecules. Which ones absorb infrared (heat)?", vi: "Chiếu các loại ánh sáng vào phân tử. Phân tử nào hấp thụ tia hồng ngoại (nhiệt)?" },
    tasks: [
      { en: "Choose infrared light and CO₂. What does the molecule do?", vi: "Chọn tia hồng ngoại và CO₂. Phân tử phản ứng thế nào?" },
      { en: "Try N₂ and O₂ with infrared. Compare with CO₂ and H₂O.", vi: "Thử N₂ và O₂ với tia hồng ngoại. So sánh với CO₂ và H₂O." },
      { en: "Explain why CO₂ is called a greenhouse gas.", vi: "Giải thích vì sao CO₂ được gọi là khí nhà kính." },
    ],
    vocab: [
      { en: "molecule", vi: "phân tử" },
      { en: "absorb", vi: "hấp thụ" },
      { en: "infrared", vi: "tia hồng ngoại" },
    ],
  },
  // ---------- Chất ----------
  {
    slug: "balancing-chemical-equations",
    title: { en: "Balancing Chemical Equations", vi: "Cân bằng phương trình hoá học" },
    grades: [8],
    topic: "matter",
    about: { en: "Balance equations so atoms on both sides are equal.", vi: "Cân bằng để số nguyên tử hai vế bằng nhau." },
    tasks: [
      { en: "Balance “Make Ammonia”. What coefficients did you use?", vi: "Cân bằng phản ứng tạo ammonia. Em dùng hệ số nào?" },
      { en: "Use the bar chart to check atoms on each side.", vi: "Dùng biểu đồ cột để kiểm tra số nguyên tử mỗi vế." },
      { en: "Play the game, level 1. Write your score.", vi: "Chơi trò chơi mức 1. Ghi lại điểm của em." },
    ],
    vocab: [
      { en: "reactant", vi: "chất tham gia" },
      { en: "product", vi: "sản phẩm" },
      { en: "coefficient", vi: "hệ số" },
      { en: "balanced", vi: "cân bằng" },
    ],
  },
  {
    slug: "ph-scale-basics",
    title: { en: "pH Scale: Basics", vi: "Thang pH" },
    grades: [8],
    topic: "matter",
    about: { en: "Test everyday liquids to see if they are acidic or basic.", vi: "Đo pH của các chất lỏng quen thuộc: acid hay base?" },
    tasks: [
      { en: "Test lemon juice and soap. Which one is acidic?", vi: "Đo nước chanh và xà phòng. Chất nào có tính acid?" },
      { en: "Add water to an acid. What happens to the pH?", vi: "Thêm nước vào acid. pH thay đổi thế nào?" },
      { en: "Say: “A pH below 7 means ___.”", vi: "Nói: “A pH below 7 means ___.”" },
    ],
    vocab: [
      { en: "acid", vi: "acid" },
      { en: "base", vi: "base" },
      { en: "neutral", vi: "trung tính" },
    ],
  },
  {
    slug: "concentration",
    title: { en: "Concentration", vi: "Nồng độ dung dịch" },
    grades: [8],
    topic: "matter",
    about: { en: "Add solute and water and measure the concentration.", vi: "Thêm chất tan, nước và đo nồng độ dung dịch." },
    tasks: [
      { en: "Add solute. Does the concentration go up or down?", vi: "Thêm chất tan. Nồng độ tăng hay giảm?" },
      { en: "Add water. What happens to the colour?", vi: "Thêm nước. Màu dung dịch thay đổi thế nào?" },
      { en: "When does the solution become saturated?", vi: "Khi nào dung dịch bão hoà?" },
    ],
    vocab: [
      { en: "solution", vi: "dung dịch" },
      { en: "solute", vi: "chất tan" },
      { en: "saturated", vi: "bão hoà" },
    ],
  },
  // ---------- Năng lượng ----------
  {
    slug: "under-pressure",
    title: { en: "Under Pressure", vi: "Áp suất chất lỏng" },
    grades: [8],
    topic: "energy",
    about: { en: "Measure pressure at different depths in water.", vi: "Đo áp suất ở các độ sâu khác nhau trong nước." },
    tasks: [
      { en: "Measure pressure near the top and at the bottom. Compare.", vi: "Đo áp suất gần mặt nước và ở đáy. So sánh." },
      { en: "Change the fluid density. What happens to the pressure?", vi: "Đổi khối lượng riêng chất lỏng. Áp suất thay đổi thế nào?" },
    ],
    vocab: [
      { en: "pressure", vi: "áp suất" },
      { en: "depth", vi: "độ sâu" },
      { en: "fluid", vi: "chất lỏng" },
    ],
  },
  {
    slug: "density",
    title: { en: "Density", vi: "Khối lượng riêng" },
    grades: [8],
    topic: "energy",
    about: { en: "Find out why some blocks float and others sink.", vi: "Tìm hiểu vì sao có khối nổi, có khối chìm." },
    tasks: [
      { en: "Put the wood and the brick in water. Which one floats?", vi: "Thả gỗ và gạch vào nước. Khối nào nổi?" },
      { en: "Measure mass and volume. Calculate density = mass ÷ volume.", vi: "Đo khối lượng và thể tích. Tính khối lượng riêng = khối lượng ÷ thể tích." },
    ],
    vocab: [
      { en: "density", vi: "khối lượng riêng" },
      { en: "mass", vi: "khối lượng" },
      { en: "volume", vi: "thể tích" },
      { en: "float", vi: "nổi" },
    ],
  },
  {
    slug: "circuit-construction-kit-dc",
    title: { en: "Circuit Construction Kit: DC", vi: "Lắp mạch điện một chiều" },
    grades: [8],
    topic: "energy",
    about: { en: "Build circuits with batteries, bulbs and switches.", vi: "Lắp mạch với pin, bóng đèn và công tắc." },
    tasks: [
      { en: "Build a circuit with one battery and one bulb. Does it light?", vi: "Lắp mạch gồm 1 pin, 1 bóng đèn. Đèn có sáng không?" },
      { en: "Add a switch and open it. What happens?", vi: "Thêm công tắc và mở công tắc. Điều gì xảy ra?" },
      { en: "Use the ammeter to measure the current.", vi: "Dùng ampe kế đo cường độ dòng điện." },
    ],
    vocab: [
      { en: "circuit", vi: "mạch điện" },
      { en: "battery", vi: "pin" },
      { en: "switch", vi: "công tắc" },
      { en: "current", vi: "dòng điện" },
    ],
  },
];

/** Link chạy một mô phỏng: PhET theo ngôn ngữ chọn; nguồn khác chạy đúng link */
export const simLaunchUrl = (s: LabSim, locale: "en" | "vi" = "en") => s.url ?? `https://phet.colorado.edu/sims/html/${s.slug}/latest/${s.slug}_all.html?locale=${locale}`;

/** Học liệu (link) trùng với một mô phỏng dựng sẵn → không hiện lặp trong Phòng thí nghiệm ảo */
export const isBuiltInSim = (url: string) => {
  const slug = phetSlug(url);
  return LAB_SIMS.some((s) => (slug && !s.url && s.slug === slug) || (s.url && s.url === url));
};

/** Ghi công nguồn hiển thị */
export const SIM_SOURCE: Record<NonNullable<LabSim["source"]>, string> = {
  phet: "PhET – ĐH Colorado",
  netlogo: "NetLogo Web – ĐH Northwestern",
  utah: "Learn.Genetics – ĐH Utah",
};

/** Lọc theo khối, mạch và từ khoá (tiếng Việt/Anh, có dấu hay không) */
export function searchSims(opts: { grade?: number | null; topic?: LabTopic | ""; q?: string }): LabSim[] {
  const q = fold(opts.q?.trim() ?? "");
  return LAB_SIMS.filter(
    (s) =>
      (!opts.grade || s.grades.includes(opts.grade)) &&
      (!opts.topic || s.topic === opts.topic) &&
      (!q || fold([s.title.en, s.title.vi, s.about.en, s.about.vi, ...s.vocab.flatMap((v) => [v.en, v.vi])].join(" ")).includes(q))
  );
}

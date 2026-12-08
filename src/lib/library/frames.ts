// Ngân hàng KHUNG CÂU (sentence frames) cho mạch Vật sống — KHTN, theo chức năng ngôn ngữ (CLIL)
// + kĩ năng tìm hiểu tự nhiên (quan sát, dự đoán, thí nghiệm, kết luận).
// Mỗi khung có 3 mức: E1 (cụm ngắn) · E2 (câu đầy đủ) · E3 (câu học thuật). "___" = chỗ trống HS điền.
import type { Bi } from "@/lib/live/types";

export type FrameFn = "describe" | "compare" | "classify" | "explain" | "justify" | "conjecture" | "generalise" | "critique" | "sequence" | "ask";

export const FRAME_FNS: Record<FrameFn, Bi & { twm?: string; hint: string }> = {
  describe: { vi: "Mô tả, quan sát", en: "Describing & observing", hint: "Tế bào, cơ quan, sinh vật trông thế nào, có gì" },
  compare: { vi: "So sánh", en: "Comparing", hint: "Giống và khác: tế bào động vật – thực vật, quang hợp – hô hấp" },
  classify: { vi: "Phân loại", en: "Classifying", hint: "Xếp nhóm sinh vật, khoá lưỡng phân, phản ví dụ" },
  explain: { vi: "Giải thích", en: "Explaining", hint: "Vì sao, chức năng là gì, hoạt động thế nào" },
  justify: { vi: "Lập luận bằng bằng chứng", en: "Using evidence", hint: "Kết quả thí nghiệm, số liệu, hình ảnh chứng minh điều gì" },
  conjecture: { vi: "Dự đoán, đặt giả thuyết", en: "Predicting & hypothesising", hint: "Nếu… thì…, điều gì sẽ xảy ra" },
  generalise: { vi: "Khái quát, liên hệ", en: "Generalising & connecting", hint: "Quy luật chung, liên hệ thực tế, sức khoẻ, môi trường" },
  critique: { vi: "Nhận xét, phản biện", en: "Critiquing & improving", hint: "Đồng ý, không đồng ý, chỉ ra lỗi, cải tiến thí nghiệm" },
  sequence: { vi: "Trình bày quá trình, thí nghiệm", en: "Describing a process or experiment", hint: "Các bước, giai đoạn, vòng đời, chuỗi thức ăn" },
  ask: { vi: "Hỏi, xin hỗ trợ", en: "Asking for help", hint: "Hỏi thầy cô và bạn bằng tiếng Anh" },
};

export interface Frame {
  id: string;
  fn: FrameFn;
  e1: Bi;
  e2: Bi;
  e3: Bi;
}

type Row = [e1en: string, e1vi: string, e2en: string, e2vi: string, e3en: string, e3vi: string];

const RAW: Record<FrameFn, Row[]> = {
  describe: [
    ["It is a ___.", "Đây là ___.", "This is a ___ cell because it has ___.", "Đây là tế bào ___ vì nó có ___.", "Under the microscope, the ___ cell looks ___ and has a ___ in the centre.", "Dưới kính hiển vi, tế bào ___ có hình ___ và có ___ ở giữa."],
    ["I see ___.", "Em thấy ___.", "I can see ___ under the microscope.", "Em thấy ___ dưới kính hiển vi.", "At a magnification of ×___, I observed ___, which are ___ in shape.", "Ở độ phóng đại ×___, em quan sát thấy ___, có hình ___."],
    ["It has ___.", "Nó có ___.", "A ___ has ___ and ___.", "Một ___ có ___ và ___.", "The ___ is made up of ___, ___ and ___.", "___ được cấu tạo từ ___, ___ và ___."],
    ["It lives in ___.", "Nó sống ở ___.", "The ___ lives in ___ and eats ___.", "___ sống ở ___ và ăn ___.", "The ___ is adapted to life in ___ because it has ___.", "___ thích nghi với môi trường ___ vì nó có ___."],
    ["This organ is ___.", "Cơ quan này là ___.", "The ___ is part of the ___ system.", "___ là một bộ phận của hệ ___.", "The ___ is located in ___ and belongs to the ___ system.", "___ nằm ở ___ và thuộc hệ ___."],
    ["The chart shows ___.", "Biểu đồ cho biết ___.", "The graph shows that ___ increases when ___.", "Đồ thị cho thấy ___ tăng khi ___.", "According to the data, ___ was highest at ___, reaching ___.", "Theo số liệu, ___ cao nhất ở ___, đạt ___."],
  ],
  compare: [
    ["Same: ___. Different: ___.", "Giống: ___. Khác: ___.", "Both ___ and ___ have ___.", "Cả ___ và ___ đều có ___.", "Both ___ and ___ have ___; however, only ___ has ___.", "Cả ___ và ___ đều có ___; tuy nhiên chỉ ___ có ___."],
    ["___ has ___, ___ does not.", "___ có ___, ___ thì không.", "A plant cell has ___, but an animal cell does not.", "Tế bào thực vật có ___, còn tế bào động vật thì không.", "Unlike animal cells, plant cells have ___ and ___, which help them ___.", "Khác với tế bào động vật, tế bào thực vật có ___ và ___, giúp chúng ___."],
    ["___ is bigger.", "___ lớn hơn.", "___ is bigger than ___ because ___.", "___ lớn hơn ___ vì ___.", "The ___ is about ___ times larger than the ___.", "___ lớn gấp khoảng ___ lần ___."],
    ["___ uses ___, ___ makes ___.", "___ dùng ___, ___ tạo ra ___.", "Photosynthesis uses ___, but respiration produces ___.", "Quang hợp sử dụng ___, còn hô hấp tạo ra ___.", "Photosynthesis stores energy in ___, whereas respiration releases energy from ___.", "Quang hợp tích luỹ năng lượng trong ___, còn hô hấp giải phóng năng lượng từ ___."],
    ["The difference is ___.", "Điểm khác là ___.", "The difference between ___ and ___ is ___.", "Điểm khác nhau giữa ___ và ___ là ___.", "The main difference between ___ and ___ is that ___.", "Điểm khác nhau chủ yếu giữa ___ và ___ là ___."],
    ["___ is faster / slower.", "___ nhanh hơn / chậm hơn.", "___ grows faster than ___ when ___.", "___ lớn nhanh hơn ___ khi ___.", "Compared with group ___, group ___ grew ___ because ___.", "So với nhóm ___, nhóm ___ phát triển ___ vì ___."],
  ],
  classify: [
    ["It is a ___.", "Nó là ___.", "___ is a ___ because it has ___.", "___ là ___ vì nó có ___.", "___ belongs to the group of ___ because it has ___ and ___.", "___ thuộc nhóm ___ vì nó có ___ và ___."],
    ["Group A: ___. Group B: ___.", "Nhóm A: ___. Nhóm B: ___.", "We can sort them into ___ and ___.", "Ta có thể chia chúng thành ___ và ___.", "We classified the organisms by ___: those that ___ and those that ___.", "Chúng em phân loại sinh vật theo ___: loài ___ và loài ___."],
    ["Vertebrate / invertebrate.", "Có xương sống / không xương sống.", "A ___ is a vertebrate because it has a ___.", "___ là động vật có xương sống vì nó có ___.", "___ is an invertebrate, since it has no ___ but has ___.", "___ là động vật không xương sống vì không có ___ nhưng có ___."],
    ["It is not a ___.", "Nó không phải ___.", "___ is not a ___ because it does not have ___.", "___ không phải ___ vì nó không có ___.", "Although ___ looks like a ___, it is a ___ because ___.", "Dù ___ trông giống ___, nó là ___ vì ___."],
    ["Yes → go to ___.", "Có → sang ___.", "If it has ___, go to step ___.", "Nếu nó có ___, chuyển sang bước ___.", "Step ___: Does it have ___? Yes → ___; No → ___.", "Bước ___: Nó có ___ không? Có → ___; Không → ___."],
    ["The odd one out is ___.", "Cái khác nhóm là ___.", "___ is the odd one out because ___.", "___ khác nhóm vì ___.", "All of them are ___ except ___, which ___.", "Tất cả đều là ___ trừ ___, vì nó ___."],
  ],
  explain: [
    ["Because ___.", "Vì ___.", "I think ___ because ___.", "Em nghĩ ___ vì ___.", "In my opinion, ___, because ___ and ___.", "Theo em, ___, vì ___ và ___."],
    ["Its job is ___.", "Nhiệm vụ của nó là ___.", "The function of the ___ is to ___.", "Chức năng của ___ là ___.", "The ___ helps to ___, which allows the body to ___.", "___ giúp ___, nhờ đó cơ thể có thể ___."],
    ["It needs ___.", "Nó cần ___.", "Plants need ___ and ___ to make food.", "Cây cần ___ và ___ để tạo chất dinh dưỡng.", "Without ___, the plant cannot ___, so it will ___.", "Thiếu ___, cây không thể ___, nên sẽ ___."],
    ["So ___.", "Vậy ___.", "So, ___ happens because ___.", "Vậy, ___ xảy ra vì ___.", "Therefore, ___, which explains why ___.", "Do đó ___, điều này giải thích vì sao ___."],
    ["It means ___.", "Nghĩa là ___.", "___ means ___.", "___ có nghĩa là ___.", "In other words, ___, which shows that ___.", "Nói cách khác, ___, điều đó cho thấy ___."],
    ["Look: ___.", "Nhìn này: ___.", "From the diagram, we can see that ___.", "Từ sơ đồ, ta thấy ___.", "As shown in the diagram, ___ moves from ___ to ___.", "Như sơ đồ cho thấy, ___ di chuyển từ ___ đến ___."],
  ],
  justify: [
    ["The result shows ___.", "Kết quả cho thấy ___.", "The result shows that ___.", "Kết quả cho thấy ___.", "The results of the experiment show that ___, because ___.", "Kết quả thí nghiệm cho thấy ___, vì ___."],
    ["The evidence is ___.", "Bằng chứng là ___.", "We know this because ___.", "Ta biết điều này vì ___.", "The evidence for this is ___, which we observed when ___.", "Bằng chứng là ___, mà chúng em quan sát được khi ___."],
    ["It turned blue / black.", "Nó chuyển màu xanh / đen.", "The leaf turned ___ with iodine, so it contains ___.", "Lá chuyển màu ___ với iodine, vậy lá có ___.", "Since the covered part did not turn blue-black, light is needed for ___.", "Vì phần lá bị che không chuyển xanh đen, nên ___ cần ánh sáng."],
    ["If ___, then ___.", "Nếu ___ thì ___.", "If ___, then ___, because ___.", "Nếu ___ thì ___, vì ___.", "Suppose that ___. Then ___, which means ___.", "Giả sử ___. Khi đó ___, nghĩa là ___."],
    ["This is true.", "Điều này đúng.", "This is true because ___.", "Điều này đúng vì ___.", "This claim is supported by ___ and ___.", "Nhận định này được chứng minh bởi ___ và ___."],
    ["The data say ___.", "Số liệu cho biết ___.", "The table shows that ___ when ___.", "Bảng số liệu cho thấy ___ khi ___.", "The data in the table suggest that ___ increases as ___ increases.", "Số liệu trong bảng cho thấy ___ tăng khi ___ tăng."],
  ],
  conjecture: [
    ["Maybe ___.", "Có lẽ ___.", "I predict that ___.", "Em dự đoán rằng ___.", "My hypothesis is that ___; we can test it by ___.", "Giả thuyết của em là ___; có thể kiểm tra bằng cách ___."],
    ["I think it will ___.", "Em nghĩ nó sẽ ___.", "I think the plant will ___ if ___.", "Em nghĩ cây sẽ ___ nếu ___.", "If we put the plant in ___, I expect it to ___.", "Nếu đặt cây ở ___, em cho rằng nó sẽ ___."],
    ["What if ___?", "Nếu ___ thì sao?", "What happens if we change ___?", "Điều gì xảy ra nếu ta thay đổi ___?", "If we increase ___, I expect ___ to ___.", "Nếu ta tăng ___, em cho rằng ___ sẽ ___."],
    ["We change ___.", "Ta thay đổi ___.", "In this experiment, we change ___ and keep ___ the same.", "Trong thí nghiệm này, ta thay đổi ___ và giữ nguyên ___.", "The variable we change is ___; the variable we measure is ___.", "Yếu tố thay đổi là ___; yếu tố cần đo là ___."],
    ["Test: ___.", "Thử: ___.", "Let's do an experiment to see if ___.", "Hãy làm thí nghiệm xem ___ có đúng không.", "To test this idea, we can set up ___ and compare it with a control.", "Để kiểm tra ý này, ta bố trí ___ và so sánh với mẫu đối chứng."],
    ["I am sure / not sure.", "Em chắc chắn / chưa chắc.", "I am (not) sure because ___.", "Em (chưa) chắc chắn vì ___.", "I am convinced that ___, because every time we tested it, ___.", "Em tin chắc rằng ___, vì mỗi lần thử đều ___."],
  ],
  generalise: [
    ["All ___ have ___.", "Mọi ___ đều có ___.", "All living things are made of ___.", "Mọi sinh vật đều được cấu tạo từ ___.", "In general, every ___ needs ___ in order to ___.", "Nói chung, mọi ___ đều cần ___ để ___."],
    ["Pattern: ___.", "Quy luật: ___.", "I notice that ___ always ___.", "Em nhận thấy ___ luôn ___.", "In every case, ___; so in general, ___.", "Trong mọi trường hợp, ___; vậy nói chung, ___."],
    ["For example, ___.", "Ví dụ, ___.", "For example, ___ is a ___.", "Ví dụ, ___ là một ___.", "A good example of ___ is ___, because ___.", "Một ví dụ điển hình của ___ là ___, vì ___."],
    ["In real life: ___.", "Trong thực tế: ___.", "We can use this to ___ in real life.", "Ta có thể dùng điều này để ___ trong thực tế.", "Farmers / doctors use this knowledge when they ___.", "Người nông dân / bác sĩ dùng hiểu biết này khi ___."],
    ["Healthy habit: ___.", "Thói quen tốt: ___.", "To keep our ___ healthy, we should ___.", "Để giữ ___ khoẻ mạnh, chúng ta nên ___.", "To prevent ___, people should ___ and avoid ___.", "Để phòng ___, mọi người nên ___ và tránh ___."],
    ["Protect ___.", "Bảo vệ ___.", "We should protect ___ because ___.", "Chúng ta nên bảo vệ ___ vì ___.", "If we lose ___, the whole ecosystem will ___.", "Nếu mất đi ___, cả hệ sinh thái sẽ ___."],
  ],
  critique: [
    ["I agree.", "Em đồng ý.", "I agree with ___ because ___.", "Em đồng ý với ___ vì ___.", "I agree with ___'s idea, and I would like to add that ___.", "Em đồng ý với ý của ___, và em muốn bổ sung rằng ___."],
    ["I disagree.", "Em không đồng ý.", "I disagree with ___ because ___.", "Em không đồng ý với ___ vì ___.", "I see your point, but I think ___, because ___.", "Em hiểu ý bạn, nhưng em nghĩ ___, vì ___."],
    ["Mistake: ___.", "Lỗi sai: ___.", "The mistake is ___. It should be ___.", "Lỗi sai là ___. Đúng ra phải là ___.", "There is an error in the diagram: ___ should point to ___ because ___.", "Sơ đồ có lỗi: ___ phải chỉ vào ___ vì ___."],
    ["Fair test?", "Có công bằng không?", "This is not a fair test because ___.", "Thí nghiệm này chưa công bằng vì ___.", "To make it a fair test, we should keep ___ the same and only change ___.", "Để thí nghiệm công bằng, ta cần giữ nguyên ___ và chỉ thay đổi ___."],
    ["Better: ___.", "Tốt hơn: ___.", "A better way is to ___.", "Một cách tốt hơn là ___.", "We could improve the experiment by ___, so the results are more reliable.", "Có thể cải tiến thí nghiệm bằng cách ___ để kết quả đáng tin cậy hơn."],
    ["Good job!", "Bạn làm tốt!", "I like ___'s answer because ___.", "Em thích câu trả lời của ___ vì ___.", "___'s explanation is clear because ___; next time we could also ___.", "Phần giải thích của ___ rõ ràng vì ___; lần sau có thể ___."],
  ],
  sequence: [
    ["First ___, then ___.", "Đầu tiên ___, sau đó ___.", "First, ___. Then, ___. Finally, ___.", "Đầu tiên ___. Sau đó ___. Cuối cùng ___.", "The process begins with ___, continues with ___ and ends with ___.", "Quá trình bắt đầu bằng ___, tiếp theo là ___ và kết thúc bằng ___."],
    ["Food goes to ___.", "Thức ăn đi đến ___.", "Food moves from the ___ to the ___.", "Thức ăn đi từ ___ đến ___.", "After the ___, food passes into the ___, where ___ is absorbed.", "Sau ___, thức ăn đi vào ___, nơi ___ được hấp thụ."],
    ["Egg → ___ → adult.", "Trứng → ___ → trưởng thành.", "The life cycle of the ___ has ___ stages.", "Vòng đời của ___ có ___ giai đoạn.", "The ___ develops from an egg into a ___, then a ___, and finally an adult.", "___ phát triển từ trứng thành ___, rồi ___, cuối cùng thành con trưởng thành."],
    ["___ → ___ → ___.", "___ → ___ → ___.", "In this food chain, ___ is eaten by ___.", "Trong chuỗi thức ăn này, ___ là thức ăn của ___.", "Energy flows from the producer, ___, to ___ and then to ___.", "Năng lượng đi từ sinh vật sản xuất ___ sang ___ rồi đến ___."],
    ["Materials: ___.", "Dụng cụ: ___.", "For this experiment, we need ___ and ___.", "Thí nghiệm này cần ___ và ___.", "We set up two pots: one with ___ (test) and one without ___ (control).", "Chúng em bố trí hai chậu: một chậu có ___ (thí nghiệm) và một chậu không có ___ (đối chứng)."],
    ["Result: ___. Conclusion: ___.", "Kết quả: ___. Kết luận: ___.", "We observed ___, so we conclude that ___.", "Chúng em quan sát thấy ___, nên kết luận rằng ___.", "After ___ days, ___ happened; therefore, we conclude that ___.", "Sau ___ ngày, ___ xảy ra; vì vậy chúng em kết luận ___."],
  ],
  ask: [
    ["Help, please.", "Giúp em với ạ.", "Can you help me with ___, please?", "Thầy/cô giúp em phần ___ được không ạ?", "I don't understand ___. Could you explain it again, please?", "Em chưa hiểu ___. Thầy/cô giảng lại giúp em được không ạ?"],
    ["Again, please.", "Nhắc lại giúp em ạ.", "Can you say that again, please?", "Thầy/cô nói lại được không ạ?", "Could you say it more slowly, please?", "Thầy/cô nói chậm hơn được không ạ?"],
    ["What is ___?", "___ là gì ạ?", "What does ___ mean?", "___ nghĩa là gì ạ?", "How do you say ___ in English?", "___ tiếng Anh nói thế nào ạ?"],
    ["I can't see it.", "Em không nhìn thấy.", "I can't see anything under the microscope.", "Em không thấy gì dưới kính hiển vi ạ.", "Could you help me focus the microscope, please?", "Thầy/cô giúp em chỉnh nét kính hiển vi được không ạ?"],
    ["Is it right?", "Đúng không ạ?", "Is my answer correct?", "Đáp án của em đúng không ạ?", "I think it is ___. Is that correct, or did I make a mistake?", "Em nghĩ là ___. Đúng không ạ, hay em sai ở đâu?"],
    ["Why?", "Tại sao ạ?", "Why does ___ happen?", "Tại sao ___ lại xảy ra ạ?", "Why do ___ need ___ to survive?", "Tại sao ___ cần ___ để sống ạ?"],
  ],
};

export const FRAMES: Frame[] = (Object.keys(RAW) as FrameFn[]).flatMap((fn) =>
  RAW[fn].map(([a, b, c, d, e, f], i) => ({ id: `${fn}-${i + 1}`, fn, e1: { en: a, vi: b }, e2: { en: c, vi: d }, e3: { en: e, vi: f } }))
);

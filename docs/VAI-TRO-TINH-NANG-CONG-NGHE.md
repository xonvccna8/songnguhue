# LỚP SONG NGỮ — Vai trò, Tính năng và Công nghệ

> Nền tảng dạy và học song ngữ Việt – Anh môn **Khoa học tự nhiên 8** (mạch *Vật sống*, Bài 30–47, SGK Kết nối tri thức) cho trường THCS.
> Bối cảnh lớp học: giáo viên dùng laptop, lớp có tivi (HDMI), học sinh dùng điện thoại; Wi-Fi có thể yếu; giáo viên KHTN chưa thật vững tiếng Anh.
> Tài liệu tổng hợp từ mã nguồn hiện tại (12/2026).

---

## I. VAI TRÒ NGƯỜI DÙNG

| Vai trò | Cách đăng nhập | Quyền chính |
|---|---|---|
| **Quản trị trường** | Google / email (tự cấp quyền nếu email nằm trong danh sách quản trị) | Duyệt tài khoản giáo viên, xem tất cả lớp của trường, duyệt tiết mẫu, câu hỏi, học liệu; xem toàn bộ tin nhắn |
| **Quản trị tổng** (danh bạ GV) | Như quản trị + quyền bổ sung | Xem danh sách *tất cả giáo viên* trên các trang dùng chung hệ thống |
| **Giáo viên** | Google / email → chờ quản trị duyệt (trang "Chờ duyệt") | Quản lý lớp mình dạy: soạn bài, dạy trực tiếp, giao bài, theo dõi, nhắn tin, chấm dự án STEM, kiểm duyệt cộng đồng |
| **Học sinh** | **Mã lớp + chọn tên + PIN 6 số** (hoặc quét QR trên phiếu đăng nhập) — không cần email | Vào tiết học, tự học, chơi trò chơi ôn tập, làm bài về nhà, dự án STEM theo tổ, hỏi – đáp cộng đồng, Trợ lý AI |
| **Tivi lớp học** | Màn hình trình chiếu mở từ laptop GV | Hiển thị nội dung tiết học, câu hỏi, bảng xếp hạng (chỉ top 5) |

**Bảo vệ học sinh (dưới 18 tuổi):** chỉ lưu họ tên, lớp, tổ; không email, không số điện thoại, không lưu ghi âm. PIN được mã hoá (bcrypt); nhập sai 5 lần khoá 15 phút; GV đặt lại PIN được.

**Nhiều trường dùng chung:** mỗi trang có *mã trường* riêng; dữ liệu và tài khoản của trường này không hiện sang trường khác.

---

## II. TÍNH NĂNG

### 1. Quản lý lớp học
- Tạo lớp, thêm học sinh (gõ tay hoặc dán từ Excel), chia tổ, đặt lại PIN.
- **In phiếu đăng nhập** cho cả lớp: tên, mã lớp, PIN, mã QR.
- Cài đặt ngưỡng trạng thái học, giờ yên lặng (21:00–6:30), bật/tắt Trợ lý AI theo lớp.
- Nhiều giáo viên cùng dạy một lớp.

### 2. Dạy trực tiếp trên lớp (3 màn hình đồng bộ thời gian thực)
- **Tivi** (trình chiếu) · **Laptop GV** (bảng điều khiển) · **Điện thoại HS** (trả lời).
- **Một nút "Tiếp"** (phím →, Space, PageDown, bút trình chiếu): hiện từng bước → mở câu hỏi → khoá → công bố đáp án → sang trang.
- **7 kiểu trả lời:** trắc nghiệm, đúng/sai, nhập số, gõ chữ, **luyện nói (AI chấm phát âm)**, kéo nhãn, chụp ảnh nhóm.
- **Công tắc ngôn ngữ** Anh / Song ngữ / Việt trên tivi (phím L), mỗi HS có công tắc riêng trên điện thoại.
- Bảng từ vựng có phát âm, gọi tên ngẫu nhiên (ưu tiên em chưa được gọi), đồng hồ đếm ngược (hết giờ tự khoá), "Phones up/down", nút Giơ tay.
- Laptop GV: lưới HS với trạng thái theo thời gian thực, số câu đã trả lời, % đúng, **tách lỗi Kiến thức / Ngôn ngữ**, hàng chờ giơ tay, nút "Nhắc chú ý" một chạm.
- Vào muộn / mất mạng → vào lại nhận ngay trạng thái hiện tại.
- **Đèn hiểu bài** 🟢🟡🔴: HS tự báo mức hiểu sau mỗi ý; ≥30% đỏ → gợi ý GV giảng lại bằng tiếng Việt.
- **Chẩn đoán** "vướng tiếng Anh hay vướng kiến thức" cho từng câu hỏi.
- **Trợ lý gợi ý cho GV trong tiết** (theo luật rõ ràng, GV quyết định làm hay bỏ qua).
- **Ghép cặp hỗ trợ:** em vững tiếng Anh ↔ em vững kiến thức.
- **Thanh thời gian 4 hoạt động (CV 5512)**: so kế hoạch với thực tế.
- **Phiếu ra về 3-2-1** (3 từ mới · 2 ý chính · 1 câu hỏi).
- Kết thúc tiết: lưu kết quả, báo cáo tiết, **tự tạo bài về nhà từ câu sai** (cho cả lớp hoặc cho từng em).

### 3. Theo dõi và đánh giá học sinh
- Trang lớp gồm các tab: **Tổng quan** (thẻ HS: trạng thái màu + biểu tượng + chữ, điểm, % đúng, phát âm, chuỗi ngày học) · **Bảng điểm** (xuất Excel) · **Hoạt động** · **Phân tích** (tiến bộ tuần, câu sai nhiều, thuật ngữ yếu) · **Thành thạo** (bản đồ Sao thành thạo HS × yêu cầu cần đạt) · **Bài về nhà** · **Xếp hạng** · **Quản lý lớp**.
- **Hồ sơ từng HS:** biểu đồ điểm, chi tiết từng tiết và bài tập, từ phát âm sai, hành trình cấp độ, lịch sử XP, thời gian tự học, tin nhắn.
- **Mức tiếng Anh E1/E2/E3** riêng từng em: hệ thống gợi ý theo kết quả, GV xác nhận; điện thoại HS hiển thị nội dung theo mức đã xác nhận.

### 4. Nhắn tin và cảnh báo
- Gửi cho 1 em / nhiều em / tổ / cả lớp; mẫu tin nhanh song ngữ.
- 4 loại: **Chú ý** (chuông + rung + khung vàng toàn màn hình) · **Nhắc nhở** · **Khen ngợi** (có thể cộng điểm) · **Thông báo**.
- Trạng thái: Đã gửi → Đã nhận → Đã xem → Đã xác nhận; HS trả lời nhanh "Em hiểu rồi" / "Em cần giúp".
- **Thông báo đẩy** tới điện thoại ngay cả khi đã đóng web.
- Giới hạn 3 tin Chú ý/em/tiết; tôn trọng giờ yên lặng; không có chat giữa HS với nhau.
- **Tự động mỗi ngày (18:00):** nhắc các em chưa nộp bài trước hạn 1 ngày; ghi nhận bài quá hạn.

### 5. Soạn bài và học liệu cho giáo viên
- **Trình soạn bài** theo khung **CV 5512 + 4C** (Content, Communication, Cognition, Culture): 4 hoạt động, hai cột Việt – Anh, chèn thuật ngữ, câu lệnh lớp học, ghi chú GV có nút nghe tiếng Anh.
- 9 loại trang: nội dung, trắc nghiệm, đúng/sai, nhập số, gõ chữ, luyện nói, kéo nhãn, chụp ảnh, tổng kết.
- Xem trước giao diện tivi / điện thoại, nhân bản bài; quy trình **Nháp → Chờ duyệt → Đã duyệt**.
- **Xuất Word** (kế hoạch bài dạy theo CV 5512) và **xuất PowerPoint** song ngữ (có ghi chú lời giảng).
- **Thuật ngữ theo bài:** tiếng Anh, phiên âm IPA, nghĩa Việt, hình, câu ví dụ, cách đọc kí hiệu — không dịch máy tự động.
- **Vở ghi · PowerPoint** dựng sẵn cho Bài 30–47 KHTN 8: lý thuyết, câu tiếng Anh cần nhớ, bài tập có đáp án; tải Word (bản GV/HS) và PowerPoint.
- **Học liệu số:** khung chương trình KNTT + yêu cầu cần đạt song ngữ, **khung câu** (sentence frames) 3 mức E1/E2/E3, câu lệnh lớp học, cách đọc kí hiệu sinh học — mọi câu tiếng Anh đều có nút nghe / nghe chậm.

### 6. Ngân hàng câu hỏi
- Câu hỏi gắn khối, bài SGK, yêu cầu cần đạt, **mức độ theo TT 22**, phần chấm Khoa học / Ngôn ngữ.
- Kho câu hỏi dựng sẵn cho KHTN 8 (Bài 30–47); GV thêm câu mới, quản trị duyệt.
- Gợi ý 3 tầng (từ vựng → cách làm → lời giải); lọc theo bài / mức độ / dạng.
- Giao bài về nhà trực tiếp từ ngân hàng; **xuất Word** (đề + bảng đặc tả + đáp án).

### 7. Thí nghiệm ảo và mô hình 3D
- 20 mô phỏng **PhET** dựng sẵn, mỗi mô phỏng có 2–3 nhiệm vụ song ngữ + từ vựng có nút nghe; công tắc English / Tiếng Việt; chiếu toàn màn hình lên tivi.
- GV thêm mô phỏng (PhET) và **mô hình 3D** (Sketchfab), nhúng ngay trên trang.

### 8. Trò chơi học tập
- **Trò chơi trực tiếp trên lớp** (tivi + điện thoại), 4 chế độ: **Đấu trường Song ngữ**, **Rung chuông vàng**, **Đua thuyền theo tổ**, **Ghép bộ ba**; HS tự làm theo tốc độ riêng hoặc GV điều khiển từng câu.
- Tính điểm theo tốc độ + chuỗi đúng + thưởng trả lời song ngữ; sai không bị trừ điểm; có power-up.
- **Trò chơi ôn tập theo bài** (ghép từ / đố vui) cho HS tự chơi ở nhà.

### 9. Học sinh tự học
- **Trang chủ HS:** nút Vào tiết học, bài đến hạn, chuỗi ngày, điểm, huy hiệu, tin nhắn.
- **Xem trước bài** (thuật ngữ, yêu cầu cần đạt, video) → cộng XP.
- **Thẻ từ vựng** có phát âm, **ôn lặp ngắt quãng** (thuật toán SM-2 rút gọn).
- **Luyện phát âm:** nghe mẫu / nghe chậm, đọc to, máy chấm từng từ.
- **Bài tập về nhà** với gợi ý 3 tầng, chấm tự động.
- Xem lại tiết đã học, **Vở ghi** điện tử, **Phòng thí nghiệm ảo**.

### 10. Trò chơi hoá và thi đua
- **XP** tích luỹ (không bao giờ mất), **24 cấp độ** (8 hạng × 3 bậc) — muốn lên hạng phải đủ XP *và* đủ năng lực thật (thuật ngữ đã nhớ, câu nói đạt, chuỗi ngày, Sao thành thạo).
- **Huy hiệu**, chuỗi ngày học.
- **Bảng xếp hạng tuần:** Trên lớp · Ở nhà · Tiến bộ nhất · Tổ — chỉ hiện top 5 + hạng của em + khoảng cách tới bạn ngay trên (không công khai người đứng cuối).

### 11. Dự án STEM theo tổ
- GV tạo dự án (6 mẫu chủ đề Vật sống hoặc tự soạn), đặt hạn nộp và từ vựng.
- Mỗi tổ đi qua 6 bước: Xác định vấn đề → Ý tưởng → Kế hoạch → Chế tạo → Thử nghiệm – cải tiến → Trình bày; nộp link sản phẩm, suy ngẫm Anh/Việt.
- GV chấm **rubric 4 tiêu chí** (Kiến thức KHTN, Sản phẩm, Hợp tác, Trình bày tiếng Anh) → quy ra thang 10, cộng XP cho các em.

### 12. Cộng đồng học tập
- Hỏi – đáp, chia sẻ trong lớp với **khung câu tiếng Anh** gợi ý.
- Bài của HS phải được GV duyệt mới hiện; GV ẩn/xoá được; chọn "Trả lời hay nhất" → +XP.
- An toàn: không nhắn riêng giữa HS, chặn link / số điện thoại, giới hạn 10 lượt đăng/em/ngày.

### 13. Trí tuệ nhân tạo (AI)
- **Chấm phát âm bằng AI:** nhận dạng giọng nói tiếng Anh → so khớp từng từ với câu mẫu → lời khuyên song ngữ. Dự phòng bằng nhận dạng giọng nói của trình duyệt khi AI không dùng được. **Không lưu ghi âm.**
- **Chấm câu gõ chữ:** máy so khớp gần đúng trước; chỉ khi máy chấm sai mới hỏi AI xem em có diễn đạt đúng ý bằng cách khác không; GV sửa được kết quả.
- **Trợ lý soạn bài:** từ giáo án tiếng Việt → đề xuất tiết song ngữ (luôn ở trạng thái Nháp để GV duyệt).
- **Sinh câu hỏi bằng AI:** từ bài SGK + yêu cầu cần đạt → 3–10 câu song ngữ vào ngân hàng ở trạng thái "Nháp AI".
- **Trợ lý học tập cho HS:** GV bật/tắt theo lớp, lọc nội dung câu hỏi và câu trả lời, giới hạn lượt/ngày, không gửi tên HS cho AI, GV xem được nhật kí.
- Giới hạn số lượt AI mỗi tài khoản để kiểm soát chi phí.

### 14. Minh chứng và báo cáo
- Trang **Minh chứng** theo tiêu chí 3 mức độ (dự thảo): số tiết song ngữ, **tỉ lệ tiếng Anh thực tế** của từng tiết (đo tự động theo thời gian tivi ở chế độ Anh / Song ngữ / Việt), số HS tham gia, phân bố mức E1/E2/E3.

### 15. Ứng dụng web tiến bộ (PWA)
- Cài lên màn hình chính điện thoại như ứng dụng; có trang ngoại tuyến khi mất mạng; nhận thông báo đẩy.

---

## III. CÔNG NGHỆ SỬ DỤNG

### 1. Giao diện (Front-end)
| Công nghệ | Vai trò |
|---|---|
| **Next.js 16** (App Router) + **React 19** | Khung ứng dụng web, định tuyến trang, API route |
| **TypeScript** | Ngôn ngữ lập trình có kiểu, giảm lỗi |
| **Tailwind CSS 4** + **shadcn/ui** (Base UI) | Giao diện, thành phần giao diện thống nhất |
| **lucide-react** | Bộ biểu tượng |
| **Recharts** | Biểu đồ điểm, tiến bộ, phân tích |
| **Motion** | Hiệu ứng chuyển động |
| **Sonner** | Thông báo nhanh trên màn hình |
| **canvas-confetti** | Hiệu ứng pháo giấy khi khen thưởng / thắng trò chơi |

### 2. Máy chủ và cơ sở dữ liệu (Back-end)
| Công nghệ | Vai trò |
|---|---|
| **Firebase Authentication** | Đăng nhập Google / email cho GV; custom token cho HS (mã lớp + PIN); phân quyền bằng *custom claims* |
| **Cloud Firestore** | Cơ sở dữ liệu thời gian thực — đồng bộ tivi, laptop, điện thoại trong tiết học |
| **Firestore Security Rules** | Bảo mật dữ liệu theo vai trò, theo trường, theo lớp |
| **Firebase Cloud Messaging (FCM)** | Thông báo đẩy tới điện thoại HS |
| **Firebase Admin SDK** | Xử lý nghiệp vụ trên máy chủ (chấm điểm, cộng XP, kiểm tra đáp án) |
| **Next.js API Routes trên Vercel** | Thay cho Cloud Functions → chạy được gói Firebase miễn phí (Spark) |
| **bcryptjs** | Mã hoá PIN học sinh |
| **Vercel** (máy chủ Singapore) + **Vercel Cron** | Lưu trữ, triển khai web; chạy việc tự động hằng ngày |

### 3. Trí tuệ nhân tạo và giọng nói
| Công nghệ | Vai trò |
|---|---|
| **OpenAI API** (Responses API, đầu ra JSON có cấu trúc) | Trợ lý soạn bài, sinh câu hỏi, chấm câu gõ chữ, Trợ lý học tập |
| **OpenAI nhận dạng giọng nói** | Chấm phát âm tiếng Anh |
| **OpenAI Moderation** | Lọc nội dung không phù hợp cho HS |
| **Web Speech API** (trình duyệt) | Đọc mẫu (giọng tiếng Anh), nhận dạng giọng nói dự phòng |

### 4. Xuất tài liệu và tiện ích
| Công nghệ | Vai trò |
|---|---|
| **docx** | Xuất Word: kế hoạch bài dạy, vở ghi, đề kiểm tra |
| **PptxGenJS** | Xuất bài giảng PowerPoint song ngữ |
| **write-excel-file** | Xuất bảng điểm Excel |
| **qrcode** | Mã QR trên phiếu đăng nhập HS |
| **Service Worker + Web App Manifest** | PWA: cài như ứng dụng, trang ngoại tuyến, nhận thông báo đẩy |

### 5. Học liệu bên ngoài được nhúng
- **PhET Interactive Simulations** (Đại học Colorado) — thí nghiệm ảo.
- **Sketchfab** — mô hình 3D.

### 6. Kiểm thử và chất lượng
| Công nghệ | Vai trò |
|---|---|
| **Vitest** | Kiểm thử tự động (34 bộ kiểm thử: chấm điểm, trò chơi, XP, chẩn đoán, AI, …) |
| **Firebase Emulator** + **@firebase/rules-unit-testing** | Kiểm thử luật bảo mật và luồng dữ liệu trên máy giả lập |
| **ESLint** | Kiểm tra chất lượng mã |

---

## IV. NGUYÊN TẮC THIẾT KẾ NỔI BẬT
1. **Giáo viên quyết định:** mọi gợi ý của hệ thống (giảng lại, ghép cặp, mức tiếng Anh, nội dung AI) chỉ là đề xuất — GV xác nhận.
2. **An toàn cho học sinh:** tối thiểu dữ liệu cá nhân, không lưu ghi âm, không gửi tên HS cho AI, kiểm duyệt nội dung.
3. **Chấm điểm ở máy chủ:** đáp án không gửi về điện thoại; máy chủ tự tính lại kết quả — chống gian lận.
4. **Hỗ trợ GV chưa vững tiếng Anh:** mọi câu tiếng Anh đều có nút nghe / nghe chậm, có câu mẫu và khung câu 3 mức.
5. **Chi phí thấp:** chạy trên gói miễn phí của Firebase + Vercel; giới hạn lượt AI.
6. **Tách đánh giá Kiến thức và Ngôn ngữ** để biết HS vướng ở đâu.

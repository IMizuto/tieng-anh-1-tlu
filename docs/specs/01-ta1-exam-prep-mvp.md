# Spec: Web Ôn Thi Tiếng Anh 1 (ENGL112 — Đợt 1 MVP)

- **Mục tiêu:** Web ôn thi đủ 4 kỹ năng cho học phần Tiếng Anh 1 (`ENGL112`, ĐH Thủy Lợi — B1/PET + Nghe giữa kỳ KET): Listening (10 đề KET gốc), Speaking (Part 1 + 9 thẻ Part 2), Vocab & Grammar (Unit 1–4), Reading & Writing (đề cuối kỳ 50–55 phút). Mọi phân hệ đều có **Mẫu để trả lời (Answer Templates)** gồm khung điền khuyết, cụm từ gợi ý, bài mẫu hoàn chỉnh và lưu kịch bản cá nhân.
- **Phạm vi Đợt 1 (MVP):** Dựng khung giao diện `noon-underscore` + 7 linh kiện Lucian đã chọn, hoàn thiện 4 kỹ năng cốt lõi (B3–B6) và chức năng Xuất/Nhập JSON tiến độ học.
- **Không làm ở Đợt 1 (đẩy Đợt 2):** 17 bài nghe bổ trợ Unit 1–4 ngoài bộ 10 đề KET, SRS SM-2 nâng cao, AI chấm bài ngoài (BYOK), đăng nhập/backend server.
- **Ràng buộc kỹ thuật & Luật 91/2025/QH15:** Web tĩnh Vanilla HTML/CSS/JS thuần, zero-build (tối ưu RAM 8 GB), phục vụ từ gốc `D:\TA1` qua `serve.ps1` để stream trực tiếp MP3 gốc; responsive `375px` (`100dvh`, không tràn ngang); hỗ trợ `prefers-reduced-motion`; **Zero-PII** (tuyệt đối KHÔNG trích xuất SĐT/email 17 giảng viên từ `TA1 - Syllabus (SS).pdf`; tiến độ & kịch bản lưu 100% cục bộ `localStorage`); giữ nguyên toàn bộ tài liệu gốc.

## Định hướng thiết kế (`design-direction`)

### Lượt 1 — Hệ thống thị giác đã chốt
- **Tầng 1 (`stringers`):** **`noon-underscore`** ([tokens.css](file:///D:/TA1/app/styles/tokens.css))
  - **Màu sắc:** Giấy trắng `#FFFFFF` / mực `#0B0B0D` (Dark `#0B0B0D` / `#FFFFFF`), điểm nhấn gạch chân xanh điện `#0A32FF` (`#4D6BFF` Dark), hộp giấy kem `#F4F1EA` vạch trái xanh `4px` dành riêng cho **Khung Mẫu Để Trả Lời**, đường chấm tròn phân tách danh sách (`#98989D`), màu trạng thái đúng `#0B8A4B` / sai `#D6311F`, tối đa **1 dải vàng nắng** `#FCEB66 → #F5A742` ở trang tổng quan và **1 thanh nghe nổi màu mực** khi làm Listening.
  - **Chữ:** `Be Vietnam Pro` / `Inter` / `system-ui` (tối ưu dấu tiếng Việt), tiêu đề đậm `800–900` tracking âm nhẹ, số liệu thời gian/điểm dùng `tabular-nums`, dòng nội dung `< 80` ký tự.
  - **Bố cục:**
    ```text
    [ TA1_   Unit 1 | 2 | 3 | 4   (Sáng/Tối) ]  <- masthead + hairline
    [ Listening | Speaking | Vocab&Gram | R&W | Thi thử ] <- tab gạch chân xanh
    ---------------------------------------------
    Dải tổng quan (1 block sunburst duy nhất)
    ••• danh sách đề / chủ điểm (đường chấm tròn)
    [| Khung Mẫu Để Trả Lời — nền bone #F4F1EA ]
    [  Thanh nghe nổi màu mực (chỉ Listening)  ]
    ```
  - **Điểm nhấn duy nhất:** Gạch chân xanh điện vuông cạnh (`#0A32FF`, `4px`) đánh dấu mục đang chọn, tiêu đề phân hệ và cạnh trái của Khung Mẫu Để Trả Lời.
- **Tầng 2 (`lucian-uxui`, bản lưu offline tại `docs/design/lucian/`):**
  - `#002` Magnetic arrow button — CTA chính (*Làm đề*, *Bắt đầu thi*, *Nộp bài*).
  - `#084` Voice-reactive dot loader — sóng âm phản hồi khi ghi âm Speaking.
  - `#044` FAQ accordion — mở/đóng Mẫu trả lời, mẹo làm bài, ngữ pháp, tapescript.
  - `#014` To-do checklist — checklist tự chấm Writing 35–45 từ & tiến độ ôn.
  - `#028` Auto-growing reply box — ô soạn Writing 35–45 từ & kịch bản nói cá nhân (có đếm từ).
  - `#058` Reading-progress article card — bài đọc Reading kèm thanh tiến độ đọc.
  - `#435` Toast notifications — thông báo *Đã lưu kịch bản / Chấm điểm xong / Xuất JSON*.

### Lượt 2 — Tự đối chiếu chống "giao diện AI"
- Tránh lưới thẻ đồng loạt giống nhau, tránh thẻ lồng thẻ và nền gradient xanh/tím trang trí.
- Giữ danh sách phẳng phân tách bằng đường chấm tròn đặc trưng `noon-underscore`; chỉ giữ đúng 7 linh kiện Lucian đã chọn để đảm bảo nhẹ RAM 8 GB và đồng nhất thao tác.
- Dùng `max-width: 100%` và chuyển bố cục gọn 1 cột trên màn dọc `375px`; mọi nhãn nút giữ tên rõ nghĩa tiếng Việt.

## Bảng bước Đợt 1 (MVP) & Tiêu chí nghiệm thu

| Bước | Đầu việc | Tệp dự kiến | Tiêu chí đạt (Verify) | Trạng thái |
| :-: | :--- | :--- | :--- | :---: |
| **B3** | **Khung Web + Listening (10 đề KET gốc):** Dựng vỏ `app/` theo `noon-underscore` (`#002`, `#044`, `#435`), chạy script Python 1 lần trích ảnh trang đề KET 5 (Test 1–4) & KET Trainer (Test 1–6) vào `app/assets/extracted/`, số hóa đáp án Part 1 & Part 2, tích hợp trình phát MP3 gốc + thanh nghe nổi + **Mẫu cách ghi đáp án Part 2** (đánh vần, ngày/giờ, giá tiền `£...`). | `app/index.html`, `app/styles/main.css`, `app/styles/lucian.css`, `app/js/app.js`, `app/js/listening.js`, `app/data/listening.js`, `scripts/extract_ket_pages.py` | Cú pháp JS/Python sạch; nghe được đủ 10 đề MP3 trên localhost; chấm điểm Part 1 & Part 2 đúng; xem rõ ảnh tranh Part 1 trên `375px`; không lỗi console. | `[x]` |
| **B4** | **Speaking (Part 1 + 9 thẻ Part 2 + Mẫu trả lời cá nhân):** Chọn Unit / bốc ngẫu nhiên thẻ, đồng hồ bấm giờ `2p + 3p`, khung mẫu điền khuyết + cụm gợi ý + bài mẫu hoàn chỉnh (`#044`), ô soạn lưu kịch bản nói riêng (`#028` + `localStorage`), ghi âm nghe lại (`MediaRecorder`) + sóng `#084` + TTS đọc mẫu (`speechSynthesis`). | `app/js/speaking.js`, `app/data/speaking.js` | Đủ 6 câu Part 1 & 9 thẻ Part 2 theo PDF gốc; lưu/tải lại kịch bản giữ nguyên sau F5; ghi âm & phát lại ổn định; không lỗi khi từ chối quyền mic. | `[x]` |
| **B5** | **Vocab & Grammar (Unit 1–4):** Tóm tắt + ví dụ song ngữ Anh–Việt cho 10 chuyên đề Ngữ pháp & 8 nhóm Từ vựng/Collocations/Phrasal verbs (khai thác Key U1–U2 + biên soạn chuẩn B1 cho U3–U4), Flashcard lật mặt Anh–Việt, bài tập trắc nghiệm có giải thích & lưu danh sách câu làm sai. | `app/js/vocab-grammar.js`, `app/data/vocab-grammar.js` | Đủ Unit 1–4; lọc theo Unit & tìm kiếm mượt; lưu tiến độ học và câu sai vào `localStorage`. | `[ ]` |
| **B6** | **Reading & Writing + Thi thử Cuối kỳ (50–55p) & Xuất/Nhập JSON:** Bộ đề cuối kỳ chuẩn 3 phần A–B–C (15 MCQ + 15 Reading dùng `#058` + 5 Sentence Transformation kèm mẫu chuyển đổi 3 dạng + Note/Email/Postcard 35–45 từ có nút chèn khung mẫu, ô `#028` đếm từ & checklist `#014`) + nút Xuất/Nhập JSON tiến độ + kiểm tra `ui-audit` toàn màn hình. | `app/js/reading-writing.js`, `app/js/storage.js`, `app/data/final-exam.js` | Đếm ngược 50–55p; chấm tự động MCQ & Transformation; cảnh báo khoảng 35–45 từ; Xuất/Nhập JSON khôi phục khớp 100%; không tràn ngang `375px`; `git status` sạch không lẫn file gốc. | `[ ]` |

## Đối chiếu lệch (Converge khi hoàn tất)

- [ ] Mọi mục tiêu, 7 linh kiện Lucian & ràng buộc Zero-PII đã khớp code thực tế.
- [ ] Các điểm lệch phát sinh (nếu có) đã cập nhật lại vào bảng bước trên.

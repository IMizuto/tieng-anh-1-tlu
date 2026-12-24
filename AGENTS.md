# AGENTS.md — Web Ôn Thi Tiếng Anh 1 (ENGL112 — ĐH Thủy Lợi)

- **Mục tiêu:** Web ôn thi đủ 4 kỹ năng cho học phần Tiếng Anh 1 (`ENGL112`, chuẩn B1/PET + Nghe giữa kỳ KET): Listening (10 đề KET gốc), Speaking (Part 1 + 9 thẻ Part 2), Vocab & Grammar (Unit 1–4), Reading & Writing (đề cuối kỳ 50–55 phút).
- **Tính năng trọng tâm:** Mọi phân hệ đều có **Mẫu để trả lời (Answer Templates)** — khung điền khuyết, cụm từ gợi ý và bài mẫu hoàn chỉnh để sinh viên thay thông tin cá nhân và luyện tập ngay.
- **Công nghệ (tối ưu RAM 8 GB):** Web tĩnh Vanilla HTML/CSS/JS thuần, zero-build (không dùng bundler hay `node_modules` nặng).
- **Chạy local:** Chạy `.\serve.ps1` (`D:\Python\python.EXE -m http.server`) từ thư mục gốc `D:\TA1` để phục vụ `/app/` và stream trực tiếp file audio gốc mà không nhân đôi dung lượng.
- **Quy trình giao diện & đặc tả:** Trước khi dựng UI chi tiết, Bước 2 gọi `style-picker` để chọn giao diện Tầng 1 & Tầng 2, chốt `design-direction` và lưu bản đặc tả tại `docs/specs/01-ta1-exam-prep-mvp.md`.
- **Zero-PII & Luật 91/2025/QH15:** Tiến độ học và kịch bản cá nhân lưu 100% cục bộ (`localStorage` + Xuất/Nhập JSON); tuyệt đối KHÔNG trích xuất SĐT/email 17 giảng viên từ `TA1 - Syllabus (SS).pdf` lên web hay Git.
- **Bảo toàn dữ liệu gốc:** Không xóa, di chuyển hoặc chỉnh sửa các thư mục tài liệu, audio, PDF và tệp nén gốc trong `D:\TA1`.
- **Kỷ luật Git:** Giữ `.gitignore` chặn media/tài liệu nặng; KHÔNG tự `git push` khi chưa có lệnh rõ từ người dùng.
- **Nghiệm thu từng bước:** Kiểm tra cú pháp, smoke test localhost và `git status --short` sạch trước khi báo hoàn tất; luôn dừng chờ người dùng duyệt rồi mới sang bước kế.

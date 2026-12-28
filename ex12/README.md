# Bài 12: Ứng dụng In lịch tờ theo Ngày – Tháng – Năm

## Mô tả (Description)
Ứng dụng web mô phỏng tờ lịch bloc truyền thống kết hợp biểu mẫu tra cứu ngày, tháng, năm. Khi người dùng nhập thông tin và nhấn **In lịch**, hệ thống tự động tính toán thứ trong tuần bằng `Date` và `Intl.DateTimeFormat('vi-VN', { weekday: 'long' })` mà không tải lại trang.

## Tính năng chính
- Hiển thị tờ lịch gồm: Năm, Tháng, Ngày và Thứ trong tuần.
- Tự động hiển thị lời chào theo giờ thực tế của máy tính (`Chào buổi sáng!`, `Chào buổi chiều!`, `Chào buổi tối!`).
- Kiểm tra tính hợp lệ của ngày/tháng/năm nhập vào.

## Hướng dẫn chạy (Usage)
1. Tải hoặc clone repository về máy.
2. Mở thư mục `ex12/` bằng Visual Studio Code.
3. Khởi chạy `index.html` trực tiếp trên trình duyệt hoặc qua Live Server.

## Cấu trúc thư mục
- `index.html`: Cấu trúc HTML5 ngữ nghĩa.
- `css/style.css`: Định dạng giao diện tờ lịch, lời chào và biểu mẫu.
- `js/script.js`: Xử lý sự kiện, tính thứ và lời chào.
- `images/nen.gif`: Ảnh nền lặp của trang.

## Tác giả (Author)
- Mã sinh viên: `<điền mã sinh viên của bạn>`
- Môn học: CSE122 - Phát triển Web
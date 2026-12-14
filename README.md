# Làng Vọng

Game kinh dị giải đố 2D, góc nhìn cố định từng cảnh, bấm chuột để khám phá. Duy vừa bị cận, đi phượt cùng bốn người bạn thì xe chết máy trên đèo Khau Vọng đúng đêm rằm tháng Bảy. Cả nhóm xuống một ngôi làng dưới thung lũng xin ngủ nhờ. Bà Tư cho họ ở lại, kèm ba lời dặn.

## Chạy game

Mở `index.html` bằng trình duyệt (Chrome, Edge, Firefox). Không cần cài đặt hay máy chủ. Giữ nguyên thư mục `js/` cạnh `index.html`. Game tự lưu trong trình duyệt.

Nên chơi bằng tai nghe, trong phòng tối. Game có jumpscare, màn hình chớp sáng và âm thanh lớn đột ngột.

## Điều khiển

| Thao tác | Tác dụng |
| --- | --- |
| Di chuột | Soi đèn pin |
| Bấm chuột | Xem, nhặt đồ, đi qua cửa |
| Bấm một món trong túi, rồi bấm vào cảnh | Dùng món đó |
| Bấm một món, rồi bấm món khác | Ghép hai món |
| Bấm lại món đang chọn | Xem kỹ / đọc |
| Chuột phải | Bỏ chọn |
| G | Đeo / tháo kính |
| Esc | Tạm dừng |
| Space / Enter | Qua thoại |
| ← → | Chuyển trang (ghi chú dài, danh sách kết cục, màn kết cục) |

Điện thoại trong túi đồ ghi lại việc cần làm.

## Cơ chế chính

- **Kính cận.** Tháo kính thì cảnh nhòe, không đọc được chữ. Nhưng có những thứ chỉ hiện ra khi không đeo kính.
- **Đồng hồ thật.** Đêm chạy từ 20:00 đến 04:30. Mỗi giờ trong game bằng 15 phút ngoài đời, nên một lượt chơi đến kết cục mất ít nhất khoảng 2 tiếng. Đồng hồ dừng khi tạm dừng hoặc chuyển sang tab khác.
- **Bạn bè gặp nạn theo giờ.** Mỗi người mất tích vào một giờ nhất định và chỉ cứu được trước hạn.
- **Tuần tra.** Khi nghe tiếng guốc gỗ và thanh đỏ hiện lên, phải về Buồng khách trước khi thanh cạn.
- **Ai gọi tên thì đừng thưa.**
- 15 khu vực, 7 mảnh ký ức ẩn, 13 kết cục (1 kết cục bí mật). Danh sách kết cục đã mở xem ở màn hình chính.

Âm thanh được tạo bằng Web Audio, hình vẽ bằng canvas, không dùng file ảnh hay file nhạc ngoài.

## Dành cho người phát triển

- Thêm `?dev=1` vào cuối đường dẫn (ví dụ `index.html?dev=1`) để đồng hồ chạy nhanh (1 giờ trong game ≈ 7 giây), thời gian treo của kết cục bí mật rút còn 20 giây, và phím `]` tua thêm 30 phút. Chế độ này chỉ để kiểm thử.
- Lời giải và điều kiện của từng kết cục nằm trong `LOI-GIAI.md` (có tiết lộ nội dung).

## Cấu trúc

| File | Nội dung |
| --- | --- |
| `index.html` | Giao diện, CSS |
| `js/audio.js` | Âm thanh |
| `js/art.js` | Hàm vẽ cảnh, mặt ma, hiệu ứng |
| `js/engine.js` | Vòng lặp, đèn pin, kính, hội thoại, lưu game |
| `js/story.js` | Vật phẩm, sự kiện theo giờ, đoạn mở đầu, 13 kết cục |
| `js/rooms.js` | 15 khu vực và các điểm tương tác |

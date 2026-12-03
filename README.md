# AimForge 2.0 — Đấu trường Huấn luyện Chiến thuật (Offline & Co-op)

Game bắn súng góc nhìn thứ nhất (FPS) 3D chạy trực tiếp trên trình duyệt với **Next.js 16 + React 19 + Three.js + WebSocket**. Không cần đăng nhập; chế độ Offline hoạt động hoàn toàn không cần máy chủ nhờ Service Worker.

## Điểm mới trong phiên bản 2.0

- **Kho 3 vũ khí chiến thuật (`Phím 1 / 2 / 3` hoặc cuộn chuột)**:
  - **[1] AEGIS-IX (Súng trường xung kích)**: Bắn liên thanh ổn định, 30 viên/băng.
  - **[2] HYDRA-12 (Shotgun chiến thuật)**: Bắn chùm 7 mảnh uy lực cao ở cự ly gần, 8 viên/băng.
  - **[3] VORTEX-SR (Súng bắn tỉa / DMR)**: Sát thương cao, hỗ trợ ống ngắm quang học tầm xa khi giữ **Chuột phải (ADS)**, 10 viên/băng.
- **Hệ thống Hitbox & Headshot**: Phân biệt chính xác vùng **Đầu (`×2` sát thương + hiệu ứng/âm thanh Headshot vàng)**, **Thân (`×1`)** và **Tay chân (`×0.75`)**.
- **Vận động 3D & Tận dụng vật cản**: Bổ sung **Nhảy (`Space`)**, **Ngồi nấp (`Ctrl` / `C`)** giúp nấp kín sau các khối chắn thấp `1.5m`, và **Ngắm chuẩn ADS (`Chuột phải`)**.
- **Chế độ Đợt tấn công (`Wave Survival`) & 3 chủng loại Bot AI**:
  - *Striker* (cân bằng), *Rusher* (nhỏ, cơ động áp sát nhanh), và *Titan* (giáp hạng nặng xuất hiện từ Đợt 3+).
  - AI tự động lách vòng qua vật cản (`cover steering`) thay vì kẹt tường; hạ mục tiêu có tỷ lệ rơi **Hộp cứu thương** và **Tiếp tế đạn/giáp**.
- **Co-op Trực tuyến nâng cấp (tối đa 8 người/phòng)**:
  - Hiển thị **nhãn tên + thanh máu 3D** trên đầu đồng đội, đồng bộ đường đạn của đồng đội & bot, đo **Ping (ms)** và bảng đội hình trực tiếp (`Tab`).
  - Cơ chế **Bị gục (Downed) & Cứu đồng đội (`Phím E`)**, tự động hồi sinh đồng đội khi dọn sạch Đợt Wave, tạo phòng theo Độ khó / Chế độ riêng và **Sao chép Link mời nhanh (`?server=...&room=...`)**.
- **Cài đặt cá nhân hóa, Radar & Cảm ứng Mobile**:
  - Chỉnh **Độ nhạy chuột**, **Góc nhìn FOV (`60°–105°`)**, **Âm lượng**, **Kiểu & màu tâm ngắm**, **Chất lượng đồ họa (Cao / Tối ưu FPS máy yếu)**, bật/tắt **Radar chiến thuật** và lưu **Tên đặc vụ** tự động.
  - Hỗ trợ bộ nút **Điều khiển cảm ứng ảo (Joystick + Vuốt ngắm)** cho điện thoại và máy tính bảng.

## Chạy game ở máy cá nhân

```bash
npm install
npm run dev
```

Mở địa chỉ in trong terminal trên trình duyệt hỗ trợ WebGL. Bản production: `npm run build && npm start`.

## Điều khiển

| Phím / Thao tác | Chức năng |
| --- | --- |
| **W A S D** + **Shift** | Di chuyển & Chạy nhanh |
| **Space** / **Ctrl (hoặc C)** | Nhảy / Ngồi nấp sau vật cản thấp |
| **Chuột trái** / **Chuột phải** | Bắn / Ngắm chuẩn (ADS) |
| **1 · 2 · 3** (hoặc cuộn chuột) | Đổi vũ khí (`AEGIS-IX`, `HYDRA-12`, `VORTEX-SR`) |
| **R** / **Q** | Nạp đạn / Dùng bộ cứu thương (+35 HP) |
| **E** / **Giữ Tab** | Cứu đồng đội đang gục (Co-op) / Xem bảng đội hình |
| **Esc** | Tạm dừng và mở khóa chuột |

## Máy chủ Co-op Online

Chạy máy chủ WebSocket authoritative riêng bằng Node.js 22+:

```bash
npm ci
npm run server:online
```

Mặc định máy chủ lắng nghe cổng `4000` (`0.0.0.0:4000`). Có thể cấu hình qua biến môi trường `PORT`, `DATA_DIR` (mặc định `.data`), và `ALLOWED_ORIGINS`. Khi triển khai thực tế với GitHub Pages (`https://`), hãy đặt reverse proxy TLS (`wss://`) phía trước máy chủ.

## Đăng lên GitHub Pages

Khi chỉnh sửa mã nguồn, cập nhật gói tĩnh bằng lệnh:

```bash
npm run build:pages
```

Các file `index.html`, `assets/`, `sw.js` và `.nojekyll` tại gốc repository sẵn sàng xuất bản trực tiếp trên GitHub Pages và hỗ trợ chạy ngoại tuyến sau lần tải đầu tiên.

## Kiểm thử & Chất lượng mã nguồn

```bash
npm test
npm run typecheck
npm run lint
npm run build
npm run build:pages
```

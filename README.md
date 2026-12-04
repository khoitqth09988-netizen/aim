# AimForge 3.0 — Đấu Trường Chiến Thuật 3D Offline

Game bắn súng góc nhìn thứ nhất (FPS) 3D chạy trực tiếp trong trình duyệt (**Next.js 16 + React 19 + Three.js PBR/HDR**). Thiết kế **100% Offline** — không cần tài khoản, không cần kết nối máy chủ, tự động lưu quân hàm và chạy ngoại tuyến nhờ Service Worker.

## Điểm nổi bật phiên bản 3.0

### Đồ hoạ 3D Thế hệ mới (PBR + HDR Bloom)
- **Hậu kỳ HDR UnrealBloom & Phản xạ môi trường PBR (`PMREM`)**: Vũ khí kim loại, ống ngắm quang học, giáp robot, vệt đạn năng lượng và lõi lò phản ứng phát sáng chân thực.
- **Vật liệu & Kết cấu sinh thủ tục (Procedural PBR Textures)**: Sàn thép chiến thuật dập nổi (`bumpMap`), tường giáp nhiều lớp, vòm trời Shader khí quyển, hạt bụi năng lượng lơ lửng, vỏ đạn đồng văng xoay 3D, tia lửa chớp đầu nòng và sóng xung kích khi tiêu diệt mục tiêu.
- **3 Bối cảnh ánh sáng chuyển đổi tức thì**:
  - **Đêm Ngọc Lục (`Sector 07`)**
  - **Hoàng Hôn Lò Phản Ứng (`Solar Foundry`)**
  - **Phòng Thí Nghiệm Băng Giá (`Cryo Lab`)**
- **3 Mức cấu hình đồ hoạ**: `Siêu cấp (HDR Bloom + Bóng 2K)` · `Cao (Sắc nét)` · `Tối ưu FPS (Máy yếu)`.

### Giao diện Chiến thuật & Chế độ Chơi Offline
- **3 Chế độ chơi ngoại tuyến**:
  1. **Chiến dịch Đợt sóng (`Wave`)**: Đối đầu các đợt tấn công tăng dần với 3 chủng loại AI (*Striker*, *Rusher*, *Boss Titan*).
  2. **Đua điểm 90 Giây (`Time Attack`)**: Thử thách phản xạ tốc độ cao và nhân điểm chuỗi hạ gục liên hoàn (`Combo Streak`).
  3. **Huấn luyện Tự do (`Endless`)**: Luyện tâm ngắm và vũ khí không giới hạn thời gian.
- **Hệ thống Quân hàm & Hồ sơ Đặc vụ**: Tích lũy XP sau mỗi trận, thăng cấp (`Level` & danh hiệu quân hàm), lưu kỷ lục điểm số và lịch sử chiến đấu ngay trên thiết bị.
- **HUD Mũ tác chiến hiện đại**:
  - Vòng báo hướng sát thương đỏ (`Directional Damage Arc`), vòng tiến trình nạp đạn quanh tâm ngắm, bảng `Kill Feed` thời gian thực, số sát thương nổi 3D, thanh giáp phân đoạn và Radar quét mục tiêu 60fps.
- **Kho 3 vũ khí (`Phím 1 · 2 · 3`)**: `AEGIS-IX` (Trường xung kích), `HYDRA-12` (Shotgun 7 mảnh), `VORTEX-SR` (Bắn tỉa quang học ADS).

## Chạy game tại máy cá nhân

```bash
npm install
npm run dev
```

Hoặc chạy bản tối ưu production (hỗ trợ lưu đệm ngoại tuyến qua Service Worker):

```bash
npm run build
npm start
```

## Điều khiển

| Phím / Thao tác | Chức năng |
| --- | --- |
| **W A S D** + **Shift** | Di chuyển & Chạy nước rút |
| **Space** / **Ctrl (hoặc C)** | Nhảy / Ngồi nấp sau vật cản thấp |
| **Chuột trái** / **Chuột phải** | Bắn / Ngắm quang học (ADS) |
| **1 · 2 · 3** (hoặc cuộn chuột) | Đổi vũ khí nhanh |
| **R** / **Q** | Nạp đạn / Dùng bộ cứu thương (+35 HP) |
| **Esc** | Tạm dừng trận đấu |

*(Trên điện thoại / máy tính bảng, có thể bật bộ **Điều khiển cảm ứng ảo** ngay ở màn hình chào mừng hoặc trong phần Cài đặt).*

## Xuất bản GitHub Pages

```bash
npm run build:pages
```

Các file `index.html`, `assets/`, `sw.js` và `.nojekyll` ở gốc repository sẵn sàng xuất bản tĩnh lên GitHub Pages và chạy offline hoàn toàn sau lần tải đầu tiên.

## Kiểm thử

```bash
npm test
npm run typecheck
npm run lint
npm run build
npm run build:pages
```

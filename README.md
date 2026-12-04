# AimForge 4.0 — 11 Đấu Trường Chiến Thuật 3D Offline

Game bắn súng góc nhìn thứ nhất (FPS) 3D chạy trực tiếp trong trình duyệt (**Next.js 16 + React 19 + Three.js PBR/HDR**). Thiết kế **100% Offline** — không cần tài khoản, không cần máy chủ, tự động lưu quân hàm và chạy ngoại tuyến nhờ Service Worker.

## Điểm nổi bật phiên bản 4.0

### 1. Hệ thống 11 Bản Đồ 3D Độc Lập (Gồm 10 Map Mới!)
Mỗi bản đồ sở hữu kích thước sàn, sơ đồ công sự, vật liệu PBR, vòm trời Shader (mặt trời/cực quang/sao băng) và kiến trúc 3D riêng biệt:
1. **Sector 07 — Lõi Hạt Nhân** *(Cân bằng tiêu chuẩn)*
2. **Phố Đêm Neo-Tokyo** *(MỚI · Đô thị cận chiến CQB)*
3. **Lò Đúc Nhiệt Hạch** *(MỚI · Công nghiệp plasma hạng nặng)*
4. **Trạm Băng Bắc Cực** *(MỚI · Tầm xa cực quang rõ nét)*
5. **Pháo Đài Sa Mạc Helios** *(MỚI · Ban ngày nắng vàng siêu thoáng)*
6. **Trạm Quỹ Đạo Astra-9** *(MỚI · Không gian vũ trụ & hành tinh vành đai)*
7. **Thành Trì Đỏ Obsidian** *(MỚI · Đá núi lửa đối xứng cường độ cao)*
8. **Khu Sinh Quyển Eden** *(MỚI · Vòm rừng tinh thể phát quang sinh học)*
9. **Cảng Container Titan** *(MỚI · Mê cung 3 làn container & cần cẩu cảng)*
10. **Đền Thờ Đỉnh Vân Đài** *(MỚI · Thánh đường cẩm thạch giữa biển mây)*
11. **Ma Trận Lượng Tử VR** *(MỚI · Phòng mô phỏng Aim Lab chuẩn Esports)*

### 2. Kính Ngắm Quang Học (ADS) Khung Rỗng Trong Suốt & Nhận Diện Địch Tức Thì
- **Khung kính ngắm Holo rỗng 3D (True Open-Window Reflex Sight)** cho `AEGIS-IX` & `HYDRA-12`: triệt tiêu hoàn toàn hiện tượng thân súng hoặc khối ống ngắm che khuất mục tiêu khi chuột phải.
- **Ống ngắm quang học toàn màn hình (`2.2× Optic`)** cho `VORTEX-SR`: tự động chuyển sang giao diện thấu kính rộng trong suốt kèm thước đo khoảng cách mục tiêu.
- **Viền phát quang tương phản cao + Khóa mục tiêu HUD (`Target Lock`)**: hiển thị tên, khoảng cách (mét) và % máu của địch ngay khi tâm ngắm quét trúng.

### 3. Đồ hoạ 3D Ultra HDR (PBR + UnrealBloom + Rim Lighting)
- Phản xạ kim loại PBR (`PMREM`), hậu kỳ HDR Bloom, đèn viền tách khối mục tiêu (`Rim Light`), 4 bộ kết cấu sàn dập nổi (`metal`, `stone`, `sand`, `grid`) và 5 phong cách công sự 3D.

## Chạy game tại máy cá nhân

```bash
npm install
npm run dev
```

Hoặc chạy bản tối ưu production:

```bash
npm run build
npm start
```

## Kiểm thử & Đóng gói GitHub Pages

```bash
npm test
npm run typecheck
npm run lint
npm run build
npm run build:pages
```

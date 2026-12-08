# AimForge 6.0 — Kho Súng 7 Vũ Khí 3D, Nhân Vật Mới & Âm Thanh 3D Spatial Offline

Game bắn súng góc nhìn thứ nhất (FPS) 3D chạy trực tiếp trong trình duyệt (**Next.js 16 + React 19 + Three.js Instanced PBR/HDR**). Thiết kế **100% Offline** — không cần tài khoản, không cần máy chủ, toàn bộ âm thanh 3D và kết cấu PBR được tổng hợp trực tiếp trong thời gian thực.

## Điểm nổi bật phiên bản 6.0

### 1. Kho Súng Chiến Thuật 7 Vũ Khí 3D Chuyển Động Cơ Khí (`[1]` – `[7]` + Phím `[F]` Xoay Ngắm Súng)
- **`[1]` AEGIS-IX** (Trường Xung Kích): Nòng rãnh tản nhiệt mạ crôm, khóa nòng giật lùi theo từng phát bắn, kính ngắm Holo khung rỗng.
- **`[2]` SPECTRE-MP9** (Tiểu Liên Giảm Thanh): Ống giảm thanh carbon 3 vòng nhiệt tím, băng đạn trống kép 42 viên, tốc độ bắn `880 RPM` và cơ động nhanh khi ngắm ADS.
- **`[3]` HYDRA-12** (Shotgun Nhiệt Áp): Cụm nòng đôi 12-gauge, ốp bơm trượt giật sau mỗi phát bắn, phóng 8 mảnh đạn nhiệt áp tầm gần.
- **`[4]` VORTEX-SR** (Bắn Tỉa Từ Trường): 4 vòng gia tốc điện từ xanh băng và ống ngắm quang học `2.2×` chuẩn xác tuyệt đối (`128` sát thương Headshot).
- **`[5]` JUDGE-500** (Lục Bạc Hạng Nặng `.500 Magnum`): Ổ đạn khía 6 viên xoay 60° sau từng phát bóp cò, nòng mạ crôm viền vàng (`156` sát thương Headshot).
- **`[6]` HELIOS-PLASMA** (Súng Phóng Cầu Nhiệt Hạch): Hai ngàm từ trường kẹp lõi cầu Plasma phát sáng kèm 2 vòng từ trường xoay ngược chiều; đạn phát nổ tạo **sóng xung kích AoE `2.8m`** thiêu đốt mục tiêu lân cận.
- **`[7]` VULCAN-X6** (Đại Liên 6 Nòng Hút Máu Bí Mật — Mật khẩu `123`): Cụm 6 nòng xoay siêu tốc, **vô hạn đạn (`∞`)**, không cần nạp đạn và **bắn hút máu tức thì (`+6 HP` thân / `+9 HP` Headshot)**.
- **Modal Kho Súng & Nhân Vật (`ArmoryModal`)** + **Phím `[F]` xoay kiểm tra vũ khí 3D ngay trong trận**.

### 2. Làm Lại Toàn Bộ Mô Hình Nhân Vật Địch (5 Chủng Loại) & Giáp Tay Đặc Vụ 3D (4 Skin)
- **5 Chủng Loại Nhân Vật Địch 3D Có Vũ Khí & Trang Bị Riêng**:
  1. `STRIKER` (100 HP): Lính xung kích trang bị súng trường Carbine phát sáng.
  2. `RUSHER` (72 HP): Chiến binh cận chiến tốc độ cao với **song đao năng lượng ở hai cổ tay** và cánh phản lực kép sau lưng.
  3. `PHANTOM` (85 HP): Xạ thủ bắn tỉa tàng hình tầm xa cầm Rail-Sniper dài kèm vây áo choàng quang học.
  4. `WARDEN` (175 HP): Hộ vệ hạng nặng tay trái cầm **khiên chắn năng lượng bán trong suốt**, tay phải cầm tiểu liên yểm trợ.
  5. `TITAN` (250 HP): Boss cơ giáp khổng lồ với pháo nòng xoay hạng nặng, bệ phóng tên lửa hai vai và mũ giáp sừng chiến binh.
- **4 Bộ Giáp Tay Đặc Vụ Góc Nhìn Thứ Nhất**: Tấm giáp cẳng tay sợi carbon, đường gân dẫn sáng sinh học và **đồng hồ chiến thuật Hologram cổ tay trái** (`Bóng Ma Ngọc Lục`, `Huyết Chiến Tối Thượng`, `Hoàng Kim Vệ`, `Cực Quang Băng Giá`).

### 3. Hệ Thống Âm Thanh 3D Spatial & Nhạc Nền Điện Tử Thích Ứng (100% WebAudio Offline)
- **3D Stereo Spatial Panning**: Tiếng súng bắn trả của từng loại địch, tiếng trúng đạn và tiếng nổ kết liễu tự động phân tách kênh tai trái/phải theo góc quay đầu thực tế của người chơi.
- **7 Hồ Sơ Âm Thanh Vũ Khí Đa Tầng**: Từ tiếng thình thịch ấm của giảm thanh `SPECTRE-MP9`, tiếng nổ rền vang của lục bạc `JUDGE-500`, tiếng phóng điện từ của `HELIOS-PLASMA` đến tiếng động cơ xoay 6 nòng `VULCAN-X6`.
- **Nhạc Nền Điện Tử Thích Ứng (`Adaptive Synth BGM`)**: Tự động hòa âm trầm lắng ở sảnh chờ và chuyển sang nhịp trống/bassline điện tử 126 BPM dồn dập khi bước vào giao tranh (bật/tắt tức thì ngay trên thanh công cụ).

### 4. Tối Ưu Hóa Hết Mức (`Single-Draw-Call InstancedMesh` + `Half-Res HDR Bloom` + `Shared VBO`)
- **Gộp hàng trăm hạt hiệu ứng về đúng `1` Draw Call GPU** bằng `THREE.InstancedMesh` cho tia lửa va chạm (`160`), vỏ đạn đồng nảy vật lý (`32`) và vết cháy năng lượng bám theo pháp tuyến bề mặt tường/sàn (`36`).
- **Tái sử dụng `BufferGeometry` giải phẫu nhân vật** xuyên suốt toàn bộ đội hình bot (giảm ~87% VBO nhân vật nhưng tăng gấp 3 lần chi tiết mô hình).
- **Half-Resolution Mipmap `UnrealBloomPass`** + **Zero-GC Combat Loop** + **11 Đấu Trường PBR Chân Thực**.

## Chạy game tại máy cá nhân

```bash
npm install
npm run dev
```

## Kiểm thử & Đóng gói Offline

```bash
npm test
npm run typecheck
npm run lint
npm run build
npm run build:pages
```

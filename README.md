# AimForge 5.0 — 11 Đấu Trường PBR Chân Thực 3D Offline

Game bắn súng góc nhìn thứ nhất (FPS) 3D chạy trực tiếp trong trình duyệt (**Next.js 16 + React 19 + Three.js PBR/HDR**). Thiết kế **100% Offline** — không cần tài khoản, không cần máy chủ, tự động lưu quân hàm và chạy ngoại tuyến nhờ Service Worker.

## Điểm nổi bật phiên bản 5.0 (Remake 11 Map Chân Thực & Siêu Chi Tiết)

### 1. Vật Liệu PBR Đa Kênh (`Albedo + Sobel Normal Map + Roughness Map + Contact AO`)
- Hệ thống sinh kết cấu vật lý thời gian thực cho **9 loại địa hình tự nhiên & công nghiệp**: nhựa đường ướt phản chiếu vũng mưa, băng tuyết đóng mảng, đá lát sa mạc xen cát gió thổi, cẩm thạch trắng vân vàng, thềm đá rêu phong, đá bazan nứt nẻ, bê tông bến cảng có vệt lốp xe, sàn thép dập nổi và sàn sợi carbon phòng mô phỏng.
- Bóng đổ tiếp xúc mềm (**Contact Ambient Occlusion**) dưới toàn bộ chân công sự, cột trụ và chướng ngại vật giúp vật thể bám chặt mặt đất chân thực.
- Vòm trời Shader đám mây thể tích (**Volumetric FBM Clouds**), hào quang mặt trời, cực quang Bắc Cực, sao băng và hiệu ứng thời tiết riêng cho từng map (tuyết rơi, tàn lửa lò đúc bay lên, cánh hoa anh đào, đom đóm sinh học).

### 2. Kiến Trúc & Chi Tiết Cảnh Quan Độc Bản Cho Cả 11 Map
1. **Sector 07 — Lõi Hạt Nhân**: Giàn mái vòm công nghiệp, đường ống dẫn nhiệt, cột trụ kỹ thuật & lõi phản ứng đa tầng.
2. **Phố Đêm Neo-Tokyo**: Mặt đường nhựa ướt mưa phản chiếu đèn phố, vạch kẻ đường Shibuya, cột đèn đường đô thị, bảng hiệu Kanji Neon 3D, ki-ốt kính, tòa nhà chọc trời sáng đèn cửa sổ.
3. **Lò Đúc Nhiệt Hạch**: Hai kênh dung nham nóng chảy có cầu thép bắc ngang, nồi nấu kim loại khổng lồ đổ dòng thép đỏ rực từ trần xưởng, rào chắn công nghiệp.
4. **Trạm Băng Bắc Cực**: Rặng núi tuyết 3D bao quanh 360°, tháp radar xoay trinh sát, công sự băng tinh thể vát cạnh dưới bầu trời cực quang.
5. **Pháo Đài Sa Mạc Helios**: Tháp canh quân sự 4 góc có mái che, cọ sa mạc 3D, tháp obelisk đá sa thạch, bao cát chiến thuật xếp lớp.
6. **Trạm Quỹ Đạo Astra-9**: Cánh pin mặt trời khổng lồ ngoài không gian, tinh vân & hành tinh khí khổng lồ có vành đai nghiêng, trạm trung chuyển hàng hóa vũ trụ.
7. **Thành Trì Đỏ Obsidian**: Hào dung nham sôi sục bao quanh bệ đài trung tâm kèm 4 cầu đá bazan, 8 đại trụ lửa hắc diện thạch khắc cổ ngữ đỏ rực.
8. **Khu Sinh Quyển Eden**: Hồ nước ngọc lục bảo gợn sóng kèm cầu vượt, cây cổ thụ phát quang sinh học 3D, mái vòm kính khung lục giác.
9. **Cảng Container Titan**: Mặt biển đại dương gợn sóng sát mép cầu cảng, cọc neo tàu (bollard), vạch sân đáp trực thăng chữ `H`, container gợn sóng có tay khóa cửa inox & cần cẩu giàn (Gantry Crane) khổng lồ.
10. **Đền Thờ Đỉnh Vân Đài**: 4 cổng Torii sơn son thếp vàng, tháp chùa 5 tầng phía chân trời, cây hoa anh đào 3D nở rộ, đèn đá cổ truyền (Toro) trên nền cẩm thạch trắng giữa biển mây.
11. **Ma Trận Lượng Tử VR**: Sàn sợi carbon phản xạ cao, cổng vòm ánh sáng huấn luyện Esports và khối đa diện trung tâm lơ lửng.

### 3. Vũ Khí Tối Mật: Súng Sáu Nòng Hút Máu `VULCAN-X6` (Phím `[4]`)
- **Cụm 6 nòng xoay 3D vật lý**: Xoay siêu tốc theo quán tính thực khi khai hỏa, tích hợp kính ngắm Holo khung rỗng không che khuất tầm nhìn.
- **Vô hạn đạn (`∞`) & Không cần nạp đạn**: Xả đạn liên tục không gián đoạn, loại bỏ hoàn toàn thời gian thay băng.
- **Bắn hút máu tức thì (`Lifesteal`)**: Mỗi viên trúng đích tự động hồi phục giáp sinh học (`+6 HP` thân / `+9 HP` Headshot).
- **Bảo mật bằng mật khẩu**: Khóa mặc định ở sảnh chờ và trong trận (nhấn `[4]` hoặc chọn thẻ `VULCAN-X6` rồi nhập mật khẩu mở khóa).

### 4. Kính Ngắm Quang Học (ADS) Khung Rỗng & Tối Ưu Hóa Toàn Diện (`Zero-GC Engine`)
- **Object Pooling 100%** cho tia đạn, tia lửa, vỏ đạn đồng, sóng xung kích và số sát thương nổi — không cấp phát/thu hồi bộ nhớ WebGL trong lúc chiến đấu tốc độ cao.
- **Lazy PBR Surface Cache, Geometry Deduplication & Static Matrix Freezing**: Giảm hơn 70% bộ nhớ VBO/VRAM khi khởi tạo và đóng băng ma trận tĩnh cho toàn bộ 11 bản đồ.
- **Khung kính ngắm Holo rỗng 3D (True Open-Window Reflex Sight)** & **Ống ngắm `2.2× Optic`** kèm khóa mục tiêu HUD (`Target Lock`).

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

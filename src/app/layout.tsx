import type { Metadata } from 'next';
import './globals.css';

export const metadata: Metadata = {
  title: 'AIMFORGE 4.0 — 11 Đấu Trường Chiến Thuật 3D Offline',
  description:
    'Game bắn súng góc nhìn thứ nhất 3D HDR Offline với 11 bản đồ chiến đấu, kính ngắm quang học sắc nét và hệ thống quân hàm.',
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="vi">
      <body>{children}</body>
    </html>
  );
}

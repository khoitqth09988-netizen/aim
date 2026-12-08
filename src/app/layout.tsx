import type { Metadata } from 'next';
import './globals.css';

export const metadata: Metadata = {
  title: 'AIMFORGE 7.0 — Kho Súng 7 Vũ Khí 3D & Đấu Trường PBR Offline',
  description:
    'Game bắn súng góc nhìn đa camera 3D HDR Offline với kho súng 7 vũ khí, 6 chủng địch 3D (kiếm khách cận chiến + 6 loại súng), âm thanh 3D Spatial và 11 bản đồ chiến đấu.',
  icons: {
    icon: [
      { url: '/icon.svg', type: 'image/svg+xml' },
      { url: '/favicon.ico', sizes: '32x32' },
    ],
    shortcut: '/favicon.ico',
  },
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="vi">
      <body>{children}</body>
    </html>
  );
}

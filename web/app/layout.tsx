import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "MP WINDOWS | Quản trị doanh nghiệp",
  description: "Hệ thống quản lý kinh doanh, công trình và sản xuất cửa nhôm kính MP WINDOWS.",
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="vi">
      <body>{children}</body>
    </html>
  );
}

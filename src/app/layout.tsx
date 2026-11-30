import type { Metadata } from "next";
import "./deli.css";

export const metadata: Metadata = {
  title: "Deli F&B",
  description: "Deli - Giải pháp nguyên liệu F&B",
  icons: "/images/logo_deli_new-1000x1000-1.webp",
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="vi">
      <body>
        <script src="/demo-form.js" async />{children}</body>
    </html>
  );
}

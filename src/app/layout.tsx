import Script from "next/script";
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
      <head>
        <link rel="stylesheet" href="https://cdnjs.cloudflare.com/ajax/libs/font-awesome/6.7.2/css/v5-font-face.min.css" /><link rel="stylesheet" href="https://cdnjs.cloudflare.com/ajax/libs/font-awesome/6.7.2/css/all.min.css" /><link rel="stylesheet" href="/fa-icon-size.css" /></head>
      <body>
        <script src="/demo-form.js" async />{children}  <Script src="/gsap-fx.js" strategy="afterInteractive" />
      </body>
    </html>
  );
}

import type { Metadata } from "next";
import { Header, Footer } from "@/components/sites/deli/SiteFrame";
import "./deli.css";

export const metadata: Metadata = { title: { default: "Déli | Giải pháp nguyên liệu F&B", template: "%s | Déli" }, description: "Giải pháp nguyên liệu pha chế đa dạng", icons: "/images/logo_deli_new-1000x1000-1.webp" };
export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return <html lang="vi" suppressHydrationWarning><head><link rel="preconnect" href="https://fonts.googleapis.com"/><link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous"/><link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Montserrat:wght@400;500;600;700&family=Josefin+Sans:wght@400;500;600;700&family=Roboto:wght@400;500;700&display=swap"/></head><body suppressHydrationWarning><Header/>{children}<Footer/></body></html>;
}

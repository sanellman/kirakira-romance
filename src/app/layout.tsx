import type { Metadata } from "next";
import { Noto_Sans_Thai } from "next/font/google";
import Navbar from "@/components/ui/Navbar";
import "./globals.css";

const notoSansThai = Noto_Sans_Thai({
  variable: "--font-noto-thai",
  subsets: ["thai", "latin"],
  weight: ["400", "500", "600", "700", "800"],
});

export const metadata: Metadata = {
  title: "KIRAKIRA ROMANCE - Official Fan Site",
  description:
    "เว็บไซต์แฟนคลับอย่างไม่เป็นทางการของวง KIRAKIRA ROMANCE วงไอดอลสาวน่ารัก",
  openGraph: {
    title: "KIRAKIRA ROMANCE",
    description: "วงไอดอลสาวน่ารัก พาสเทลหวาน",
    siteName: "KIRAKIRA ROMANCE Fan Site",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="th" className={`${notoSansThai.variable} h-full`}>
      <body className="min-h-full flex flex-col font-[var(--font-noto-thai)] bg-[#fff5f8] text-[#5c2d4a]">
        <Navbar />
        {children}
      </body>
    </html>
  );
}

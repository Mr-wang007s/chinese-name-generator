import type { Metadata } from "next";
import { Noto_Serif_SC } from "next/font/google";
import "./globals.css";

const notoSerifSC = Noto_Serif_SC({
  variable: "--font-noto-serif-sc",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
});

export const metadata: Metadata = {
  title: "智能起名 - AI中文起名助手",
  description: "基于AI的智能中文起名应用，支持父母姓氏起名、诗词起名、五行八字分析起名，助您为宝宝取一个寓意美好的名字",
  keywords: ["起名", "取名", "宝宝起名", "八字起名", "诗词起名", "AI起名"],
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="zh-CN">
      <body className={`${notoSerifSC.variable} antialiased`}>
        {children}
      </body>
    </html>
  );
}

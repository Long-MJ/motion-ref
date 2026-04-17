import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "MotionRef - AI友好动画效果参考平台",
  description: "浏览、选择动画效果，用标准化名称告诉AI精准实现。消除人机动画效果沟通中的认知偏差。",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="zh-CN" className="h-full antialiased">
      <body className="min-h-full flex flex-col">{children}</body>
    </html>
  );
}

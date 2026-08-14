import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "PLAYWELL CARD STUDIO",
  description: "로봇·코딩 학생을 위한 디지털 카드 디자인 쇼룸과 제작 프롬프트 생성기",
  other: {
    "codex-preview": "development",
  },
  icons: {
    icon: "/favicon.svg",
    shortcut: "/favicon.svg",
  },
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="ko">
      <body>{children}</body>
    </html>
  );
}

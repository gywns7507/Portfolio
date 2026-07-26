import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "김효준 | 데이터 분석가 포트폴리오",
  description:
    "데이터 품질과 구조화 경험을 바탕으로 분석 결과를 의사결정 가능한 산출물로 연결하는 김효준의 데이터 분석 포트폴리오입니다.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="ko">
      <body>{children}</body>
    </html>
  );
}

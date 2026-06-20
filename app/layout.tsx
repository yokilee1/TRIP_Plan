import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "TripPlanner",
  description: "智能旅游规划 Agent 编排平台前端骨架"
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="zh-CN">
      <body className="bg-transparent text-slate-50 antialiased">{children}</body>
    </html>
  );
}

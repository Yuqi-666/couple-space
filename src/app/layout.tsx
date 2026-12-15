import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Couple Space",
  description: "Private space for two — powered by Next.js and PocketBase.",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="zh-CN" className="h-full antialiased">
      <body className="flex min-h-full flex-col font-sans">{children}</body>
    </html>
  );
}

import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "CoolKids - Daily Reflection",
  description: "Fun daily reflection for elementary school students",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className="min-h-screen antialiased">{children}</body>
    </html>
  );
}

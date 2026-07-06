import type { Metadata } from "next";
import { Tajawal } from "next/font/google";
import "./globals.css";

const tajawal = Tajawal({
  variable: "--font-tajawal",
  subsets: ["arabic"],
  weight: ["300", "400", "500", "700"],
});

export const metadata: Metadata = {
  title: "Tasheel 3D Hero Section",
  description: "Awwwards level 3D Interactive Hero Section for Tasheel",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="ar" dir="rtl" className={`${tajawal.variable} antialiased`}>
      <body className="font-tajawal bg-black text-white overflow-x-hidden w-full m-0 p-0">
        {children}
      </body>
    </html>
  );
}

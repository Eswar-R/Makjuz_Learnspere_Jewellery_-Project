import type { Metadata } from "next";
import { Sora } from "next/font/google";
import "./globals.css";
import Sidebar from "@/components/Sidebar";
import Header from "@/components/Header";

const sora = Sora({
  subsets: ["latin"],
  variable: "--font-sora",
});

export const metadata: Metadata = {
  title: "Aishwariyam Thanga Maligai",
  description: "Jewellery Management System",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`${sora.variable}`}>
      <head>
        <link href="https://fonts.googleapis.com/css2?family=Material+Symbols+Outlined:wght,FILL@100..700,0..1&display=swap" rel="stylesheet" />
      </head>
      <body className="bg-background font-body-md text-on-surface flex min-h-screen">
        <Sidebar />
        <div className="flex-1 ml-[280px] min-w-0 flex flex-col relative bg-background pb-20">
          <Header />
          {children}
        </div>
      </body>
    </html>
  );
}

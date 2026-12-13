import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";
import CustomCursor from "./components/CustomCursor";
import RaysySunCompanion from "./components/RaysySunCompanion";

const inter = Inter({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-inter",
});

export const metadata: Metadata = {
  title: "Hiruni Ramesha — Design Engineer",
  description: "Solving real problems from design to code.",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className={inter.variable}>
      <body
        suppressHydrationWarning
        className={`${inter.className} antialiased bg-white text-[#111111]`}
      >
        <CustomCursor />
        {children}
        <RaysySunCompanion />
      </body>
    </html>
  );
}
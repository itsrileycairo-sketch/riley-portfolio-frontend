import type { Metadata, Viewport } from "next";
import { Inter } from "next/font/google";
import "./globals.css";
import Navbar from "@/components/layout/Navbar";
import FloatingChatbot from "@/components/ui/FloatingChatbot";

const inter = Inter({ subsets: ["latin"] });

export const metadata: Metadata = {
  title: "Nolan Fortino Ramadhany | Portfolio",
  description: "Computer Engineering | Full Stack Developer & IoT Enthusiast",
};

// KUNCI RESPONSIVENESS: Mencegah zoom-out aneh di HP (iOS/Android)
export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  maximumScale: 1,
  userScalable: false, 
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="id" className="scroll-smooth">
      {/* overflow-x-hidden mencegah web bisa digeser ke kiri/kanan */}
      <body className={`${inter.className} bg-[#0a0a0a] text-white overflow-x-hidden w-full`}>
        <Navbar />
        <div className="pt-20 overflow-x-hidden w-full relative">
          {children}
        </div>
        <FloatingChatbot />
      </body>
    </html>
  );
}
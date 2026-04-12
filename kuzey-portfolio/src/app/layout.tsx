import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import dynamic from "next/dynamic";
import "./globals.css";

const SmoothScroll = dynamic(() => import("../components/SmoothScroll"), { ssr: false });
const CustomCursor = dynamic(() => import("../components/CustomCursor"), { ssr: false });

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Eren Kuzey Eskiar | Motion & 3D Designer",
  description: "Digital portfolio of Eren Kuzey Eskiar. Specializing in Motion Design, 3D Art, and VFX.",
};

const SmokeBackground = dynamic(() => import("../components/SmokeBackground").then(mod => mod.SmokeBackground), { ssr: false });

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${geistSans.variable} ${geistMono.variable} antialiased dark`}
    >
      <body className="flex flex-col min-h-screen overflow-x-hidden bg-background text-foreground font-sans selection:bg-purple-500/30 selection:text-purple-200">
        <div className="fixed inset-0 z-[-1] pointer-events-none">
          <SmokeBackground smokeColor="#a855f7" />
        </div>
        <CustomCursor />
        <SmoothScroll>{children}</SmoothScroll>
      </body>
    </html>
  );
}

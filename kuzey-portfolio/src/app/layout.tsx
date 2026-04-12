import { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import ClientLayoutSetup from "../components/ClientLayoutSetup";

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
        <ClientLayoutSetup>
          {children}
        </ClientLayoutSetup>
      </body>
    </html>
  );
}

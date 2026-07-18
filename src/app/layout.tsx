import type { Metadata, Viewport } from "next";
import "./globals.css";
import Header from "@/components/Header";
import Footer from "@/components/Footer";

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
};

export const metadata: Metadata = {
  title: "Elite Pinnacle | Premier Construction & Fit-out Firm UAE",
  description: "Elite Pinnacle is a UAE-based construction and fit-out firm specializing in high-quality residential, commercial, infrastructural, and maintenance projects.",
  keywords: ["construction", "fit-out", "UAE", "interior design", "MEP works", "rope access", "painting", "waterproofing", "renovation"],
  authors: [{ name: "Elite Pinnacle" }],
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className="antialiased">
        <Header />
        <main style={{ minHeight: "80vh", paddingTop: "80px" }}>
          {children}
        </main>
        <Footer />
      </body>
    </html>
  );
}

import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "BrandBoard - Instant Brand Identity Generator",
  description:
    "Generate a complete brand identity in seconds. Color palettes, typography, brand voice, and export to PDF.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className="min-h-screen antialiased">
        {children}
      </body>
    </html>
  );
}

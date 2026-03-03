import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "PrintForge PDF — Professional Imposition & PDF Tools",
  description: "Enterprise-level PDF imposition, manipulation, and optimization for print shops.",
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en" className="dark" suppressHydrationWarning>
      <body className="font-sans antialiased">{children}</body>
    </html>
  );
}

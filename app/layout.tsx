import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "LuxeNest Interiors — Spaces with intention",
  description: "Thoughtful residential and commercial interiors, designed around the way you live.",
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}

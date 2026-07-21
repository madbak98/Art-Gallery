import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "MUSE / 24 — Contemporary Art Gallery",
  description: "A contemporary art gallery for the living image.",
  icons: { icon: "/favicon.svg", shortcut: "/favicon.svg" },
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}

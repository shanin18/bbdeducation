import type { Metadata, Viewport } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "BBD Education | Developing schools. Shaping education.",
  description:
    "Specialists in international education supporting investors, developers, school operators, school leaders and regulators in the United Kingdom, Middle East and Far East.",
};

export const viewport: Viewport = { width: "device-width", initialScale: 1, viewportFit: "cover" };

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body className="font-sans">{children}</body>
    </html>
  );
}

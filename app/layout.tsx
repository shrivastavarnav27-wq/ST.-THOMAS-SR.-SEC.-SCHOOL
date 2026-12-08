import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "ST. THOMAS' SCHOOL | Digital Campus",
  description: "A student-led proposal for a secure, modern school management platform.",
  robots: { index: true, follow: true }
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}

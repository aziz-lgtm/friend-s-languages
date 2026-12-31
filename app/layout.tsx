import type { Metadata } from "next";
import { Poppins } from "next/font/google";
import "./globals.css";

// latin-ext is needed for Turkish letters such as ş, ğ, ı and İ
const poppins = Poppins({
  variable: "--font-poppins",
  weight: ["300", "400", "500", "600", "700"],
  subsets: ["latin", "latin-ext"],
  display: "swap",
});

export const metadata: Metadata = {
  title: "Koe — The place for learning languages",
  description:
    "Learn languages through short dialog stories with narrated audio.",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en" className={`${poppins.variable} h-full antialiased`}>
      <body className="flex min-h-full flex-col font-sans">{children}</body>
    </html>
  );
}

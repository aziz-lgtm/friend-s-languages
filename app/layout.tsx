import type { Metadata } from "next";
import { Poppins } from "next/font/google";
import SiteNav from "@/components/ui/SiteNav";
import { themeInitScript } from "@/lib/theme";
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
    // The inline script sets data-theme before React loads, hence suppressHydrationWarning
    <html
      lang="en"
      data-theme="light"
      suppressHydrationWarning
      className={`${poppins.variable} antialiased`}
    >
      <head>
        <script dangerouslySetInnerHTML={{ __html: themeInitScript }} />
      </head>
      {/* No fixed height on <html>: the background glow then spans the whole page, not one screen */}
      <body className="flex min-h-screen flex-col font-sans">
        <SiteNav />
        {children}
      </body>
    </html>
  );
}

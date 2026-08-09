import type { Metadata } from "next";
import { Fraunces, Inter } from "next/font/google";
import "./globals.css";

const fraunces = Fraunces({
  variable: "--font-fraunces",
  subsets: ["latin"],
  axes: ["opsz", "SOFT", "WONK"],
});

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "STAPLE — The standard for the basic tee",
  description:
    "Cut-and-sew heavyweight tees and menswear essentials. Designed for the Gen Z rotation, tested to wash 50, dropped in small batches. Your fit era starts now.",
  keywords: [
    "menswear",
    "heavyweight t-shirts",
    "gen z streetwear",
    "basics",
    "tees",
  ],
  openGraph: {
    title: "STAPLE — The fit era starts now",
    description:
      "Heavyweight tees and essentials, designed for the rotation. Dropped monthly, built to last.",
    type: "website",
    siteName: "STAPLE",
    locale: "en_US",
  },
  twitter: {
    card: "summary_large_image",
    title: "STAPLE — The fit era starts now",
    description:
      "Heavyweight tees and essentials, designed for fit bodies. Dropped monthly, built to last.",
  },
  robots: {
    index: true,
    follow: true,
  },
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      className={`${fraunces.variable} ${inter.variable} h-full antialiased`}
    >
      <body className="flex min-h-full flex-col">
        <a
          href="#main"
          className="sr-only focus:not-sr-only focus:absolute focus:left-4 focus:top-4 focus:z-[100] focus:rounded-full focus:bg-ink focus:px-5 focus:py-3 focus:text-sm focus:font-semibold focus:text-paper"
        >
          Skip to content
        </a>
        {children}
      </body>
    </html>
  );
}
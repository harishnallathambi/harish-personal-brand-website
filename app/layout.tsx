import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
  display: "swap",
});

export const metadata: Metadata = {
  title: "HN — Harish Nallathambi | Personal Brand, Creator & Author",
  description:
    "Harish Nallathambi — MBA HR learner, YouTube creator, podcast builder, AI tools explorer, and author of The Last Voice Note. Building a human-first personal brand through business, AI, and storytelling.",
  keywords:
    "Harish Nallathambi, personal brand, MBA HR, AI tools, YouTube creator, podcast, The Last Voice Note, business content, leadership",
  openGraph: {
    title: "HN — Harish Nallathambi",
    description:
      "Building a human-first personal brand through business, AI, and storytelling.",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className={`${inter.variable} antialiased`} suppressHydrationWarning>
      <body
        className="min-h-screen"
        style={{ fontFamily: "var(--font-inter), system-ui, sans-serif" }}
        suppressHydrationWarning
      >
        {children}
      </body>
    </html>
  );
}

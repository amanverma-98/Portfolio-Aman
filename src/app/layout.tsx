import type { Metadata } from "next";
import { Anton, Inter, JetBrains_Mono } from "next/font/google";
import "./globals.css";

const displayFont = Anton({
  variable: "--font-display",
  weight: "400",
  subsets: ["latin"],
});

const bodyFont = Inter({
  variable: "--font-body",
  subsets: ["latin"],
});

const monoFont = JetBrains_Mono({
  variable: "--font-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Aman Verma | AI Engineer",
  description:
    "Portfolio of Aman Verma — AI/ML project work across language models, retrieval, agentic systems, speech, and machine learning.",
  metadataBase: new URL("https://amanverma-98.github.io/Portfolio-Aman/"),
  openGraph: {
    title: "Aman Verma | AI & ML Engineer",
    description:
      "Building practical AI systems across language, retrieval, agents, speech, and machine learning.",
    url: "https://amanverma-98.github.io/Portfolio-Aman/",
    siteName: "Aman Verma",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" data-theme="light">
      <body className={`${displayFont.variable} ${bodyFont.variable} ${monoFont.variable}`}>
        {children}
      </body>
    </html>
  );
}

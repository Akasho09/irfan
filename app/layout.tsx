import type { Metadata } from "next";
import "./globals.css";

// ── SEO Metadata — edit here
export const metadata: Metadata = {
  title: "Mohammad Irfan Malik — Creative Designer & Digital Creator",
  description:
    "Portfolio of Mohammad Irfan Malik — creative designer, AI enthusiast, and digital creator specialising in brand identity, visual aesthetics, and social media design.",
  keywords: ["Mohammad Irfan Malik", "Creative Designer", "Graphic Design", "AI Art", "Pakistan", "Brand Identity"],
  openGraph: {
    title: "Mohammad Irfan Malik — Creative Designer",
    description: "Premium digital portfolio — design, AI, and visual storytelling.",
    type: "website",
  },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link href="https://fonts.googleapis.com/css2?family=Space+Grotesk:wght@300;400;500;600;700&family=Playfair+Display:ital,wght@0,700;1,400&family=JetBrains+Mono:wght@400;500&display=swap" rel="stylesheet" />
      </head>
      <body>{children}</body>
    </html>
  );
}

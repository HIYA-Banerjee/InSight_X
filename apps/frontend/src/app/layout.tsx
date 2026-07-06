import type { Metadata, Viewport } from "next";
import { Inter, JetBrains_Mono } from "next/font/google";
import { Providers } from "@/components/providers";
import "./globals.css";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap",
});

const jetbrainsMono = JetBrains_Mono({
  subsets: ["latin"],
  variable: "--font-jetbrains-mono",
  display: "swap",
});

export const metadata: Metadata = {
  title: {
    default: "InsightX AI — Enterprise Decision Intelligence Platform",
    template: "%s | InsightX AI",
  },
  description:
    "Transform enterprise data into strategic business insights with AI-powered analytics, predictive modeling, and natural language queries.",
  keywords: [
    "business intelligence",
    "AI analytics",
    "predictive analytics",
    "enterprise dashboard",
    "data visualization",
    "NLP analytics",
    "decision intelligence",
  ],
  authors: [{ name: "InsightX AI" }],
  creator: "InsightX AI",
  robots: "index, follow",
  openGraph: {
    type: "website",
    locale: "en_US",
    title: "InsightX AI — Enterprise Decision Intelligence",
    description:
      "AI-powered analytics platform for enterprise teams. Forecast trends, detect anomalies, and get answers in plain English.",
    siteName: "InsightX AI",
  },
  twitter: {
    card: "summary_large_image",
    title: "InsightX AI — Enterprise Decision Intelligence",
    description: "AI-powered analytics platform for enterprise teams.",
  },
};

export const viewport: Viewport = {
  themeColor: [
    { media: "(prefers-color-scheme: light)", color: "#ffffff" },
    { media: "(prefers-color-scheme: dark)", color: "#060b18" },
  ],
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html
      lang="en"
      suppressHydrationWarning
      className={`${inter.variable} ${jetbrainsMono.variable}`}
    >
      <body className="min-h-screen bg-background font-sans antialiased">
        <Providers>{children}</Providers>
      </body>
    </html>
  );
}

import type { Metadata, Viewport } from "next";
import { Cinzel, Cormorant_Garamond, DM_Mono, DM_Sans } from "next/font/google";
import "./globals.css";

const cinzel = Cinzel({ subsets: ["latin"], variable: "--font-cinzel" });
const sans = DM_Sans({ subsets: ["latin"], variable: "--font-dm-sans" });
const mono = DM_Mono({ subsets: ["latin"], weight: ["400", "500"], variable: "--font-dm-mono" });
const serif = Cormorant_Garamond({ subsets: ["latin"], weight: "400", style: "italic", variable: "--font-cormorant" });

const title = "Rupesh Agarwal: AI and full-stack developer";
const description =
  "I build AI systems and measure where they break. RAG pipelines, prompt-injection detection, LLM evaluation and full-stack web apps.";

export const metadata: Metadata = {
  title,
  description,
  creator: "Rupesh Agarwal",
  openGraph: { title, description, type: "website", siteName: "Rupesh Agarwal" },
  twitter: { card: "summary_large_image", title, description },
};

export const viewport: Viewport = { themeColor: "#050505" };

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    // Browser extensions add attributes to <html>; suppressHydrationWarning ignores them
    <html lang="en" suppressHydrationWarning className={`${cinzel.variable} ${sans.variable} ${mono.variable} ${serif.variable}`}>
      <body>{children}</body>
    </html>
  );
}

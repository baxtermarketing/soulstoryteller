import type { Metadata } from "next";
import { Lora, DM_Sans } from "next/font/google";
import "./globals.css";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";

const lora = Lora({
  subsets: ["latin"],
  variable: "--font-lora",
  display: "swap",
  weight: ["400", "500", "600", "700"],
  style: ["normal", "italic"],
});

const dmSans = DM_Sans({
  subsets: ["latin"],
  variable: "--font-dm-sans",
  display: "swap",
  weight: ["300", "400", "500", "600"],
});

export const metadata: Metadata = {
  title: "Soul Storyteller | Real Stories. Real Courage.",
  description:
    "A reflective space for women who lead faithfully, using story and reflection to cultivate courage, clarity, and spiritual grounding.",
  keywords: ["faith", "women", "story", "reflection", "courage", "leadership", "spiritual"],
  authors: [{ name: "Soul Storyteller" }],
  openGraph: {
    title: "Soul Storyteller | Real Stories. Real Courage.",
    description:
      "A reflective space for women who lead faithfully, using story and reflection to cultivate courage, clarity, and spiritual grounding.",
    type: "website",
    url: "https://soulstoryteller.com",
    siteName: "Soul Storyteller",
    images: [
      {
        url: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=1200&h=630&fit=crop",
        width: 1200,
        height: 630,
        alt: "Soul Storyteller",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Soul Storyteller | Real Stories. Real Courage.",
    description:
      "A reflective space for women who lead faithfully, using story and reflection to cultivate courage, clarity, and spiritual grounding.",
  },
  metadataBase: new URL("https://soulstoryteller.com"),
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html
      lang="en"
      className={`${lora.variable} ${dmSans.variable}`}
    >
      <body className="min-h-screen flex flex-col bg-linen text-soft-charcoal font-sans">
        <Navbar />
        <main className="flex-1">{children}</main>
        <Footer />
      </body>
    </html>
  );
}

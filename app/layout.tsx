import type { Metadata, Viewport } from "next";
import { Analytics } from "@vercel/analytics/next";
import { Red_Hat_Mono, Red_Hat_Text } from "next/font/google";
import { Reveal } from "./reveal";
import { colors, cssVariables } from "./theme";
import "./globals.css";

// One family, two jobs: Mono for names, headings and labels, Text for sentences. globals.css says which is which
const mono = Red_Hat_Mono({ subsets: ["latin", "latin-ext"], variable: "--font-mono" });
const sentences = Red_Hat_Text({
  subsets: ["latin", "latin-ext"],
  style: ["normal", "italic"],
  variable: "--font-sentences",
});

const description =
  "I'm Faizi Fifita, an AI engineer in Portland, Oregon. Apps and tools I've built: Micro Fit, Verses, Bahá'í Daily Trivia, Bahá'í Apps, Quill, Message Reminders, The Latest Times, and /job.";

export const metadata: Metadata = {
  metadataBase: new URL("https://faizififita.com"),
  title: "Faizi",
  description,
  openGraph: { title: "Faizi Fifita", description, url: "/", siteName: "Faizi Fifita", type: "website" },
  // X reads the Open Graph tags but needs this to show the large image
  twitter: { card: "summary_large_image" },
};

// The site is light everywhere, with the browser's own bar in the peach the pages open with
export const viewport: Viewport = { colorScheme: "light", themeColor: colors.peach };

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={`${mono.variable} ${sentences.variable}`} style={cssVariables}>
      <body>
        {children}
        <Reveal />
        <Analytics />
      </body>
    </html>
  );
}

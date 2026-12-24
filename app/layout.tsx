import type { Metadata } from "next";
import { Analytics } from "@vercel/analytics/next";
import { Geist } from "next/font/google";
import "./globals.css";

const geist = Geist({ subsets: ["latin"] });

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

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={geist.className}>
      <body>
        {children}
        <Analytics />
      </body>
    </html>
  );
}

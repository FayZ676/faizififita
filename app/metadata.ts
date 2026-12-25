import type { Metadata } from "next";

// A page's title and description, the same in search results and link previews
export function pageMetadata({
  title,
  description,
  url,
  type = "website",
}: {
  title: string;
  description: string;
  url: string;
  type?: "website" | "article";
}): Metadata {
  return { title, description, openGraph: { title, description, url, siteName: "Faizi Fifita", type } };
}

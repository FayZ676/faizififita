import type { Metadata } from "next";
import type { ReactNode } from "react";
import { pageMetadata } from "../metadata";
import { Footer, Top } from "../site";
import { formatDate, post } from "./posts";

export function postMetadata(slug: string): Metadata {
  const { title, description } = post(slug);
  return pageMetadata({ title, description, url: `/blog/${slug}`, type: "article" });
}

// What every post shares: its title, dates and a word on where it came from, then the post at a reading width
export function PostPage({ slug, about, children }: { slug: string; about: ReactNode; children: ReactNode }) {
  const { title, date, updated } = post(slug);
  return (
    <>
      <Top
        section="blog"
        title={title}
        tagline={
          <span className="dates">
            <time dateTime={date}>{formatDate(date)}</time>
            {updated && (
              <>
                {" "}
                · Updated <time dateTime={updated}>{formatDate(updated)}</time>
              </>
            )}
          </span>
        }
      >
        <p>{about}</p>
      </Top>

      <main className="width">
        <article className="post">{children}</article>
      </main>

      <Footer />
    </>
  );
}

import type { Metadata } from "next";
import { ArrowRightIcon } from "../icons";
import { pageMetadata } from "../metadata";
import { Footer, Top } from "../site";
import { Section } from "../ui";
import { formatDate, posts } from "./posts";

export const metadata: Metadata = pageMetadata({
  title: "Blog — Faizi Fifita",
  description: "Claude interviews me about the things I build, then writes up what I said.",
  url: "/blog",
});

export default function BlogPage() {
  return (
    <>
      <Top section="blog" symbol="speech" title="Blog" tagline="Interviews about what I build.">
        <p>
          For each piece, Claude interviews me about one of my projects, then writes it up. The quotes are mine, and the
          questions and the writing are Claude's.
        </p>
      </Top>

      <main className="width">
        <Section title="Posts">
          <ul className="shots">
            {posts.map((post) => (
              <li key={post.slug}>
                <a className="post-card" href={`/blog/${post.slug}`}>
                  <time dateTime={post.date}>{formatDate(post.date)}</time>
                  <h3>
                    {post.title}
                    <ArrowRightIcon className="icon" />
                  </h3>
                  <p>{post.description}</p>
                </a>
              </li>
            ))}
          </ul>
        </Section>
      </main>

      <Footer />
    </>
  );
}

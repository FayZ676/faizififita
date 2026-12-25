import type { Metadata } from "next";
import { pageMetadata } from "../metadata";
import { Features, More, ProductPage, Shots, type Feature, type Shot } from "../product";
import { Button } from "../ui";
import { latestTimesSource } from "./release";

export const metadata: Metadata = pageMetadata({
  title: "The Latest Times — news about what you care about",
  description:
    "News about what you care about, and nothing else. Tell The Latest Times your interests in your own words, and AI finds the stories that fit. Host your own.",
  url: "/latesttimes",
});

const shots: Shot[] = [
  {
    title: "Laid out like a newspaper",
    text: "The biggest story leads, under a wide picture, and the rest follow by size.",
    src: "/latesttimes/front.webp",
    alt: "The Latest Times laid out like a newspaper: a lead story about fast-spinning asteroids under a wide picture.",
    width: 1600,
    height: 1424,
  },
  {
    title: "In your own words",
    text: "No topics to pick from. Write what you want to read about, however you'd say it.",
    src: "/latesttimes/mine.webp",
    alt: "My Articles in The Latest Times: the interest Anything New In Space, with the stories found for it.",
    width: 1600,
    height: 1424,
    view: { y: 0.08 },
  },
  {
    title: "Sources worth reading",
    text: "About 40 of them, from TechCrunch and Wired to Quanta Magazine and MIT News.",
    src: "/latesttimes/mine.webp",
    alt: "Two stories in The Latest Times, from Quanta Magazine and TechCrunch.",
    width: 1600,
    height: 1424,
    view: { x: 0.262, y: 0.145, width: 0.738 },
  },
  {
    title: "Share a story",
    text: "Copy a link, and anyone can open the story. They don't need an account.",
    src: "/latesttimes/story.webp",
    alt: "A story opened in The Latest Times: its headline, picture and summary, with a link to the article and a button to copy a link to share.",
    width: 1600,
    height: 1424,
    view: { x: 0.13, y: 0.18, width: 0.74 },
  },
];

const features: Feature[] = [
  {
    title: "AI does the sorting",
    symbol: "sparkle",
    text: "It goes through the news for each of your interests and leaves out what doesn't fit.",
  },
  {
    title: "Yours to run",
    symbol: "server",
    text: "Host it yourself on the free plans of Vercel and Supabase, plus a few cents a day for the AI.",
  },
];

const more = ["No ads", "Stories you've read step aside", "Search the news", "Light and dark"];

export default function LatestTimesPage() {
  return (
    <ProductPage
      slug="latesttimes"
      about={
        <>
          <p>
            Tell it what you're interested in, in your own words. It reads the news for you and keeps the stories that
            fit.
          </p>
          <p>Host your own. The source and a setup guide are on GitHub.</p>
        </>
      }
      actions={
        <Button kind="github" href={latestTimesSource}>
          View on GitHub
        </Button>
      }
    >
      <Shots shots={shots} />
      <Features features={features} />
      <More features={more} />
    </ProductPage>
  );
}

import type { Metadata } from "next";
import { phoneSize } from "../frame";
import { pageMetadata } from "../metadata";
import { Features, More, ProductPage, Shots, type Feature, type Shot } from "../product";
import { Button } from "../ui";
import { unreelAppStore } from "./release";

export const metadata: Metadata = pageMetadata({
  title: "Unreel — social media without ads, AI or algorithms",
  description:
    "Social media without ads, AI or algorithms. Unreel works with Instagram and YouTube on iPhone, and you choose what it hides.",
  url: "/unreel",
});

const shots: Shot[] = [
  {
    title: "No Reels. No Shorts.",
    text: "Nothing to swipe through forever. Or hide every video, not just the short ones.",
    src: "/unreel/main.webp",
    alt: "Unreel's switches on iPhone to hide people you don't follow, Reels, videos and ads.",
    ...phoneSize,
    view: { y: 0.635 },
  },
  {
    title: "A hard daily limit",
    text: "When your time's up, the app closes until tomorrow. No snooze.",
    src: "/unreel/main.webp",
    alt: "A 30-minute daily limit set for Instagram in Unreel.",
    ...phoneSize,
    view: { y: 0.375 },
  },
  {
    title: "The real app, blocked",
    text: "Block the app itself with Screen Time. Open it, and you land in Unreel instead.",
    src: "/unreel/setup.webp",
    alt: "Unreel offering to block the Instagram app on iPhone, so that opening it brings you to Unreel.",
    ...phoneSize,
    view: { y: 0.275 },
  },
  {
    title: "Your time today on each app",
    text: "See how much of your limit you've used, and how many filters are on.",
    src: "/unreel/home.webp",
    alt: "Unreel's home on iPhone: Instagram at 21 minutes of its 30-minute limit and YouTube at 8 minutes today, both blocked.",
    ...phoneSize,
    view: { y: 0.065 },
  },
];

const features: Feature[] = [
  {
    title: "No ads. No AI.",
    symbol: "ban",
    text: "Hide sponsored posts and the ads in your feeds, and posts labeled as made with AI.",
  },
  {
    title: "No algorithms. No strangers.",
    symbol: "people",
    text: "Only the people you follow and the channels you subscribe to. No Explore, no suggestions, no recommended videos.",
  },
  {
    title: "No account. No tracking.",
    symbol: "lock",
    text: "Nothing to sign up for and nothing collected. Everything stays on your iPhone.",
  },
];

const more = [
  "No autoplay",
  "No thumbnails or comments, if you like",
  "Grayscale, so it's less eye-catching",
  "Your messages, still there",
  "Back to Unreel in one tap",
  "All free",
];

export default function UnreelPage() {
  return (
    <ProductPage
      slug="unreel"
      about={
        <>
          <p>
            Unreel works with Instagram and YouTube. You choose what it hides, and what's left is what you came for: the
            people you follow, the channels you subscribe to, and your messages. Then a daily limit you set, and it
            closes.
          </p>
        </>
      }
      actions={
        <Button kind="external" href={unreelAppStore}>
          View on the App Store
        </Button>
      }
    >
      <Shots shots={shots} />
      <Features title="What you leave behind" features={features} />
      <More
        features={more}
        note="Unreel is not affiliated with, endorsed by or sponsored by Instagram, Meta, YouTube or Google. You sign in to your own accounts on their websites, inside Unreel."
      />
    </ProductPage>
  );
}

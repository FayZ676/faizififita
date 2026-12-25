import type { Metadata } from "next";
import { phoneSize } from "../frame";
import { pageMetadata } from "../metadata";
import { Features, More, ProductPage, Shots, type Feature, type Shot } from "../product";
import { Button, Section } from "../ui";
import { VersesInterview } from "./interview";
import { versesAppStore } from "./release";

export const metadata: Metadata = pageMetadata({
  title: "Verses — know your prayers by heart",
  description:
    "Know your prayers by heart. Verses hides the words you know, then listens on your iPhone while you say the prayer out loud.",
  url: "/verses",
});

const shots: Shot[] = [
  {
    title: "Hide what you know",
    text: "Tap a word to hide it, or glide across a line to hide several. Or tap Hide and it picks a few in the paragraph you're on.",
    src: "/verses/prayer.webp",
    alt: "A prayer in Verses on iPhone, with the words already hidden shown lighter.",
    ...phoneSize,
    view: { y: 0.145 },
  },
  {
    title: "It hears every word",
    text: "Say the prayer out loud and a listener that runs entirely on your iPhone follows you word by word. It can tell Thy from my, and if you miss a word twice, it shows it to you.",
    src: "/verses/recite.webp",
    alt: "Verses on iPhone while reciting: the hidden words wait as lines for you to say them.",
    ...phoneSize,
    view: { y: 0.46 },
  },
  {
    title: "The writings, built in",
    text: "225 prayers, all 153 Hidden Words and 249 Ruhi quotations, plus other writings of Bahá'u'lláh, 'Abdu'l-Bahá and the Báb. Search for a line you half remember, or paste your own.",
    src: "/verses/writings.webp",
    alt: "The writings in Verses on iPhone: search, paste your own text, and the prayers, each kind with a count.",
    ...phoneSize,
    view: { y: 0.12 },
  },
  {
    title: "How far along you are",
    text: "Your library shows how much of each prayer you have hidden so far.",
    src: "/verses/library-dark.webp",
    alt: "The Verses library on iPhone in dark mode: prayers, each with how much of it is hidden.",
    ...phoneSize,
    view: { y: 0.065 },
  },
];

const features: Feature[] = [
  {
    title: "Just you and the prayer",
    symbol: "mic",
    text: "Tap Recite and everything else fades away, so only the prayer is left. Tap the page when you want to stop.",
  },
  {
    title: "The whole prayer on one page",
    symbol: "page",
    text: "Words you hide stay on the page, a little lighter, so you can always see what you've hidden. They go away only while you recite.",
  },
  {
    title: "Stays on your iPhone",
    symbol: "lock",
    text: "No account, no sign-in and no ads. Your prayers, your progress and your voice never leave your iPhone.",
  },
];

const more = [
  "Start from any paragraph",
  "Achievements for each kind of prayer",
  "Daily reminders",
  "Archive the prayers you know",
  "Small, Medium or Large text",
  "Light, Dark or System appearance",
  "Names like Aḥmad set in the prayer's own type",
  "A welcome tour",
];

export default function VersesPage() {
  return (
    <ProductPage
      slug="verses"
      about={
        <>
          <p>
            Hide the words you know. Say the prayer out loud. Come back and hide a few more, until the page is empty and
            the prayer is yours.
          </p>
          <p>
            It listens for every word, with a speech model that runs on the iPhone itself. Nothing you say leaves your
            phone.
          </p>
        </>
      }
      actions={
        <Button kind="external" href={versesAppStore}>
          View on the App Store
        </Button>
      }
    >
      <Shots shots={shots} />
      <Features features={features} />
      <More features={more} />
      <Section title="Interview">
        <p className="lead">Bahá'í Blog sat down with me to talk about Verses.</p>
        <VersesInterview />
      </Section>
    </ProductPage>
  );
}

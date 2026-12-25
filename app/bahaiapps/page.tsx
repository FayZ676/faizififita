import type { Metadata } from "next";
import { desktopSize } from "../frame";
import { pageMetadata } from "../metadata";
import { Features, More, ProductPage, Shots, type Feature, type Shot } from "../product";
import { Button } from "../ui";
import { bahaiAppsUrl } from "./release";

export const metadata: Metadata = pageMetadata({
  title: "Bahá'í Apps — apps made by Bahá'ís, all in one place",
  description:
    "Apps made by Bahá'ís, all in one place. Find one for prayer, study, the Badí' calendar and more, ask for one someone should build, or add your own.",
  url: "/bahaiapps",
});

const shots: Shot[] = [
  {
    title: "Find one by what it's for",
    text: "Search, or pick a topic: prayer, the Writings, the calendar, music, community life, games and more.",
    src: "/bahaiapps/catalog.webp",
    alt: "The Bahá'í Apps catalog: a search bar above a grid of apps, each with its icon and a line about it.",
    ...desktopSize,
    view: { x: 0.075, y: 0.08, width: 0.6 },
  },
  {
    title: "A page for every app",
    text: "What it does, who made it, its screenshots, and where to get it on your phone or the web.",
    src: "/bahaiapps/app.webp",
    alt: "An app's page in Bahá'í Apps: Verses, with a button to the App Store, its developer, platforms and topics, and its screenshots.",
    ...desktopSize,
    view: { x: 0.07, y: 0.11, width: 0.7 },
  },
  {
    title: "Ask for an app",
    text: "Post the app you wish existed and vote for other people's ideas. Developers look there for what to build.",
    src: "/bahaiapps/ideas.webp",
    alt: "The ideas board in Bahá'í Apps: a box asking what app you wish existed, above ideas people have shared, each with its votes.",
    ...desktopSize,
    view: { y: 0.13, width: 0.82 },
  },
  {
    title: "Add your own",
    text: "It's free. Paste a link to your app and most of the listing fills itself in.",
    src: "/bahaiapps/submit.webp",
    alt: "Adding an app to Bahá'í Apps, in five short steps that start with pasting a link to it.",
    ...desktopSize,
    view: { x: 0.09, y: 0.13, width: 0.72 },
  },
];

const features: Feature[] = [
  {
    title: "In your language",
    symbol: "globe",
    text: "See only the apps that work in the language you use.",
  },
  {
    title: "Over 70 apps",
    symbol: "bahaiapps",
    text: "For iPhone, Android and the web. Every new one is looked over before it's listed.",
  },
  {
    title: "No account",
    symbol: "lock",
    text: "Not to browse, not to vote, and not to add an app. Developers manage theirs from a private link.",
  },
];

const more = ["Write to an app's developer", "Search or add apps from your AI assistant"];

export default function BahaiAppsPage() {
  return (
    <ProductPage
      slug="bahaiapps"
      about={
        <>
          <p>
            Bahá'ís all over the world make apps for prayer, study, the Badí' calendar and more. This is where to find
            them, ask for one that doesn't exist yet, or add your own.
          </p>
        </>
      }
      actions={
        <Button kind="external" href={bahaiAppsUrl}>
          Browse the apps
        </Button>
      }
    >
      <Shots shots={shots} />
      <Features features={features} />
      <More features={more} note="Independent and community-made. Not an official site of the Bahá'í Faith." />
    </ProductPage>
  );
}

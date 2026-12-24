import type { Metadata } from "next";
import { ExternalIcon, GridIcon, LanguagesIcon, LaptopIcon, LightbulbIcon, LockIcon, PlusIcon, SearchIcon } from "../icons";
import { Gallery, type Shot } from "../gallery";
import { Features, Intro, ProductPage, Showcase, ShowcaseText, type Feature } from "../product";
import { bahaiAppsUrl } from "./release";

const description =
  "Apps made by Bahá'ís, all in one place. Find one for prayer, study, the Badí' calendar and more, ask for one someone should build, or add your own.";

export const metadata: Metadata = {
  title: "Bahá'í Apps — apps made by Bahá'ís, all in one place",
  description,
  openGraph: {
    title: "Bahá'í Apps — apps made by Bahá'ís, all in one place",
    description,
    url: "/bahaiapps",
    siteName: "Faizi Fifita",
    type: "website",
  },
};

const features: Feature[] = [
  {
    title: "Find one by what it's for",
    icon: SearchIcon,
    text: "Search, or pick a topic: prayer, the Writings, the calendar, music, community life, games and more.",
  },
  {
    title: "In your language",
    icon: LanguagesIcon,
    text: "See only the apps that work in the language you use.",
  },
  {
    title: "A page for every app",
    icon: GridIcon,
    text: "What it does, who made it, its screenshots, and where to get it on your phone or the web.",
  },
  {
    title: "Ask for an app",
    icon: LightbulbIcon,
    text: "Post the app you wish existed and vote for other people's ideas. Developers look there for what to build.",
  },
  {
    title: "Add your own",
    icon: PlusIcon,
    text: "It's free. Paste a link to your app and most of the listing fills itself in.",
  },
  {
    title: "No account",
    icon: LockIcon,
    text: "Not to browse, not to vote, and not to add an app. Developers manage theirs from a private link.",
  },
];

const moreFeatures = [
  "Over 70 apps",
  "iPhone, Android and the web",
  "Every new app is looked over before it's listed",
  "Write to an app's developer",
  "Search or add apps from your AI assistant",
];

const shot = { width: 1600, height: 1135, className: "mac" };

// Finding an app, then its page, then asking for one and adding one
const shots: Shot[] = [
  {
    src: "/bahaiapps/catalog.webp",
    alt: "The Bahá'í Apps catalog: a search bar with topic and language filters above a grid of apps, each with its icon and a line about it.",
    ...shot,
  },
  {
    src: "/bahaiapps/app.webp",
    alt: "An app's page in Bahá'í Apps: Verses, with a button to the App Store, its developer, platforms and topics, and its screenshots.",
    ...shot,
  },
  {
    src: "/bahaiapps/ideas.webp",
    alt: "The ideas board in Bahá'í Apps: a box asking what app you wish existed, above ideas people have shared, each with its votes.",
    ...shot,
  },
  {
    src: "/bahaiapps/submit.webp",
    alt: "Adding an app to Bahá'í Apps, in five short steps that start with pasting a link to it.",
    ...shot,
  },
];

export default function BahaiAppsPage() {
  return (
    <ProductPage>
      <Intro name="Bahá'í Apps" tagline="Apps made by Bahá'ís, all in one place.">
        <p className="bio">
          Bahá'ís all over the world make apps for prayer, study, the Badí' calendar and more. This is where to find
          them, ask for one that doesn't exist yet, or add your own.
        </p>
      </Intro>

      <Showcase title="In your browser" icon={LaptopIcon}>
        <ShowcaseText
          actions={
            <>
              <div className="actions">
                <a className="button" href={bahaiAppsUrl}>
                  Browse the apps
                  <ExternalIcon className="icon" />
                </a>
              </div>
              <p className="note">Independent and community-made. Not an official site of the Bahá'í Faith.</p>
            </>
          }
        >
          On your phone or your computer. Free.
        </ShowcaseText>
        <Gallery shots={shots} label="Bahá'í Apps" className="stage" />
      </Showcase>

      <Features features={features} more={moreFeatures} />
    </ProductPage>
  );
}

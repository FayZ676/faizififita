import type { Metadata } from "next";
import { GitHubIcon, LaptopIcon, NewspaperIcon, PencilIcon, RssIcon, ServerIcon, ShareIcon, SparklesIcon } from "../icons";
import { Gallery, type Shot } from "../gallery";
import { Features, Intro, ProductPage, Showcase, ShowcaseText, type Feature } from "../product";
import { latestTimesSource } from "./release";

const description =
  "News about what you care about, and nothing else. Tell The Latest Times your interests in your own words, and AI finds the stories that fit. Host your own.";

export const metadata: Metadata = {
  title: "The Latest Times — news about what you care about",
  description,
  openGraph: {
    title: "The Latest Times — news about what you care about",
    description,
    url: "/latesttimes",
    siteName: "Faizi Fifita",
    type: "website",
  },
};

const features: Feature[] = [
  {
    title: "In your own words",
    icon: PencilIcon,
    text: "No topics to pick from. Write what you want to read about, however you'd say it.",
  },
  {
    title: "AI does the sorting",
    icon: SparklesIcon,
    text: "It leaves out what doesn't fit, and every story it keeps says why you're seeing it.",
  },
  {
    title: "Laid out like a newspaper",
    icon: NewspaperIcon,
    text: "The story that fits you best leads, under a wide picture, and the rest follow by size.",
  },
  {
    title: "Sources worth reading",
    icon: RssIcon,
    text: "About 40 of them, from TechCrunch and Wired to Quanta Magazine and MIT News.",
  },
  {
    title: "Share a story",
    icon: ShareIcon,
    text: "Copy a link, and anyone can open the story. They don't need an account.",
  },
  {
    title: "Yours to run",
    icon: ServerIcon,
    text: "Host it yourself on the free plans of Vercel and Supabase, plus a few cents a day for the AI.",
  },
];

const moreFeatures = ["No ads", "Stories you've read step aside", "Search the news", "Light and dark"];

const shot = { width: 1600, height: 1397, className: "mac" };

// The front page, then your own interests, then a story opened
const shots: Shot[] = [
  {
    src: "/latesttimes/front.webp",
    alt: "The Latest Times laid out like a newspaper: its name and the date at the top, then a lead story about SpaceX's Starship under a wide picture.",
    ...shot,
  },
  {
    src: "/latesttimes/mine.webp",
    alt: "My Articles in The Latest Times: two interests, Anything new in space and Discoveries in physics and biology, each with the stories found for it.",
    ...shot,
  },
  {
    src: "/latesttimes/story.webp",
    alt: "A story opened in The Latest Times: its headline, picture and summary, why it was picked, a link to the article and a button to copy a link to share.",
    ...shot,
  },
];

export default function LatestTimesPage() {
  return (
    <ProductPage>
      <Intro name="The Latest Times" tagline="News about what you care about, and nothing else.">
        <p className="bio">
          Tell it what you're interested in, in your own words. It reads the news for you and keeps the stories that
          fit.
        </p>
      </Intro>

      <Showcase title="In your browser" icon={LaptopIcon}>
        <ShowcaseText
          actions={
            <div className="actions">
              <a className="button" href={latestTimesSource}>
                <GitHubIcon className="icon" />
                View on GitHub
              </a>
            </div>
          }
        >
          Host your own. The source and a setup guide are on GitHub.
        </ShowcaseText>
        <Gallery shots={shots} label="The Latest Times" className="stage" />
      </Showcase>

      <Features features={features} more={moreFeatures} />
    </ProductPage>
  );
}

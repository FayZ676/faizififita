import type { Metadata } from "next";
import { pageMetadata } from "../metadata";
import { Features, More, ProductPage, Shots, type Feature, type Shot } from "../product";
import { Button } from "../ui";

export const metadata: Metadata = pageMetadata({
  title: "/job — stop scrolling job boards",
  description:
    "Stop scrolling job boards. /job finds companies building what you've built, the openings there that fit you, and who to write to. Free and open source, on Claude Code.",
  url: "/job",
});

const shots: Shot[] = [
  {
    title: "Companies building what you've built",
    text: "Reads the news for companies working on the same problems as your projects.",
    src: "/job/feed.webp",
    alt: "The /job dashboard: a feed of companies found in the news, each with why it matches one of your projects.",
    width: 1600,
    height: 1440,
    view: { y: 0.1 },
  },
  {
    title: "A page for every company",
    text: "The news that turned it up, the openings that fit you, and the people to write to.",
    src: "/job/company.webp",
    alt: "Deepgram's page in /job: a news story about its voice AI matched to a transcription project, and a Solutions Architect opening.",
    width: 1600,
    height: 992,
    view: { x: 0.03, y: 0.03, width: 0.8 },
  },
  {
    title: "Openings that fit",
    text: "Their jobs, judged against your profile and the instructions you give it in plain words.",
    src: "/job/job.webp",
    alt: "A Solutions Architect opening at Deepgram in /job, with its location, pay and posting.",
    width: 1600,
    height: 1072,
    view: { x: 0.03, y: 0.05, width: 0.84 },
  },
  {
    title: "Applications filled in",
    text: "Left open in your browser for you to check and submit. It never clicks submit.",
    src: "/job/job.webp",
    alt: "The apply and contact buttons on an opening in /job.",
    width: 1600,
    height: 1072,
    view: { x: 0.04, y: 0.12, width: 0.59 },
  },
];

const features: Feature[] = [
  {
    title: "Who to write to",
    symbol: "people",
    text: "The people at each company worth reaching, and their email addresses.",
  },
  {
    title: "Cold emails, drafted with you",
    symbol: "mail",
    text: "Written in your voice from what you've actually done, and left for you to send.",
  },
  {
    title: "A resume for every job",
    symbol: "page",
    text: "Tailored to the posting, without stretching a single fact.",
  },
];

const more = [
  "Never makes things up: what your profile can't answer gets asked, not guessed",
  "Runs on your computer, with no account and no server",
];

const source = "https://github.com/slashjob/job";

const install =
  "Install /job: clone https://github.com/slashjob/job.git into ~/.claude/skills/job, then follow ~/.claude/skills/job/references/install.md";

export default function JobPage() {
  return (
    <ProductPage
      slug="job"
      about={
        <>
          <p>
            /job finds companies in the news building what you've already built, the openings there that fit you, and
            the people to write to. Then it helps you write to them. Free and open source, on Claude Code.
          </p>
          <p>
            You'll need <a href="https://code.claude.com/docs/en/quickstart">Claude Code</a> and Chrome or Edge. Paste
            this into Claude Code and it walks you through the rest in about 10 to 15 minutes.
          </p>
          <p className="snippet">{install}</p>
        </>
      }
      actions={
        <Button kind="github" href={source}>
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

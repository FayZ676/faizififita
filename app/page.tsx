import type { CSSProperties, ReactNode } from "react";
import { latestRelease } from "./release";
import { ReleaseNote } from "./release-note";
import { DownloadIcon, ExternalIcon, GitHubIcon, MailIcon } from "./icons";
import { quillAppStore, quillDownload, quillRelease } from "./quill/release";
import { triviaUrl } from "./trivia/release";
import { versesAppStore } from "./verses/release";
import { microFitAppStore } from "./microfit/release";
import { ContactLink } from "./contact";
import { Footer, Nav } from "./site";

type Link = { label: string; href: string };

type Project = {
  name: string;
  description: ReactNode;
  // "download" saves a file, "github" opens the repo, "external" opens another site
  // Left out until there's somewhere to send people, like an app still in App Review
  action?: Link & { kind: "download" | "github" | "external"; note?: string };
  // Another way to get it, shown beside the first, just as prominent
  also?: NonNullable<Project["action"]>;
  // A GitHub repo and release download whose version and size join the note
  release?: { repo: string; asset: string };
  // The app's icon, shown beside its name
  icon?: string;
  // A page of its own that the name and screenshot link to
  page?: string;
  media: { src: string; alt: string; width: number; height: number };
  // The project's own color, light and dark: it fills its card's buttons, and links and focus rings there take it when you point at them
  accent: { light: string; dark: string };
};

const projects: Project[] = [
  {
    name: "Unreel",
    accent: { light: "#1c1e22", dark: "#f5f0e6" },
    description:
      "An iPhone app for Instagram and YouTube without the endless scroll. See posts from people you follow and videos from channels you subscribe to, with no Reels, Shorts, ads or strangers, and a daily limit you set. Free, with no account.",
    page: "/unreel",
    icon: "/unreel/icon.webp",
    media: {
      src: "/unreel/main.webp",
      alt: "Unreel's Instagram settings on iPhone: block the Instagram app, a 30-minute daily limit, and switches to hide people you don't follow, Reels, videos and ads.",
      width: 736,
      height: 1600,
    },
  },
  {
    name: "Micro Fit",
    accent: { light: "#ff5a36", dark: "#ff5a36" },
    description:
      "An iPhone app for tiny workouts all day long. One exercise at a time, a few reps whenever you have a minute, and it adjusts as you get stronger. No equipment, no accounts, no ads.",
    action: {
      label: "View on the App Store",
      href: microFitAppStore,
      kind: "external",
    },
    page: "/microfit",
    icon: "/microfit/icon.webp",
    media: {
      src: "/microfit/today.webp",
      alt: "Micro Fit on iPhone: a wheel of exercises with a 20-second wall sit in the middle, the day's 58 points in the corner, and the Complete button.",
      width: 736,
      height: 1600,
    },
  },
  {
    name: "Verses",
    accent: { light: "#2f6e5b", dark: "#c89a5a" },
    description:
      "An iPhone and iPad app for memorizing Bahá'í prayers by hiding the words you know and saying them out loud.",
    action: {
      label: "View on the App Store",
      href: versesAppStore,
      kind: "external",
    },
    page: "/verses",
    icon: "/verses/icon.webp",
    media: {
      src: "/verses/prayer.webp",
      alt: "A prayer in Verses on iPhone, with the words already hidden shown lighter, above the Hide and Recite buttons.",
      width: 736,
      height: 1600,
    },
  },
  {
    name: "Bahá'í Daily Trivia",
    accent: { light: "#6f63d6", dark: "#a99cff" },
    description:
      "A daily Bahá'í trivia game. Five new questions every day, from easy to hard, and everyone gets the same ones. Every question cites its source in the Bahá'í Reference Library.",
    action: { label: "Play today's questions", href: triviaUrl, kind: "external" },
    page: "/trivia",
    icon: "/trivia/icon.svg",
    media: {
      src: "/trivia/answered.webp",
      alt: "A question answered right in Bahá'í Daily Trivia, with why it's right and a link to the passage in the Will and Testament of 'Abdu'l-Bahá.",
      width: 1600,
      height: 1135,
    },
  },
  {
    name: "Bahá'í Apps",
    accent: { light: "#0068d6", dark: "#52a8ff" },
    description:
      "A directory of apps made by Bahá'ís, for prayer, study, the calendar, and more. Search by topic and language, share an idea for an app someone should build, or add your own.",
    action: { label: "Browse the apps", href: "https://www.bahaiapps.com", kind: "external" },
    media: {
      src: "/bahaiapps/catalog.webp",
      alt: "The Bahá'í Apps catalog: a search bar with topic and language filters above a grid of apps, each with its icon and a line about it.",
      width: 1600,
      height: 1135,
    },
  },
  {
    name: "Quill",
    accent: { light: "#f26a2b", dark: "#f26a2b" },
    description: (
      <>
        Quill is a minimal Markdown editor that combines my favorite parts of{" "}
        <a href="https://ia.net/writer">iA Writer</a> and <a href="https://obsidian.md">Obsidian</a> plus some of my own
        thoughtful conveniences. Everything you write is a plain Markdown file in a folder you choose.
      </>
    ),
    action: {
      label: "Download for Mac",
      href: quillDownload,
      kind: "download",
      note: "macOS 13 or later",
    },
    also: { label: "App Store", href: quillAppStore, kind: "external" },
    release: quillRelease,
    page: "/quill",
    icon: "/quill/icon.webp",
    media: {
      src: "/quill/mac-filetree.webp",
      alt: "Quill on the Mac with an Obsidian journal open: nested folders in the sidebar, each with a count of what it holds.",
      width: 1600,
      height: 1135,
    },
  },
  {
    name: "/job",
    accent: { light: "#e27042", dark: "#e27042" },
    description:
      "A free, open-source job search and networking tool that runs on Claude Code and Next JS. It finds leads, their email addresses, and helps you draft cold emails.",
    action: { label: "View on GitHub", href: "https://github.com/slashjob/job", kind: "github" },
    page: "/job",
    icon: "/job/icon.svg",
    media: {
      src: "/job/feed.webp",
      alt: "The /job dashboard: a feed of companies found in the news, each with why it matches one of your projects.",
      width: 1600,
      height: 1440,
    },
  },
];

function Media({ media }: { media: Project["media"] }) {
  const portrait = media.height > media.width;
  return (
    <img
      src={media.src}
      alt={media.alt}
      width={media.width}
      height={media.height}
      loading="lazy"
      className={portrait ? "portrait" : undefined}
    />
  );
}

function ActionButton({ action }: { action: NonNullable<Project["action"]> }) {
  return (
    <a className="button" href={action.href}>
      {action.kind === "download" && <DownloadIcon className="icon" />}
      {action.kind === "github" && <GitHubIcon className="icon" />}
      {action.label}
      {action.kind === "external" && <ExternalIcon className="icon" />}
    </a>
  );
}

// The project's anchor, for links straight to it: "Audiobook generator" is #audiobook-generator, "Bahá'í" is #bahai
function slug(name: string) {
  return name
    .normalize("NFD")
    .replace(/[̀-ͯ'’]/g, "")
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-|-$/g, "");
}

export default async function Home() {
  const releases = await Promise.all(
    projects.map((project) => project.release && latestRelease(project.release.repo, project.release.asset)),
  );

  return (
    <>
      <Nav />

      <main>
        <header className="intro">
          <img className="portrait-photo" src="/faizi.webp" alt="Faizi, smiling, against an orange background" width={400} height={400} />
          <h1>Building is my love language.</h1>
          <p className="bio">
            I'm Faizi, a software engineer, husband, and dad of two boys. My day job is
            building AI tools for banking and finance. Outside of work I build things to make my life and the lives of
            the people I care about a little better.
          </p>
          <p className="bio">
            Every app I make is my way of saying <i>I have this problem too and I made you something</i>.
          </p>
          <div className="actions">
            <ContactLink className="button secondary" icon={<MailIcon className="icon" />}>
              Email me
            </ContactLink>
          </div>
        </header>

        <h2 className="section-title">Projects</h2>
        {projects.map((project, i) => (
          <article
            key={project.name}
            id={slug(project.name)}
            className="project"
            style={{ "--accent-light": project.accent.light, "--accent-dark": project.accent.dark } as CSSProperties}
          >
            {project.page ? (
              <a className="plate" href={project.page} aria-label={`More about ${project.name}`}>
                <Media media={project.media} />
              </a>
            ) : (
              <div className="plate">
                <Media media={project.media} />
              </div>
            )}
            <div className="details">
              <h3>
                {project.icon && (
                  <img className="project-icon" src={project.icon} alt="" width={256} height={256} loading="lazy" />
                )}
                <a
                  className={project.page ? "anchor page" : "anchor"}
                  href={project.page ?? `#${slug(project.name)}`}
                >
                  {project.name}
                </a>
              </h3>
              <p>{project.description}</p>
              {project.action && (
                <div className="actions">
                  <ActionButton action={project.action} />
                  {project.also && <ActionButton action={project.also} />}
                </div>
              )}
              {project.release ? (
                <ReleaseNote {...project.release} note={project.action?.note ?? ""} initial={releases[i] ?? null} />
              ) : (
                project.action?.note && <p className="note">{project.action.note}</p>
              )}
            </div>
          </article>
        ))}
      </main>

      <Footer />
    </>
  );
}

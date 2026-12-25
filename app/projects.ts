import type { SymbolName } from "./symbols";
import type { Platform } from "./ui";
import { desktopSize, phoneSize, type View } from "./frame";

export type Project = {
  // Its page's address, its anchor on the homepage and its symbol all share this name
  slug: SymbolName;
  name: string;
  tagline: string;
  // What it runs on, in words and as an icon
  where: string;
  platform: Platform;
  // Its symbol's color
  color: string;
  image: { src: string; alt: string; width: number; height: number; view: View };
};

// In the order the homepage lists them
export const projects: Project[] = [
  {
    slug: "unreel",
    name: "Unreel",
    tagline: "Social media without ads, AI or algorithms.",
    where: "iPhone",
    platform: "phone",
    color: "#1c1e22",
    image: {
      src: "/unreel/main.webp",
      alt: "Unreel's Instagram settings on iPhone, with the Instagram app blocked.",
      ...phoneSize,
      view: { y: 0.06 },
    },
  },
  {
    slug: "microfit",
    name: "Micro Fit",
    tagline: "Get fit in minutes. No gym required.",
    where: "iPhone",
    platform: "phone",
    color: "#ff5a36",
    image: {
      src: "/microfit/today.webp",
      alt: "Micro Fit on iPhone: a wheel of exercises with a 20-second wall sit in the middle.",
      ...phoneSize,
      view: { y: 0.35 },
    },
  },
  {
    slug: "verses",
    name: "Verses",
    tagline: "Know your prayers by heart.",
    where: "iPhone and iPad",
    platform: "phone",
    color: "#2f6e5b",
    image: {
      src: "/verses/prayer.webp",
      alt: "A prayer in Verses on iPhone, with the words already hidden shown lighter.",
      ...phoneSize,
      view: { y: 0.07 },
    },
  },
  {
    slug: "trivia",
    name: "Bahá'í Daily Trivia",
    tagline: "Learn the Faith, five questions a day.",
    where: "Web",
    platform: "web",
    color: "#6f63d6",
    image: {
      src: "/trivia/answered.webp",
      alt: "A question answered right in Bahá'í Daily Trivia, with why it's right and a link to the passage it comes from.",
      ...desktopSize,
      view: { x: 0.2, y: 0.24, width: 0.6 },
    },
  },
  {
    slug: "bahaiapps",
    name: "Bahá'í Apps",
    tagline: "Apps made by Bahá'ís, all in one place.",
    where: "Web",
    platform: "web",
    color: "#0068d6",
    image: {
      src: "/bahaiapps/catalog.webp",
      alt: "The Bahá'í Apps catalog: a search bar above a grid of apps, each with its icon and a line about it.",
      ...desktopSize,
      view: { x: 0.05, width: 0.9 },
    },
  },
  {
    slug: "quill",
    name: "Quill",
    tagline: "Write without distractions, in files you own.",
    where: "Mac, iPhone and iPad",
    platform: "laptop",
    color: "#f26a2b",
    image: {
      src: "/quill/mac-filetree.webp",
      alt: "Quill on the Mac with an Obsidian journal open: nested folders in the sidebar beside the page.",
      ...desktopSize,
      view: { width: 0.82, y: 0.05 },
    },
  },
  {
    slug: "messagereminders",
    name: "Message Reminders",
    tagline: "Never miss a birthday, a check\u2011in or a good morning.",
    where: "iPhone, not out yet",
    platform: "phone",
    color: "#157a8c",
    image: {
      src: "/messagereminders/messages.webp",
      alt: "Message Reminders on iPhone, with lists for family, birthdays and friends.",
      width: 736,
      height: 1599,
      view: { y: 0.06 },
    },
  },
  {
    slug: "latesttimes",
    name: "The Latest Times",
    tagline: "News about what you care about, and nothing else.",
    where: "Host your own",
    platform: "server",
    color: "#9a4a00",
    image: {
      src: "/latesttimes/front.webp",
      alt: "The Latest Times laid out like a newspaper, with a lead story under a wide picture.",
      width: 1600,
      height: 1424,
      view: {},
    },
  },
  {
    slug: "job",
    name: "/job",
    tagline: "Stop scrolling job boards.",
    where: "Claude Code",
    platform: "terminal",
    color: "#e27042",
    image: {
      src: "/job/feed.webp",
      alt: "The /job dashboard: a feed of companies found in the news, each with why it matches one of your projects.",
      width: 1600,
      height: 1440,
      view: { y: 0.1 },
    },
  },
];

export function project(slug: SymbolName) {
  return projects.find((project) => project.slug === slug)!;
}

// The one after it, back to the first after the last
export function nextProject(slug: SymbolName) {
  return projects[(projects.findIndex((project) => project.slug === slug) + 1) % projects.length];
}

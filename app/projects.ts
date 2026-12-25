import type { Platform } from "./ui";

export type Slug =
  | "unreel"
  | "microfit"
  | "verses"
  | "trivia"
  | "bahaiapps"
  | "quill"
  | "messagereminders"
  | "latesttimes"
  | "job";

export type Project = {
  // Its page's address and its anchor on the homepage share this name
  slug: Slug;
  name: string;
  tagline: string;
  // What it runs on, in words and as an icon
  where: string;
  platform: Platform;
  // Its app icon or, if it has none yet, its initial and color
  icon: { src: string } | { initial: "B"; color: string };
};

// In the order the homepage lists them
export const projects: Project[] = [
  {
    slug: "unreel",
    name: "Unreel",
    tagline: "Social media without ads, AI or algorithms.",
    where: "iPhone",
    platform: "phone",
    icon: { src: "/unreel/icon.webp" },
  },
  {
    slug: "microfit",
    name: "Micro Fit",
    tagline: "Get fit in minutes. No gym required.",
    where: "iPhone",
    platform: "phone",
    icon: { src: "/microfit/icon.webp" },
  },
  {
    slug: "verses",
    name: "Verses",
    tagline: "Know your prayers by heart.",
    where: "iPhone and iPad",
    platform: "phone",
    icon: { src: "/verses/icon.webp" },
  },
  {
    slug: "trivia",
    name: "Bahá'í Daily Trivia",
    tagline: "Learn the Faith, five questions a day.",
    where: "Web",
    platform: "web",
    icon: { src: "/trivia/icon.svg" },
  },
  {
    slug: "bahaiapps",
    name: "Bahá'í Apps",
    tagline: "Apps made by Bahá'ís, all in one place.",
    where: "Web",
    platform: "web",
    icon: { initial: "B", color: "#0068d6" },
  },
  {
    slug: "quill",
    name: "Quill",
    tagline: "Write without distractions, in files you own.",
    where: "Mac, iPhone and iPad",
    platform: "laptop",
    icon: { src: "/quill/icon.webp" },
  },
  {
    slug: "messagereminders",
    name: "Message Reminders",
    tagline: "Never miss a birthday, a check\u2011in or a good morning.",
    where: "iPhone, not out yet",
    platform: "phone",
    icon: { src: "/messagereminders/icon.webp" },
  },
  {
    slug: "latesttimes",
    name: "The Latest Times",
    tagline: "News about what you care about, and nothing else.",
    where: "Host your own",
    platform: "server",
    icon: { src: "/latesttimes/icon.svg" },
  },
  {
    slug: "job",
    name: "/job",
    tagline: "Stop scrolling job boards.",
    where: "Claude Code",
    platform: "terminal",
    icon: { src: "/job/icon.svg" },
  },
];

export function project(slug: Slug) {
  return projects.find((project) => project.slug === slug)!;
}

// The one after it, back to the first after the last
export function nextProject(slug: Slug) {
  return projects[(projects.findIndex((project) => project.slug === slug) + 1) % projects.length];
}

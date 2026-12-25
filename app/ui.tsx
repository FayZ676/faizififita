import type { ReactNode } from "react";
import {
  ArrowRightIcon,
  DownloadIcon,
  ExternalIcon,
  GitHubIcon,
  GlobeIcon,
  LaptopIcon,
  PhoneIcon,
  ServerIcon,
  TerminalIcon,
} from "./icons";
import type { Project } from "./projects";

// The small pieces every page shares. They hold no state, so server and client components can both use them

// Where a button leads decides its icon: in front for something you get, after for somewhere you go
const buttonIcons = {
  download: { Icon: DownloadIcon, before: true },
  github: { Icon: GitHubIcon, before: true },
  external: { Icon: ExternalIcon, before: false },
  page: { Icon: ArrowRightIcon, before: false },
};

export function Button({
  href,
  kind,
  secondary = false,
  label,
  children,
}: {
  href: string;
  kind: keyof typeof buttonIcons;
  secondary?: boolean;
  // For screen readers, when the words alone don't say where it goes
  label?: string;
  children: ReactNode;
}) {
  const { Icon, before } = buttonIcons[kind];
  return (
    <a className={secondary ? "button secondary" : "button"} href={href} aria-label={label}>
      {before && <Icon className="icon" />}
      {children}
      {!before && <Icon className="icon" />}
    </a>
  );
}

const platformIcons = {
  phone: PhoneIcon,
  laptop: LaptopIcon,
  web: GlobeIcon,
  server: ServerIcon,
  terminal: TerminalIcon,
};

export type Platform = keyof typeof platformIcons;

// What a project runs on
export function Where({ project }: { project: Project }) {
  const Icon = platformIcons[project.platform];
  return (
    <span className="where">
      <Icon className="icon" />
      {project.where}
    </span>
  );
}

export function Section({ title, id, children }: { title: string; id?: string; children: ReactNode }) {
  return (
    <section id={id}>
      <h2>{title}</h2>
      {children}
    </section>
  );
}

import type { ReactNode } from "react";
import { ContactLink } from "./contact";
import { XIcon, YouTubeIcon } from "./icons";
import { ProjectIcon } from "./project-icon";
import type { Project } from "./projects";

const social = [
  { label: "X", href: "https://x.com/faizif5a", icon: XIcon },
  { label: "YouTube", href: "https://www.youtube.com/@faizif5a", icon: YouTubeIcon },
];

// The pale peach block every page opens with: Faizi's name and photo and the links, then the page's title, what it's about
// and anything to do there. `section` marks the part of the site you're in
export function Top({
  section,
  title,
  tagline,
  project,
  actions,
  children,
}: {
  section?: "blog";
  title: ReactNode;
  tagline?: ReactNode;
  project?: Project;
  actions?: ReactNode;
  children: ReactNode;
}) {
  return (
    <header className="top">
      <div className="width">
        <nav className="nav">
          <a className="wordmark" href="/">
            <img src="/faizi.webp" alt="" width={400} height={400} />
            Faizi Fifita
          </a>
          <div className="nav-links">
            <a href="/blog" aria-current={section === "blog" ? "page" : undefined}>
              Blog
            </a>
            {social.map((link) => (
              <a key={link.label} className="social" href={link.href} aria-label={link.label}>
                <link.icon className="icon" />
              </a>
            ))}
          </div>
        </nav>
        <div className="hero">
          <div className="hero-title">
            <h1>
              {project && <ProjectIcon project={project} />}
              {title}
            </h1>
            {tagline && <p>{tagline}</p>}
          </div>
          <div className="bio">{children}</div>
          {actions && <div className="actions">{actions}</div>}
        </div>
      </div>
    </header>
  );
}

export function Footer() {
  return (
    <footer className="footer width">
      <p>© {new Date().getFullYear()} Faizi Fifita</p>
      <p className="footer-links">
        <a href="/blog">Blog</a>
        <ContactLink>Email</ContactLink>
        {social.map((link) => (
          <a key={link.label} href={link.href}>
            {link.label}
          </a>
        ))}
      </p>
    </footer>
  );
}

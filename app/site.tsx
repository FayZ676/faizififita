import type { ReactNode } from "react";
import { ContactLink } from "./contact";
import { SpeechIcon } from "./icons";
import { ProjectIcon } from "./project-icon";
import type { Project } from "./projects";
import { Dots, type SymbolName } from "./symbols";

// The pale peach block every page opens with: Faizi's name and photo and the links, then the page's title, what it's about
// and anything to do there. `section` marks the part of the site you're in
export function Top({
  section,
  title,
  tagline,
  project,
  symbol,
  actions,
  children,
}: {
  section?: "blog";
  // Left out on the homepage, where Faizi's name is the title and what it's about opens the page
  title?: ReactNode;
  tagline?: ReactNode;
  project?: Project;
  // For a page that isn't a project's
  symbol?: SymbolName;
  actions?: ReactNode;
  children: ReactNode;
}) {
  const wordmark = (
    <a className="wordmark" href="/">
      <img src="/faizi.webp" alt="" width={400} height={400} />
      Faizi Fifita
    </a>
  );
  return (
    <header className="top">
      <div className="width">
        <nav className="nav">
          {title ? wordmark : <h1>{wordmark}</h1>}
          <div className="nav-links">
            <a href="/blog" aria-current={section === "blog" ? "page" : undefined}>
              <SpeechIcon className="icon" />
              Blog
            </a>
          </div>
        </nav>
        <div className="hero">
          {title && (
            <div className="hero-title">
              <h1>
                {project && <ProjectIcon project={project} />}
                {symbol && <Dots name={symbol} />}
                {title}
              </h1>
              {tagline && <p>{tagline}</p>}
            </div>
          )}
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
      </p>
    </footer>
  );
}

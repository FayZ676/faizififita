import type { ReactNode } from "react";
import { Frame, type View } from "./frame";
import { ArrowRightIcon } from "./icons";
import { ProjectIcon } from "./project-icon";
import { nextProject, project, type Slug } from "./projects";
import { Footer, Top } from "./site";
import { Dots, type SymbolName } from "./symbols";
import { Section, Where } from "./ui";

// The pieces every project's page is built from, so the layout changes here for all of them:
// what it is, its screenshots with a feature each, a few more features, everything else in brief, then the next project

export function ProductPage({
  slug,
  about,
  actions,
  children,
}: {
  slug: Slug;
  about: ReactNode;
  actions?: ReactNode;
  children: ReactNode;
}) {
  const shown = project(slug);
  const next = nextProject(slug);
  return (
    <>
      <Top
        title={shown.name}
        tagline={shown.tagline}
        project={shown}
        actions={
          <>
            {actions}
            <Where project={shown} />
          </>
        }
      >
        {about}
      </Top>

      <main className="width">
        {children}
        <Section title="Next project">
          <a className="next" href={`/${next.slug}`}>
            <ProjectIcon project={next} />
            <span>
              <strong>{next.name}</strong>
              {next.tagline}
            </span>
            <ArrowRightIcon className="icon" />
          </a>
        </Section>
      </main>

      <Footer />
    </>
  );
}

export type Shot = {
  title: string;
  text: ReactNode;
  src: string;
  alt: string;
  width: number;
  height: number;
  view?: View;
};

// Screenshots two by two, each zoomed in on the feature named under it
export function Shots({ title = "How it works", id, shots }: { title?: string; id?: string; shots: Shot[] }) {
  return (
    <Section title={title} id={id}>
      <ul className="shots">
        {shots.map(({ title, text, ...image }) => (
          <li key={title}>
            <Frame {...image} />
            <h3>{title}</h3>
            <p>{text}</p>
          </li>
        ))}
      </ul>
    </Section>
  );
}

export type Feature = { title: string; symbol: SymbolName; text: ReactNode };

export function Features({ title = "Good to know", features }: { title?: string; features: Feature[] }) {
  return (
    <Section title={title}>
      <ul className="features">
        {features.map((feature) => (
          <li key={feature.title}>
            <Dots name={feature.symbol} />
            <h3>{feature.title}</h3>
            <p>{feature.text}</p>
          </li>
        ))}
      </ul>
    </Section>
  );
}

export function More({ features, note }: { features: string[]; note?: string }) {
  return (
    <Section title="And also">
      <ul className="more">
        {features.map((feature) => (
          <li key={feature}>{feature}</li>
        ))}
      </ul>
      {note && <p className="note">{note}</p>}
    </Section>
  );
}

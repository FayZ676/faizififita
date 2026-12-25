"use client";

import { useEffect, useRef, useState } from "react";
import { Frame } from "./frame";
import { ChevronDownIcon } from "./icons";
import { projects } from "./projects";
import { Dots } from "./symbols";
import { Button, Where } from "./ui";

// A name down to its letters: "Bahá'í Apps" and "#bahai-apps" are both "bahaiapps"
function letters(name: string) {
  return name
    .normalize("NFD")
    .toLowerCase()
    .replace(/[^a-z0-9]/g, "");
}

// How long a project takes to open. globals.css has the same time as --slow
const openingTime = 320;

// Keeps something where it is on the screen while the page above it changes height, until you scroll yourself
function holdInPlace(element: HTMLElement) {
  const { top } = element.getBoundingClientRect();
  const end = performance.now() + openingTime + 50;
  const scrolling = new AbortController();
  for (const type of ["wheel", "touchmove", "keydown"]) {
    window.addEventListener(type, () => scrolling.abort(), { passive: true, signal: scrolling.signal });
  }
  function step(now: number) {
    if (scrolling.signal.aborted) return;
    window.scrollBy({ top: element.getBoundingClientRect().top - top, behavior: "instant" });
    if (now < end) requestAnimationFrame(step);
    else scrolling.abort();
  }
  requestAnimationFrame(step);
  return () => scrolling.abort();
}

// Every project as a row, all closed until you pick one, then one open at a time. On a wide screen the open one's
// details fill the space beside the list, where the symbols wait until then; on a phone they open under its row
export function ProjectList() {
  const [open, setOpen] = useState<string | null>(null);
  const release = useRef<() => void>(undefined);

  // A link to one project, like /#quill, arrives with it open. Links once spelled out the whole name, like
  // /#bahai-daily-trivia, so those still work too
  useEffect(() => {
    const hash = letters(window.location.hash);
    const linked = projects.find((project) => project.slug === hash || letters(project.name) === hash);
    if (!linked) return;
    setOpen(linked.slug);
    // Until it has opened, a short page may not reach far enough to scroll to it
    const arrive = setTimeout(
      () => document.getElementById(linked.slug)?.scrollIntoView({ behavior: "smooth" }),
      openingTime,
    );
    return () => clearTimeout(arrive);
  }, []);

  function toggle(slug: string, row: HTMLElement) {
    release.current?.();
    // On a phone, the last one closing above would carry the pressed row off from under your finger
    release.current = holdInPlace(row);
    setOpen(slug === open ? null : slug);
  }

  return (
    <div className="projects">
      <ul className="project-list">
        {projects.map((project) => {
          const isOpen = project.slug === open;
          return (
            <li key={project.slug} id={project.slug} data-open={isOpen}>
              <h3>
                <button
                  type="button"
                  aria-expanded={isOpen}
                  aria-controls={`${project.slug}-details`}
                  onClick={(event) => toggle(project.slug, event.currentTarget)}
                >
                  <Dots name={project.slug} color={project.color} travels />
                  <span className="project-name">{project.name}</span>
                  <span className="project-where">{project.where}</span>
                  <ChevronDownIcon className="icon project-chevron" />
                </button>
              </h3>
              <div className="project-details" id={`${project.slug}-details`}>
                <div>
                  <Frame {...project.image} />
                  <p>{project.tagline}</p>
                  <div className="project-foot">
                    <Where project={project} />
                    <Button href={`/${project.slug}`} kind="page" label={`See more about ${project.name}`}>
                      See more
                    </Button>
                  </div>
                </div>
              </div>
            </li>
          );
        })}
      </ul>
      <div className="project-board" data-open={open === null} aria-hidden="true">
        <div className="frame">
          {projects.map((project) => (
            <Dots key={project.slug} name={project.slug} color={project.color} />
          ))}
        </div>
        <p>Pick one to see it.</p>
      </div>
    </div>
  );
}

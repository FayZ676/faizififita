"use client";

import { useEffect, useLayoutEffect, useRef, useState } from "react";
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

// Every project as a row, with one open at a time. On a wide screen the open one's details fill the space beside the
// list; on a phone they open under its row, where tapping it again folds them away
export function ProjectList() {
  const [open, setOpen] = useState<string>(projects[0].slug);
  const [folded, setFolded] = useState(false);
  // The row just pressed, and where it was on the screen
  const pressed = useRef<{ row: HTMLElement; top: number } | null>(null);

  // A link to one project, like /#quill, arrives with it open. Links once spelled out the whole name, like
  // /#bahai-daily-trivia, so those still work too
  useEffect(() => {
    const hash = letters(window.location.hash);
    const linked = projects.find((project) => project.slug === hash || letters(project.name) === hash);
    if (!linked) return;
    setOpen(linked.slug);
    requestAnimationFrame(() => document.getElementById(linked.slug)?.scrollIntoView());
  }, []);

  // On a phone, the last one folding away above would carry the pressed row off from under your finger
  useLayoutEffect(() => {
    if (!pressed.current) return;
    const { row, top } = pressed.current;
    pressed.current = null;
    window.scrollBy({ top: row.getBoundingClientRect().top - top, behavior: "instant" });
  }, [open, folded]);

  function choose(slug: string, row: HTMLElement) {
    pressed.current = { row, top: row.getBoundingClientRect().top };
    setFolded(slug === open && !folded);
    setOpen(slug);
  }

  return (
    <ul className="project-list">
      {projects.map((project, i) => {
        const isOpen = project.slug === open;
        return (
          <li key={project.slug} id={project.slug} data-open={isOpen} data-folded={isOpen && folded}>
            <h3>
              <button
                type="button"
                aria-expanded={isOpen}
                aria-controls={`${project.slug}-details`}
                onClick={(event) => choose(project.slug, event.currentTarget)}
              >
                <Dots name={project.slug} color={project.color} />
                <span className="project-name">{project.name}</span>
                <span className="project-where">{project.where}</span>
                <ChevronDownIcon className="icon project-chevron" />
              </button>
            </h3>
            <div className="project-details" id={`${project.slug}-details`}>
              <Frame {...project.image} eager={i === 0} />
              <p>{project.tagline}</p>
              <div className="project-foot">
                <Where project={project} />
                <Button href={`/${project.slug}`} kind="page" label={`See more about ${project.name}`}>
                  See more
                </Button>
              </div>
            </div>
          </li>
        );
      })}
    </ul>
  );
}

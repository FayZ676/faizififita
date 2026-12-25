import type { CSSProperties } from "react";
import { ProjectIcon } from "./project-icon";
import { projects } from "./projects";

// Every project as a row: what it's called, why you'd want it and what it runs on. The row leads to its page
export function ProjectList() {
  return (
    <ul className="project-list">
      {projects.map((project, i) => (
        <li key={project.slug} id={project.slug} style={{ "--place": i } as CSSProperties}>
          <a href={`/${project.slug}`}>
            <ProjectIcon project={project} />
            <div>
              <h3>{project.name}</h3>
              <p>{project.tagline}</p>
            </div>
            <span className="project-where">{project.where}</span>
          </a>
        </li>
      ))}
    </ul>
  );
}

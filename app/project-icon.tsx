import type { Project } from "./projects";
import { dots } from "./symbols";
import { colors, iconCorner } from "./theme";

// A project's own app icon or, until it has one, its initial in dots of its color on a pale tint of it. Decorative: its
// name is always beside it. globals.css sizes it, except in link previews. Going to another page that shows it too, it
// moves there
export function ProjectIcon({ project }: { project: Project }) {
  const style = { viewTransitionName: `icon-${project.slug}` };
  return "src" in project.icon ? (
    <img className="project-icon" src={project.icon.src} alt="" style={style} />
  ) : (
    <InitialIcon initial={project.icon.initial} color={project.icon.color} style={style} />
  );
}

export function InitialIcon({
  initial,
  color,
  size,
  style,
}: {
  initial: "B";
  color: string;
  size?: number;
  style?: { viewTransitionName: string };
}) {
  return (
    <svg className="project-icon" viewBox="-3 -3 17 17" width={size} height={size} style={style} aria-hidden="true">
      <rect x={-3} y={-3} width={17} height={17} rx={17 * iconCorner} fill={colors.paper} />
      {/* As pale beside its color as the peach that opens each page is beside the orange */}
      <rect x={-3} y={-3} width={17} height={17} rx={17 * iconCorner} fill={color} fillOpacity={0.08} />
      <path d={dots(initial)} fill="none" stroke={color} strokeWidth={0.84} strokeLinecap="round" />
    </svg>
  );
}

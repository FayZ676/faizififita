import type { CSSProperties } from "react";

// Every value the site's look is built from. Change one here and it changes everywhere: the layout hands them all to
// globals.css as variables (deepOrange is --deep-orange, text.small is --text-small), and the link previews and the
// browser's own bar, which can't read a stylesheet, import them.
// A value belongs here once two places share it, or when it's one you'd reach for to change the whole site

// One light color scheme: white, soft gray, ink, a pale peach to open each page, and the orange behind Faizi's photo for
// what matters most there. Projects bring a color of their own only in their icon.
// In text each color means one thing: deep orange starts a section, ink is the content, quiet supports it, and peach
// behind words means they're Faizi's own
export const colors = {
  paper: "#ffffff",
  plate: "#f3f3f3",
  ink: "#161616",
  quiet: "#5c5c5c",
  line: "#dcdcdc",
  // Around pictures and icons, so pale ones show on white
  edge: "rgba(0, 0, 0, 0.12)",
  peach: "#fff0ea",
  orange: "#ff4a19",
  // The same orange, dark enough to read as text
  deepOrange: "#c2330a",
  onOrange: "#1b0a04",
};

const text = {
  small: "0.875rem",
  body: "1rem",
  // Section headings, the names of things, introductions and posts. Color and weight tell them apart
  large: "1.125rem",
  title: "clamp(2rem, 4.6vw, 3.5rem)",
};

// Heaviest is the name of a thing: a project, a feature, a post, Faizi. It's what your eye should land on first
export const weight = {
  heading: "500",
  name: "600",
};

// How closely a title's letters sit, in ems
export const titleTracking = -0.045;

// One scale, so what belongs together sits together
const space = {
  inside: "8px",
  parts: "16px",
  things: "24px",
  sections: "80px",
};

// An app icon's corner, as a share of its width
export const iconCorner = 0.225;

const corner = {
  card: "16px",
  button: "12px",
  icon: `${iconCorner * 100}%`,
};

const size = {
  // Close enough that the whole width is a comfortable line to read
  page: "48rem",
  // Faizi's photo, project icons and symbols
  mark: "44px",
  // The least a finger can reliably hit
  touch: "44px",
};

// Movement starts quickly and settles gently: fast to answer a touch, slow when something changes place, arrive when
// it first appears
const motion = {
  ease: "cubic-bezier(0.2, 0, 0, 1)",
  fast: "180ms",
  slow: "320ms",
  arrive: "640ms",
};

function variables(values: Record<string, string>, prefix = "") {
  return Object.fromEntries(
    Object.entries(values).map(([name, value]) => [
      `--${prefix}${name.replace(/[A-Z]/g, (letter) => `-${letter.toLowerCase()}`)}`,
      value,
    ]),
  );
}

export const cssVariables = {
  ...variables(colors),
  ...variables(text, "text-"),
  ...variables(weight, "weight-"),
  ...variables(space, "space-"),
  ...variables(corner, "corner-"),
  ...variables(size, "size-"),
  ...variables(motion),
  "--title-tracking": `${titleTracking}em`,
} as CSSProperties;

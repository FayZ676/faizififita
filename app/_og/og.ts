import { readFile } from "node:fs/promises";
import { extname, join } from "node:path";

// Link previews use 1200×630, the size every platform crops to
export const size = { width: 1200, height: 630 };

// next/og can't decode WebP, so the previews read PNG (or SVG) copies kept here
export async function ogAsset(name: string) {
  const data = await readFile(join(process.cwd(), "app/_og", name));
  const type = extname(name) === ".svg" ? "image/svg+xml" : "image/png";
  return `data:${type};base64,${data.toString("base64")}`;
}

const font = (file: string) => readFile(join(process.cwd(), "app/_og", file));

// next/og can't read the site's own web fonts, so the previews carry copies: Mono for titles, Text for sentences
export async function ogOptions() {
  const [mono, sentences] = await Promise.all([font("RedHatMono-Medium.ttf"), font("RedHatText-Regular.ttf")]);
  return {
    ...size,
    fonts: [
      { name: "Red Hat Mono", data: mono, weight: 500 as const },
      { name: "Red Hat Text", data: sentences, weight: 400 as const },
    ],
  };
}

import type { Metadata } from "next";
import { desktopSize, phoneSize } from "../frame";
import { pageMetadata } from "../metadata";
import { Features, More, ProductPage, Shots, type Feature, type Shot } from "../product";
import { Button } from "../ui";
import { latestRelease } from "../release";
import { ReleaseNote } from "../release-note";
import { quillAppStore, quillDownload, quillRelease, quillSource } from "./release";

export const metadata: Metadata = pageMetadata({
  title: "Quill — write without distractions, in files you own",
  description:
    "Write without distractions, in files you own. Quill is a Markdown editor for the Mac, iPhone and iPad, and every note is a plain file in a folder you choose.",
  url: "/quill",
});

const macShots: Shot[] = [
  {
    title: "Focus mode",
    text: "Dims everything except the sentence or paragraph you're writing.",
    src: "/quill/mac-focusmode.webp",
    alt: "Quill on the Mac in focus mode with the sidebar and toolbar hidden: only the sentence being written is sharp.",
    ...desktopSize,
    view: { x: 0.06, y: 0.06, width: 0.88 },
  },
  {
    title: "Plain Markdown files",
    text: "Your writing lives in a folder you choose, organized however you like. Open an Obsidian vault and it just works.",
    src: "/quill/mac-filetree.webp",
    alt: "Quill on the Mac with an Obsidian journal open: nested folders in the sidebar, each with a count of what it holds.",
    ...desktopSize,
    view: { y: 0.05, width: 0.82 },
  },
  {
    title: "Wikilinks and graph",
    text: "Link one note to another with [[double brackets]], as in Obsidian, and see them all as a map you can wander around.",
    src: "/quill/mac-knowledgegraph.webp",
    alt: "Quill's graph on the Mac: hundreds of notes as dots, with lines for the links between them.",
    ...desktopSize,
    view: { x: 0.125, y: 0.13, width: 0.75 },
  },
  {
    title: "Terminal",
    text: "Open a terminal under the page and Claude Code or Codex starts knowing which note you have open, so you can ask about this note or your whole library.",
    src: "/quill/mac-terminal.webp",
    alt: "Quill on the Mac with an essay open and the terminal under it, where Claude Code suggests which other notes the essay should link to.",
    ...desktopSize,
    view: { x: 0.22, y: 0.15, width: 0.78 },
  },
];

const deviceShots: Shot[] = [
  {
    title: "The same library",
    text: "Open it from iCloud Drive and pick up a draft wherever you left it.",
    src: "/quill/iphone-library.webp",
    alt: "Quill's library on iPhone: folders for drafts, essays, family, a journal and notes, each with a count.",
    ...phoneSize,
    view: { y: 0.07 },
  },
  {
    title: "The same focus mode",
    text: "The sentence you're on stays sharp, and the rest of the page waits.",
    src: "/quill/iphone-focus.webp",
    alt: "Quill on iPhone in focus mode: the first sentence of an essay is sharp and the rest of the page is dimmed.",
    ...phoneSize,
    view: { y: 0.08 },
  },
  {
    title: "Tasks and links",
    text: "They work as they do on the Mac, and they are plain Markdown underneath.",
    src: "/quill/iphone-journal-dark.webp",
    alt: "A journal entry in Quill on iPhone in dark mode, with ticked tasks and links to other notes.",
    ...phoneSize,
    view: { y: 0.39 },
  },
  {
    title: "Room to write on iPad",
    text: "With a Markdown toolbar above the keyboard, on iPhone too.",
    src: "/quill/ipad-markdown-dark.webp",
    alt: "An essay in Quill on iPad in dark mode, with Markdown headings and links to other notes.",
    width: 1200,
    height: 1600,
    view: { y: 0.042 },
  },
];

const features: Feature[] = [
  {
    title: "Typewriter scrolling",
    symbol: "cursor",
    text: "The line you're on stays in the middle of the screen.",
  },
  {
    title: "iCloud sync",
    symbol: "cloud",
    text: "Keep your library in iCloud Drive and your files are there on every Mac, iPhone and iPad.",
  },
  {
    title: "Go to any note",
    symbol: "search",
    text: "Type part of its name and you're there.",
  },
];

const more = [
  "Markdown cheat sheet",
  "Formatting shortcuts",
  "Markdown highlighted as you type",
  "Task lists you tick with a click",
  "Numbered lists and dividers",
  "Sans, Serif and Mono typefaces",
  "Word count and reading time",
  "Light, Dark or System appearance",
  "Folder counts in the library",
  "Move notes by typing a folder's path",
  "Spelling and substitution options",
  "Automatic updates on the Mac",
];

export default async function QuillPage() {
  const release = await latestRelease(quillRelease.repo, quillRelease.asset);

  return (
    <ProductPage
      slug="quill"
      about={
        <>
          <p>Just the page and your words. Everything else dims or gets out of the way.</p>
          <p>
            Every note is a plain Markdown file in a folder you choose, so nothing is locked in Quill. The focus of{" "}
            <a href="https://ia.net/writer">iA Writer</a>, the links of <a href="https://obsidian.md">Obsidian</a>, and
            a terminal for Claude Code.
          </p>
          <ReleaseNote {...quillRelease} note="macOS 13 or later" initial={release} />
        </>
      }
      actions={
        <>
          <Button kind="download" href={quillDownload}>
            Download for Mac
          </Button>
          <Button kind="external" href={quillAppStore}>
            App Store
          </Button>
          <Button kind="github" href={quillSource} secondary>
            Source
          </Button>
        </>
      }
    >
      <Shots title="Mac" shots={macShots} />
      <Shots title="iPhone and iPad" id="iphone-and-ipad" shots={deviceShots} />
      <Features features={features} />
      <More features={more} />
    </ProductPage>
  );
}

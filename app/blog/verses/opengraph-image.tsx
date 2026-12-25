import { size } from "../../_og/og";
import { shotPreview } from "../../_og/preview";
import { post } from "../posts";

export { size };
export const contentType = "image/png";
export const dynamic = "force-static";
export const alt =
  "The Verses I meant to build: an interview about Verses, beside Verses on iPhone while a prayer is recited.";

export default function Image() {
  return shotPreview({
    symbol: "verses",
    title: post("verses").title,
    about: "How Verses learned to listen. An interview, written by Claude.",
    shot: { file: "verses-recite.png", width: 736, height: 1600, view: { y: 0.46 } },
  });
}

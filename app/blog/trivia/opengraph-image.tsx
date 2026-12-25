import { size } from "../../_og/og";
import { shotPreview } from "../../_og/preview";
import { post } from "../posts";

export { size };
export const contentType = "image/png";
export const dynamic = "force-static";
export const alt =
  "Three words can be enough: an interview about Bahá'í Daily Trivia, beside a question answered with the passage it comes from.";

export default function Image() {
  return shotPreview({
    symbol: "trivia",
    title: post("trivia").title,
    about: "Bahá'í Daily Trivia, one week in. An interview, written by Claude.",
    shot: { file: "trivia-answered.png", width: 1600, height: 1135, view: { x: 0.25, y: 0.46, width: 0.5 } },
  });
}

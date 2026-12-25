import { size } from "../_og/og";
import { productPreview } from "../_og/preview";

export { size };
export const contentType = "image/png";
export const dynamic = "force-static";
export const alt = "Bahá'í Daily Trivia, a daily trivia game, with a question answered and the passage it comes from.";

export default function Image() {
  return productPreview("trivia", {
    file: "trivia-answered.png",
    width: 1600,
    height: 1135,
    view: { x: 0.25, y: 0.46, width: 0.5 },
  });
}

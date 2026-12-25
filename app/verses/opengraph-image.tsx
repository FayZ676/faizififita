import { size } from "../_og/og";
import { productPreview } from "../_og/preview";

export { size };
export const contentType = "image/png";
export const dynamic = "force-static";
export const alt = "Verses, an app for learning Bahá'í prayers by heart, on iPhone while a prayer is recited.";

export default function Image() {
  return productPreview("verses", { file: "verses-recite.png", width: 736, height: 1600, view: { y: 0.46 } });
}

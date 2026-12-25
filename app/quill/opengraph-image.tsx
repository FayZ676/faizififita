import { size } from "../_og/og";
import { productPreview } from "../_og/preview";

export { size };
export const contentType = "image/png";
export const dynamic = "force-static";
export const alt = "Quill, a minimal Markdown editor, on iPhone in focus mode.";

export default function Image() {
  return productPreview("quill", { file: "iphone-focus.png", width: 736, height: 1601, view: { y: 0.09 } });
}

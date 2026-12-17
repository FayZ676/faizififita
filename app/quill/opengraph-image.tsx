import { size } from "../_og/og";
import { productImage } from "../_og/product-image";

export { size };
export const contentType = "image/png";
export const dynamic = "force-static";
export const alt = "Quill, a minimal Markdown editor, on iPhone in focus mode.";

export default function Image() {
  return productImage({
    icon: "quill-icon.png",
    shot: "iphone-focus.png",
    name: "Quill",
    tagline: "Write without distractions, in files you own.",
    platforms: "Markdown editor for Mac, iPhone and iPad",
  });
}

import { size } from "../_og/og";
import { productImage } from "../_og/product-image";

export { size };
export const contentType = "image/png";
export const dynamic = "force-static";
export const alt = "OpenFeed, a news feed built around your interests, laid out like a newspaper with a lead story under a wide picture.";

export default function Image() {
  return productImage({
    shot: "openfeed-front.png",
    desktop: true,
    name: "OpenFeed",
    tagline: "News about what you care about, and nothing else.",
    platforms: "A news feed you host yourself",
  });
}

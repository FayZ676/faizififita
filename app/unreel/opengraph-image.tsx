import { size } from "../_og/og";
import { productImage } from "../_og/product-image";

export { size };
export const contentType = "image/png";
export const dynamic = "force-static";
export const alt = "Unreel, an app for Instagram and YouTube without the endless scroll, on iPhone with its Instagram filters.";

export default function Image() {
  return productImage({
    icon: "unreel-icon.png",
    shot: "unreel-settings.png",
    name: "Unreel",
    tagline: "Social media without ads, AI or algorithms.",
    platforms: "App for iPhone",
  });
}

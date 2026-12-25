import { size } from "../_og/og";
import { productPreview } from "../_og/preview";

export { size };
export const contentType = "image/png";
export const dynamic = "force-static";
export const alt =
  "Unreel, an app for Instagram and YouTube without the endless scroll, on iPhone with its Instagram filters.";

export default function Image() {
  return productPreview("unreel", { file: "unreel-settings.png", width: 736, height: 1600, view: { y: 0.06 } });
}

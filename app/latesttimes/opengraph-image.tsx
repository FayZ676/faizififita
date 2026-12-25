import { size } from "../_og/og";
import { productPreview } from "../_og/preview";

export { size };
export const contentType = "image/png";
export const dynamic = "force-static";
export const alt =
  "The Latest Times, a news feed built around your interests, laid out like a newspaper with a lead story under a wide picture.";

export default function Image() {
  return productPreview("latesttimes", {
    file: "latesttimes-front.png",
    width: 1600,
    height: 1135,
    view: { width: 0.94 },
  });
}

import { size } from "../_og/og";
import { productPreview } from "../_og/preview";

export { size };
export const contentType = "image/png";
export const dynamic = "force-static";
export const alt = "Bahá'í Apps, a directory of apps made by Bahá'ís, with its catalog of apps.";

export default function Image() {
  return productPreview("bahaiapps", {
    file: "bahaiapps-catalog.png",
    width: 1600,
    height: 1135,
    view: { x: 0.075, y: 0.08, width: 0.6 },
  });
}

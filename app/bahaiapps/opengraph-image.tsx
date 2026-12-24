import { size } from "../_og/og";
import { productImage } from "../_og/product-image";

export { size };
export const contentType = "image/png";
export const dynamic = "force-static";
export const alt = "Bahá'í Apps, a directory of apps made by Bahá'ís, with its catalog of apps.";

export default function Image() {
  return productImage({
    shot: "bahaiapps-catalog.png",
    desktop: true,
    name: "Bahá'í Apps",
    tagline: "Apps made by Bahá'ís, all in one place.",
    platforms: "A community directory",
  });
}

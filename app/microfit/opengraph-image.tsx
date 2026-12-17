import { size } from "../_og/og";
import { productImage } from "../_og/product-image";

export { size };
export const contentType = "image/png";
export const dynamic = "force-static";
export const alt = "Micro Fit, an app for tiny workouts all day long, on iPhone with the next exercise ready.";

export default function Image() {
  return productImage({
    icon: "microfit-icon.png",
    shot: "microfit-today.png",
    name: "Micro Fit",
    tagline: "Get fit in minutes. No gym required.",
    platforms: "Fitness app for iPhone",
  });
}

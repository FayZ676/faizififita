import { size } from "../_og/og";
import { productPreview } from "../_og/preview";

export { size };
export const contentType = "image/png";
export const dynamic = "force-static";
export const alt = "Micro Fit, an app for tiny workouts all day long, on iPhone with the next exercise ready.";

export default function Image() {
  return productPreview("microfit", { file: "microfit-today.png", width: 736, height: 1600, view: { y: 0.35 } });
}

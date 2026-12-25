import { size } from "../_og/og";
import { productPreview } from "../_og/preview";

export { size };
export const contentType = "image/png";
export const dynamic = "force-static";
export const alt = "/job's dashboard: companies found in the news that match your projects.";

export default function Image() {
  return productPreview("job", { file: "job-feed.png", width: 1200, height: 1080, view: { y: 0.1 } });
}

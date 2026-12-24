import { size } from "../_og/og";
import { productImage } from "../_og/product-image";

export { size };
export const contentType = "image/png";
export const dynamic = "force-static";
export const alt = "Message Reminders, an app that reminds you to send the texts you've already written, on iPhone with its lists and messages.";

export default function Image() {
  return productImage({
    icon: "messagereminders-icon.png",
    shot: "messagereminders-messages.png",
    name: "Message Reminders",
    tagline: "Never miss a birthday or a check-in.",
    platforms: "App for iPhone",
  });
}

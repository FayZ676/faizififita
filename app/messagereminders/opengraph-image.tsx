import { size } from "../_og/og";
import { productPreview } from "../_og/preview";

export { size };
export const contentType = "image/png";
export const dynamic = "force-static";
export const alt =
  "Message Reminders, an app that reminds you to send the texts you've already written, on iPhone with its lists and messages.";

export default function Image() {
  return productPreview("messagereminders", {
    file: "messagereminders-messages.png",
    width: 736,
    height: 1599,
    view: { y: 0.12 },
  });
}

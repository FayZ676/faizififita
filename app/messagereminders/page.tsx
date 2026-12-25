import type { Metadata } from "next";
import { pageMetadata } from "../metadata";
import { Features, More, ProductPage, Shots, type Feature, type Shot } from "../product";

export const metadata: Metadata = pageMetadata({
  title: "Message Reminders — never miss a birthday or a check-in",
  description:
    "Never miss a birthday, a check-in or a good morning. Write a text once, and Message Reminders tells you when it's due, ready to send. For iPhone.",
  url: "/messagereminders",
});

const shots: Shot[] = [
  {
    title: "Lists for your people",
    text: "Keep family, friends and birthdays apart, each list with its own color and icon.",
    src: "/messagereminders/messages.webp",
    alt: "Lists for family, birthdays and friends in Message Reminders on iPhone, each with how many messages it holds.",
    width: 736,
    height: 1599,
    view: { y: 0.12 },
  },
  {
    title: "What's due next, always on top",
    text: "Every message shows who it's for, what it says and when it's due.",
    src: "/messagereminders/messages.webp",
    alt: "Three messages in Message Reminders, each with who it's for, what it says and when it's next due.",
    width: 736,
    height: 1599,
    view: { y: 0.44 },
  },
  {
    title: "Knows their birthday",
    text: "If it's on their contact card, the date fills itself in. If it isn't, add it once.",
    src: "/messagereminders/birthdays.webp",
    alt: "The Birthdays list in Message Reminders: three birthday messages, already written, each with the date it's due.",
    width: 736,
    height: 1599,
    view: { y: 0.13 },
  },
  {
    title: "As often as you like",
    text: "Every day, week, month or year, at the time you pick.",
    src: "/messagereminders/editor.webp",
    alt: "Setting a message in Message Reminders to repeat every Friday at noon.",
    width: 736,
    height: 1599,
    view: { y: 0.63 },
  },
];

const features: Feature[] = [
  {
    title: "Ready to send",
    symbol: "send",
    text: "Tap the reminder and Messages opens with the right person and your words already there. Sending is always up to you.",
  },
  {
    title: "Not just for texts",
    symbol: "copy",
    text: "No number for someone? Your message is copied instead, to paste wherever you two talk.",
  },
  {
    title: "It collects nothing",
    symbol: "lock",
    text: "No account, no ads and no tracking. The app never connects to the internet.",
  },
];

const more = [
  "Swipe to pause a message, and again to resume it",
  "Send early with one tap",
  "Delete a list and keep its messages",
];

export default function MessageRemindersPage() {
  return (
    <ProductPage
      slug="messagereminders"
      about={
        <>
          <p>
            Write a text once and pick when it's due. When the day comes, your iPhone reminds you, with the message
            ready to send.
          </p>
          <p>For iOS 18 or later. It isn't on the App Store yet.</p>
        </>
      }
    >
      <Shots shots={shots} />
      <Features features={features} />
      <More features={more} />
    </ProductPage>
  );
}

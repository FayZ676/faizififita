import type { Metadata } from "next";
import { CakeIcon, ClockIcon, CopyIcon, LockIcon, PhoneIcon, SendIcon, UsersIcon } from "../icons";
import { Gallery, type Shot } from "../gallery";
import { Features, Intro, ProductPage, Showcase, ShowcaseText, type Feature } from "../product";

const description =
  "Never miss a birthday, a check-in or a good morning. Write a text once, and Message Reminders tells you when it's due, ready to send. For iPhone.";

export const metadata: Metadata = {
  title: "Message Reminders — never miss a birthday or a check-in",
  description,
  openGraph: {
    title: "Message Reminders — never miss a birthday or a check-in",
    description,
    url: "/messagereminders",
    siteName: "Faizi Fifita",
    type: "website",
  },
};

const features: Feature[] = [
  {
    title: "Ready to send",
    icon: SendIcon,
    text: "Tap the reminder and Messages opens with the right person and your words already there. Sending is always up to you.",
  },
  {
    title: "As often as you like",
    icon: ClockIcon,
    text: "Every day, week, month or year, at the time you pick.",
  },
  {
    title: "Knows their birthday",
    icon: CakeIcon,
    text: "If it's on their contact card, the date fills itself in. If it isn't, add it once.",
  },
  {
    title: "Lists for your people",
    icon: UsersIcon,
    text: "Keep family, friends and birthdays apart, each list with its own color and icon.",
  },
  {
    title: "Not just for texts",
    icon: CopyIcon,
    text: "No number for someone? Your message is copied instead, to paste wherever you two talk.",
  },
  {
    title: "It collects nothing",
    icon: LockIcon,
    text: "No account, no ads and no tracking. The app never connects to the internet.",
  },
];

const moreFeatures = [
  "What's due next, always on top",
  "Swipe to pause a message, and again to resume it",
  "Send early with one tap",
  "Delete a list and keep its messages",
];

const phone = { width: 736, height: 1599, className: "phone" };

// Everything you've written, then one list, then writing a message
const shots: Shot[] = [
  {
    src: "/messagereminders/messages.webp",
    alt: "Message Reminders on iPhone: lists for family, birthdays and friends, above three messages, each with who it's for, what it says and when it's next due.",
    ...phone,
  },
  {
    src: "/messagereminders/birthdays.webp",
    alt: "The Birthdays list in Message Reminders on iPhone: three birthday messages, already written, each with the date it's due.",
    ...phone,
  },
  {
    src: "/messagereminders/editor.webp",
    alt: "Editing a message in Message Reminders on iPhone: who it's for, what it says, its list, and that it repeats every Friday at noon.",
    ...phone,
  },
];

export default function MessageRemindersPage() {
  return (
    <ProductPage>
      <Intro
        icon="/messagereminders/icon.webp"
        name="Message Reminders"
        // A non-breaking hyphen, so "check-in" stays on one line
        tagline="Never miss a birthday, a check‑in or a good morning."
      >
        <p className="bio">
          Write a text once and pick when it's due. When the day comes, your iPhone reminds you, with the message ready
          to send.
        </p>
      </Intro>

      <Showcase title="iPhone" icon={PhoneIcon}>
        <ShowcaseText>For iOS 18 or later. Not on the App Store yet.</ShowcaseText>
        <Gallery shots={shots} label="Message Reminders on iPhone" className="stage devices" />
      </Showcase>

      <Features features={features} more={moreFeatures} />
    </ProductPage>
  );
}

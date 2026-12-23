import type { Metadata } from "next";
import {
  BanIcon,
  ExternalIcon,
  EyeOffIcon,
  HourglassIcon,
  LockIcon,
  PhoneIcon,
  ShieldBanIcon,
  UsersIcon,
} from "../icons";
import { Gallery, type Shot } from "../gallery";
import { unreelAppStore } from "./release";
import { Features, Intro, ProductPage, Showcase, ShowcaseText, type Feature } from "../product";

const description =
  "Social media without ads, AI or algorithms. Unreel works with Instagram and YouTube on iPhone, and you choose what it hides.";

export const metadata: Metadata = {
  title: "Unreel — social media without ads, AI or algorithms",
  description,
  openGraph: {
    title: "Unreel — social media without ads, AI or algorithms",
    description,
    url: "/unreel",
    siteName: "Faizi Fifita",
    type: "website",
  },
};

const features: Feature[] = [
  {
    title: "No ads. No AI.",
    icon: BanIcon,
    text: "Hide sponsored posts and the ads in your feeds, and posts labeled as made with AI.",
  },
  {
    title: "No Reels. No Shorts.",
    icon: EyeOffIcon,
    text: "Nothing to swipe through forever. Or hide every video, not just the short ones.",
  },
  {
    title: "No algorithms. No strangers.",
    icon: UsersIcon,
    text: "Only the people you follow and the channels you subscribe to. No Explore, no suggestions, no recommended videos.",
  },
  {
    title: "A hard daily limit",
    icon: HourglassIcon,
    text: "When your time's up, the app closes until tomorrow. No snooze.",
  },
  {
    title: "The real app, blocked",
    icon: ShieldBanIcon,
    text: "Block the app itself with Screen Time. Open it, and you land in Unreel instead.",
  },
  {
    title: "No account. No tracking.",
    icon: LockIcon,
    text: "Nothing to sign up for and nothing collected. Everything stays on your iPhone.",
  },
];

const moreFeatures = [
  "No autoplay",
  "No thumbnails or comments, if you like",
  "Grayscale, so it's less eye-catching",
  "Your time today on each app",
  "Your messages, still there",
  "Back to Unreel in one tap",
  "All free",
];

const phone = { width: 736, height: 1600, className: "phone" };

// One app's switches first, then home with your time, then blocking the app itself
const shots: Shot[] = [
  {
    src: "/unreel/main.webp",
    alt: "Unreel's Instagram settings on iPhone: block the Instagram app, a 30-minute daily limit, and switches to hide people you don't follow, Reels, videos and ads.",
    ...phone,
  },
  {
    src: "/unreel/home.webp",
    alt: "Unreel's home on iPhone: Instagram at 21 minutes of its 30-minute limit and YouTube at 8 minutes today, both blocked, with X and Reddit coming soon.",
    ...phone,
  },
  {
    src: "/unreel/setup.webp",
    alt: "Unreel offering to block the Instagram app on iPhone, so that opening it brings you to Unreel, with no Reels, ads or strangers.",
    ...phone,
  },
];

export default function UnreelPage() {
  return (
    <ProductPage>
      <Intro icon="/unreel/icon.webp" name="Unreel" tagline="Social media without ads, AI or algorithms.">
        <p className="bio">No Reels. No Shorts. No ads. No AI. No strangers.</p>
        <p className="bio">
          Unreel works with Instagram and YouTube. You choose what it hides, and what's left is what you came for: the
          people you follow, the channels you subscribe to, and your messages. Then a daily limit you set, and it
          closes.
        </p>
      </Intro>

      <Features features={features} more={moreFeatures} />

      <Showcase title="iPhone" icon={PhoneIcon}>
        <ShowcaseText
          actions={
            <>
              <div className="actions">
                <a className="button" href={unreelAppStore}>
                  View on the App Store
                  <ExternalIcon className="icon" />
                </a>
              </div>
              <p className="note">
                Unreel is not affiliated with, endorsed by or sponsored by Instagram, Meta, YouTube or Google. You sign
                in to your own accounts on their websites, inside Unreel.
              </p>
            </>
          }
        >
          On the App Store. Free. No account.
        </ShowcaseText>
        <Gallery shots={shots} label="Unreel on iPhone" className="stage devices" />
      </Showcase>
    </ProductPage>
  );
}

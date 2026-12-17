import type { Metadata } from "next";
import { BanIcon, BarChartIcon, EyeOffIcon, HourglassIcon, LockIcon, PhoneIcon, UsersIcon } from "../icons";
import { Gallery, type Shot } from "../gallery";
import { Features, Intro, ProductPage, Showcase, ShowcaseText, type Feature } from "../product";

const description =
  "Unreel is an iPhone app for Instagram and YouTube without the endless scroll: posts from people you follow and videos from channels you subscribe to, with no Reels, Shorts, ads or strangers.";

export const metadata: Metadata = {
  title: "Unreel — social media, minus the scroll",
  description,
  openGraph: {
    title: "Unreel — social media, minus the scroll",
    description,
    url: "/unreel",
    siteName: "Faizi Fifita",
    type: "website",
  },
};

const features: Feature[] = [
  {
    title: "Just the people you follow",
    icon: UsersIcon,
    text: "Instagram opens on your Following feed, with their stories on top. YouTube's home is your subscriptions, with no suggested videos under the one you're watching.",
  },
  {
    title: "No Reels, no Shorts",
    icon: EyeOffIcon,
    text: "Each filter hides one thing, and you choose which are on: Reels, Shorts, ads, AI content, Explore, autoplay, thumbnails and comments.",
  },
  {
    title: "A daily limit",
    icon: HourglassIcon,
    text: "Give each app a daily limit. Once you reach it, the app closes in Unreel until tomorrow.",
  },
  {
    title: "Block the real app",
    icon: BanIcon,
    text: "Block Instagram's or YouTube's own app with Screen Time, and opening it brings you to Unreel instead. Unreel never sees anything else on your phone.",
  },
  {
    title: "Know your time",
    icon: BarChartIcon,
    text: "Home shows how long you've been on each app today and how much of your limit is left. A bar at the top of each app shows it too.",
  },
  {
    title: "Stays on your iPhone",
    icon: LockIcon,
    text: "No account, no ads and no tracking. You sign in to your own accounts on Instagram's and YouTube's own websites.",
  },
];

const moreFeatures = [
  "Hide every video, not just Reels",
  "Grayscale, so it's less eye-catching",
  "Your Instagram messages, still there",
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
      <Intro icon="/unreel/icon.webp" name="Unreel" tagline="Social media, minus the scroll.">
        <p className="bio">
          Unreel is Instagram and YouTube without the endless scroll. Open them in Unreel and see what you came for:
          posts and stories from people you follow, videos from channels you subscribe to, and your messages.
        </p>
        <p className="bio">No Reels, no Shorts, no ads, no suggestions from strangers, and a daily limit you set.</p>
      </Intro>

      <Features features={features} more={moreFeatures} />

      <Showcase title="iPhone" icon={PhoneIcon}>
        <ShowcaseText>Coming soon to the App Store. Free, with nothing to sign up for.</ShowcaseText>
        <Gallery shots={shots} label="Unreel on iPhone" className="stage devices" />
      </Showcase>
    </ProductPage>
  );
}

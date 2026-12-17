import type { Metadata } from "next";
import {
  DumbbellIcon,
  ExternalIcon,
  PhoneIcon,
  TargetIcon,
  TimerIcon,
  TrendingUpIcon,
  TrophyIcon,
  UsersIcon,
} from "../icons";
import { Gallery, type Shot } from "../gallery";
import { Features, Intro, ProductPage, Showcase, ShowcaseText, type Feature } from "../product";
import { microFitAppStore } from "./release";

const description =
  "Get fit in minutes. No gym required. Micro Fit gives you one exercise whenever you have a minute, and it gets harder as you get stronger.";

export const metadata: Metadata = {
  title: "Micro Fit — get fit in minutes, no gym required",
  description,
  openGraph: {
    title: "Micro Fit — get fit in minutes, no gym required",
    description,
    url: "/microfit",
    siteName: "Faizi Fifita",
    type: "website",
  },
};

const features: Feature[] = [
  {
    title: "One exercise at a time",
    icon: TimerIcon,
    text: "Ten push-ups, fifteen squats, a thirty-second plank. Do it, tap Complete, and get on with your day.",
  },
  {
    title: "It adapts to you",
    icon: TrendingUpIcon,
    text: "After each exercise, say how it felt. Easy adds a rep, Good keeps it the same, and Hard takes one off. Skip one and it comes back later, a little easier.",
  },
  {
    title: "A daily goal",
    icon: TargetIcon,
    text: "Every rep earns points, more for the harder exercises. Set a daily goal, watch the ring fill and keep your streak going.",
  },
  {
    title: "Friends",
    icon: UsersIcon,
    text: "Invite friends with a link and see each other's points and streaks. Poke one with a short message to get them moving.",
  },
  {
    title: "Challenges",
    icon: TrophyIcon,
    text: "Pick a day, a week or a month, against one friend or a group of up to four. Most points wins.",
  },
  {
    title: "Over 50 exercises",
    icon: DumbbellIcon,
    text: "From knee push-ups to pistol squats, each with a how-to video.",
  },
];

const moreFeatures = [
  "Make your own exercises, each with its own icon",
  "Add exercises by body part, equipment or difficulty",
  "A Home Screen widget with what's next",
  "Your week, month and year",
  "The reps of each exercise, and your totals",
  "Hear when a friend passes you",
  "No sign-up, no ads, no tracking",
  "All free, Friends included",
];

const phone = { width: 736, height: 1600, className: "phone" };

// In the order you meet them: the next exercise, how it felt, then friends and the rest
const shots: Shot[] = [
  {
    src: "/microfit/today.webp",
    alt: "Micro Fit on iPhone: a wheel of exercises with a 20-second wall sit in the middle, the day's 58 points in the corner, and the Complete button.",
    ...phone,
  },
  {
    src: "/microfit/rate.webp",
    alt: "Micro Fit after a wall sit, asking how it felt: Easy adds five seconds, Good keeps it the same and Hard takes five off.",
    ...phone,
  },
  {
    src: "/microfit/points.webp",
    alt: "Points in Micro Fit: the daily goal done, a leaderboard of friends for today, and challenges against them.",
    ...phone,
  },
  {
    src: "/microfit/rivalry.webp",
    alt: "A friend in Micro Fit: points, days and best day of all time, the record between you, and a Rematch button.",
    ...phone,
  },
  {
    src: "/microfit/exercises.webp",
    alt: "The exercises in Micro Fit: the ones you're doing now, each at its number of reps, and more to add by body part.",
    ...phone,
  },
];

export default function MicroFitPage() {
  return (
    <ProductPage>
      <Intro icon="/microfit/icon.webp" name="Micro Fit" tagline="Get fit in minutes. No gym required.">
        <p className="bio">
          One exercise whenever you have a minute: ten push-ups, fifteen squats, a thirty-second plank. Tell it how it
          felt and the next one gets harder or easier. A few minutes, spread through the day.
        </p>
        <p className="bio">No equipment. No sign-up. No ads.</p>
      </Intro>

      <Features features={features} more={moreFeatures} />

      <Showcase title="iPhone" icon={PhoneIcon}>
        <ShowcaseText
          actions={
            <div className="actions">
              <a className="button" href={microFitAppStore}>
                View on the App Store
                <ExternalIcon className="icon" />
              </a>
            </div>
          }
        >
          Nothing to plan and nothing to change into. Do a few reps, and come back when you have another minute.
        </ShowcaseText>
        <Gallery shots={shots} label="Micro Fit on iPhone" className="stage devices" />
      </Showcase>
    </ProductPage>
  );
}

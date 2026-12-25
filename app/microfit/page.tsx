import type { Metadata } from "next";
import { phoneSize } from "../frame";
import { pageMetadata } from "../metadata";
import { Features, More, ProductPage, Shots, type Feature, type Shot } from "../product";
import { Button } from "../ui";
import { microFitAppStore } from "./release";

export const metadata: Metadata = pageMetadata({
  title: "Micro Fit — get fit in minutes, no gym required",
  description:
    "Get fit in minutes. No gym required. Micro Fit gives you one exercise whenever you have a minute, and it gets harder as you get stronger.",
  url: "/microfit",
});

const shots: Shot[] = [
  {
    title: "One exercise at a time",
    text: "Ten push-ups, fifteen squats, a thirty-second plank. Do it, tap Complete, and get on with your day.",
    src: "/microfit/today.webp",
    alt: "Micro Fit on iPhone: a wheel of exercises with a 20-second wall sit in the middle.",
    ...phoneSize,
    view: { y: 0.35 },
  },
  {
    title: "It adapts to you",
    text: "After each exercise, say how it felt. Easy adds a rep, Good keeps it the same, and Hard takes one off. Skip one and it comes back later, a little easier.",
    src: "/microfit/rate.webp",
    alt: "Micro Fit after a wall sit, asking how it felt: Easy adds five seconds, Good keeps it the same and Hard takes five off.",
    ...phoneSize,
    view: { y: 0.64 },
  },
  {
    title: "A daily goal",
    text: "Every rep earns points, more for the harder exercises. Set a daily goal, watch the ring fill and keep your streak going.",
    src: "/microfit/points.webp",
    alt: "Points in Micro Fit: the daily goal done, above a leaderboard of friends for today.",
    ...phoneSize,
    view: { y: 0.13 },
  },
  {
    title: "Challenges",
    text: "Pick a day, a week or a month, against one friend or a group of up to four. Most points wins.",
    src: "/microfit/rivalry.webp",
    alt: "A friend in Micro Fit: the record between you, one loss and one draw, and a Rematch button.",
    ...phoneSize,
    view: { y: 0.265 },
  },
];

const features: Feature[] = [
  {
    title: "Friends",
    symbol: "people",
    text: "Invite friends with a link and see each other's points and streaks. Poke one with a short message to get them moving.",
  },
  {
    title: "Over 50 exercises",
    symbol: "microfit",
    text: "From knee push-ups to pistol squats, each with a how-to video.",
  },
  {
    title: "No sign-up, no ads, no tracking",
    symbol: "lock",
    text: "And all of it is free, Friends included.",
  },
];

const more = [
  "Make your own exercises, each with its own icon",
  "Add exercises by body part, equipment or difficulty",
  "A Home Screen widget with what's next",
  "Your week, month and year",
  "The reps of each exercise, and your totals",
  "Hear when a friend passes you",
];

export default function MicroFitPage() {
  return (
    <ProductPage
      slug="microfit"
      about={
        <>
          <p>
            One exercise whenever you have a minute: ten push-ups, fifteen squats, a thirty-second plank. Tell it how it
            felt and the next one gets harder or easier. A few minutes, spread through the day.
          </p>
          <p>No equipment. No sign-up. No ads.</p>
        </>
      }
      actions={
        <Button kind="external" href={microFitAppStore}>
          View on the App Store
        </Button>
      }
    >
      <Shots shots={shots} />
      <Features features={features} />
      <More features={more} />
    </ProductPage>
  );
}

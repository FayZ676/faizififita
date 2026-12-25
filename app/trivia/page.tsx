import type { Metadata } from "next";
import { desktopSize } from "../frame";
import { pageMetadata } from "../metadata";
import { Features, More, ProductPage, Shots, type Feature, type Shot } from "../product";
import { Button } from "../ui";
import { triviaUrl } from "./release";

export const metadata: Metadata = pageMetadata({
  title: "Bahá'í Daily Trivia — learn the Faith, five questions a day",
  description:
    "Learn the Faith, five questions a day. Every answer in Bahá'í Daily Trivia links to the passage in the Bahá'í Reference Library it comes from.",
  url: "/trivia",
});

const shots: Shot[] = [
  {
    title: "Easy to hard",
    text: "Two easy questions, two medium and one hard, about the Central Figures, the heroes of the Faith, its history, its teachings and its holy places.",
    src: "/trivia/question.webp",
    alt: "The day's first question in Bahá'í Daily Trivia, with four answers to choose from.",
    ...desktopSize,
    view: { x: 0.25, y: 0.23, width: 0.5 },
  },
  {
    title: "Every answer has its source",
    text: "Each answer links to the paragraph in the Bahá'í Reference Library it comes from, so you can read the passage for yourself.",
    src: "/trivia/answered.webp",
    alt: "A question answered right in Bahá'í Daily Trivia, with why it's right and a link to the passage in the Will and Testament of 'Abdu'l-Bahá.",
    ...desktopSize,
    view: { x: 0.25, y: 0.46, width: 0.5 },
  },
  {
    title: "Everyone gets the same five",
    text: "When you finish, see how your score stacks up against everyone who played today.",
    src: "/trivia/results.webp",
    alt: "Bahá'í Daily Trivia's results: 4 of 5 right, how everyone else scored today, and a countdown to tomorrow's questions.",
    ...desktopSize,
    view: { x: 0.25, y: 0.25, width: 0.5 },
  },
  {
    title: "Holy Days and Feasts",
    text: "On a Holy Day, a Nineteen Day Feast or the first day of Ayyám-i-Há, the day's five become 19 questions about it. The calendar lays out the Badí' month, so you can play a Feast's set whenever your community holds it.",
    src: "/trivia/events.webp",
    alt: "Bahá'í Daily Trivia's events calendar: the Badí' month of 'Ilm laid out as 19 days.",
    ...desktopSize,
    view: { x: 0.25, y: 0.13, width: 0.5 },
  },
];

const features: Feature[] = [
  {
    title: "A note in the morning",
    symbol: "mail",
    text: "Leave your email on the results screen and get a note when the new questions are ready.",
  },
  {
    title: "Over 500 questions",
    symbol: "question",
    text: "More are added every month, and no question comes back within a year.",
  },
  {
    title: "No account",
    symbol: "lock",
    text: "Nothing to sign up for and nothing to install. Open the page and play.",
  },
];

const more = [
  "A countdown to tomorrow's questions",
  "Review your answers",
  "Try again as many times as you like",
  "On your phone or your computer",
];

export default function TriviaPage() {
  return (
    <ProductPage
      slug="trivia"
      about={
        <>
          <p>
            Five questions a day, from easy to hard. Every answer links to the passage it comes from, so you can read it
            for yourself.
          </p>
          <p>Everyone gets the same five. No account, nothing to install.</p>
        </>
      }
      actions={
        <Button kind="external" href={triviaUrl}>
          Play today's questions
        </Button>
      }
    >
      <Shots shots={shots} />
      <Features features={features} />
      <More features={more} />
    </ProductPage>
  );
}

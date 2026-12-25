"use client";

import { useEffect } from "react";

// What rises into place as you scroll to it, on every page
const arrivals = [
  "main h2",
  ".lead",
  ".shots > li",
  ".features > li",
  ".more > li",
  ".note",
  ".next",
  ".video",
  ".project-list h3",
  ".post > *",
].join();

// Holds back what's below the screen until you scroll to it, and each picture until it has loaded. globals.css says how
// they then arrive. It only starts once the page is running, so without JavaScript everything is simply there
export function Reveal() {
  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        const arrived = entries.filter((entry) => entry.isIntersecting).map((entry) => entry.target as HTMLElement);
        // Neighbors that come into view together arrive one after another
        arrived.forEach((element, i) => {
          element.style.setProperty("--wait", `${i * 70}ms`);
          element.dataset.reveal = "arrived";
          observer.unobserve(element);
        });
      },
      { rootMargin: "0px 0px -6% 0px" },
    );
    for (const element of document.querySelectorAll<HTMLElement>(arrivals)) {
      if (element.getBoundingClientRect().top < window.innerHeight) continue;
      element.dataset.reveal = "waiting";
      observer.observe(element);
    }

    const stop = new AbortController();
    for (const image of document.querySelectorAll<HTMLImageElement>(".frame img")) {
      if (image.complete) continue;
      image.dataset.loading = "true";
      const show = () => delete image.dataset.loading;
      image.addEventListener("load", show, { signal: stop.signal });
      image.addEventListener("error", show, { signal: stop.signal });
    }

    return () => {
      observer.disconnect();
      stop.abort();
    };
  }, []);

  return null;
}

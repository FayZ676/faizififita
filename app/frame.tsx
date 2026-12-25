import type { CSSProperties } from "react";

// The part of a screenshot to show, as fractions of it: how far in from its left and top to start, and how much of its
// width to show. The frame's shape settles the height
export type View = { x?: number; y?: number; width?: number };

// The sizes most screenshots were taken at
export const phoneSize = { width: 736, height: 1600 };
export const desktopSize = { width: 1600, height: 1135 };

// Sizes and shifts a screenshot so only its `view` shows through whatever it's in
export function crop({ x = 0, y = 0, width = 1 }: View): CSSProperties {
  return { width: `${100 / width}%`, transform: `translate(${-x * 100}%, ${-y * 100}%)` };
}

// The one frame every screenshot on the site sits in, so they're all the same size whatever shape they were taken in
export function Frame({
  src,
  alt,
  width,
  height,
  view = {},
  eager = false,
}: {
  src: string;
  alt: string;
  width: number;
  height: number;
  view?: View;
  eager?: boolean;
}) {
  return (
    <div className="frame">
      <img src={src} alt={alt} width={width} height={height} loading={eager ? undefined : "lazy"} style={crop(view)} />
    </div>
  );
}

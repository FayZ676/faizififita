import { ImageResponse } from "next/og";
import type { ReactNode } from "react";
import { colors } from "../colors";
import type { View } from "../frame";
import { project } from "../projects";
import { Dots, type SymbolName } from "../symbols";
import { ogAsset, ogOptions } from "./og";

// A screenshot from app/_og, and the part of it to show
export type OgShot = { file: string; width: number; height: number; view: View };

const frame = { width: 512, height: 384 };

// Every link preview opens as the pages do, in pale peach and the site's font
export async function preview(children: ReactNode) {
  return new ImageResponse(
    <div
      style={{
        width: "100%",
        height: "100%",
        display: "flex",
        alignItems: "center",
        padding: "0 72px",
        background: colors.peach,
        color: colors.onOrange,
        fontFamily: "Red Hat Mono",
      }}
    >
      {children}
    </div>,
    await ogOptions(),
  );
}

// A symbol, a title and a line about it, beside a screenshot in the same frame the pages use
export async function shotPreview({
  symbol,
  title,
  about,
  shot,
}: {
  symbol: SymbolName;
  title: string;
  about: string;
  shot: OgShot;
}) {
  const data = await ogAsset(shot.file);
  const { x = 0, y = 0, width: shown = 1 } = shot.view;
  const width = frame.width / shown;
  const height = (width * shot.height) / shot.width;
  return preview(
    <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", width: "100%" }}>
      <div style={{ display: "flex", flexDirection: "column", gap: 24, width: 496 }}>
        <Dots name={symbol} size={88} color={colors.orange} />
        <div style={{ fontSize: 60, fontWeight: 600, lineHeight: 1.05, letterSpacing: -2.5 }}>{title}</div>
        <div style={{ fontSize: 28, lineHeight: 1.4 }}>{about}</div>
      </div>
      <div
        style={{
          ...frame,
          display: "flex",
          position: "relative",
          overflow: "hidden",
          borderRadius: 24,
          background: "#ffffff",
        }}
      >
        <img
          src={data}
          width={width}
          height={height}
          style={{ position: "absolute", left: -x * width, top: -y * height }}
        />
        <div
          style={{
            ...frame,
            position: "absolute",
            top: 0,
            left: 0,
            borderRadius: 24,
            border: "2px solid rgba(0, 0, 0, 0.12)",
          }}
        />
      </div>
    </div>,
  );
}

export function productPreview(slug: SymbolName, shot: OgShot) {
  const { name, tagline } = project(slug);
  return shotPreview({ symbol: slug, title: name, about: tagline, shot });
}

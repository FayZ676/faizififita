import { ImageResponse } from "next/og";
import type { ReactNode } from "react";
import type { View } from "../frame";
import { InitialIcon } from "../project-icon";
import { project, type Project, type Slug } from "../projects";
import { colors, iconCorner, titleTracking, weight } from "../theme";
import { ogAsset, ogOptions } from "./og";

// A screenshot from app/_og, and the part of it to show
export type OgShot = { file: string; width: number; height: number; view: View };

const frame = { width: 512, height: 384 };

// A title as the pages set theirs, at a preview's size
export function ogTitle(fontSize: number) {
  return {
    fontFamily: "Red Hat Mono",
    fontSize,
    fontWeight: Number(weight.heading),
    lineHeight: 1.05,
    letterSpacing: fontSize * titleTracking,
  };
}

// Every link preview opens as the pages do, in pale peach and the site's fonts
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
        fontFamily: "Red Hat Text",
      }}
    >
      {children}
    </div>,
    await ogOptions(),
  );
}

// A project's icon as next/og can draw it: the PNG or SVG its page uses in the browser's tab, not the WebP on the page
export async function PreviewIcon({ project, size }: { project: Project; size: number }) {
  if ("initial" in project.icon) return <InitialIcon {...project.icon} size={size} />;
  const file = project.icon.src.endsWith(".svg") ? "icon.svg" : "icon.png";
  const src = await ogAsset(`../${project.slug}/${file}`);
  return <img src={src} width={size} height={size} style={{ borderRadius: size * iconCorner }} />;
}

// A project's icon, a title and a line about it, beside a screenshot in the same frame the pages use
export async function shotPreview({
  slug,
  title,
  about,
  shot,
}: {
  slug: Slug;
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
        <PreviewIcon project={project(slug)} size={88} />
        <div style={ogTitle(60)}>{title}</div>
        <div style={{ fontSize: 30, lineHeight: 1.4 }}>{about}</div>
      </div>
      <div
        style={{
          ...frame,
          display: "flex",
          position: "relative",
          overflow: "hidden",
          borderRadius: 24,
          background: colors.paper,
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
            border: `2px solid ${colors.edge}`,
          }}
        />
      </div>
    </div>,
  );
}

export function productPreview(slug: Slug, shot: OgShot) {
  const { name, tagline } = project(slug);
  return shotPreview({ slug, title: name, about: tagline, shot });
}

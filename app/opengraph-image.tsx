import { ogAsset, size } from "./_og/og";
import { preview } from "./_og/preview";
import { projects } from "./projects";
import { Dots } from "./symbols";

export { size };
export const contentType = "image/png";
export const dynamic = "force-static";
export const alt = "Faizi Fifita: Building is my love language.";

export default async function Image() {
  const photo = await ogAsset("faizi.png");

  return preview(
    <div style={{ display: "flex", flexDirection: "column", gap: 56, width: "100%" }}>
      <div style={{ display: "flex", alignItems: "center", gap: 24, fontSize: 32 }}>
        <img src={photo} width={88} height={88} style={{ borderRadius: 44, border: "4px solid #ffffff" }} />
        Faizi Fifita
      </div>
      <div style={{ fontSize: 96, fontWeight: 600, lineHeight: 1.05, letterSpacing: -4, width: 900 }}>
        Building is my love language.
      </div>
      <div style={{ display: "flex", justifyContent: "space-between" }}>
        {projects.map((project) => (
          <Dots key={project.slug} name={project.slug} size={72} color={project.color} />
        ))}
      </div>
    </div>,
  );
}

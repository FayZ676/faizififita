import { ogAsset, size } from "./_og/og";
import { preview, PreviewIcon } from "./_og/preview";
import { projects } from "./projects";

export { size };
export const contentType = "image/png";
export const dynamic = "force-static";
export const alt = "Faizi Fifita, above the icons of the apps and tools on this site.";

export default async function Image() {
  const photo = await ogAsset("faizi.png");

  return preview(
    <div style={{ display: "flex", flexDirection: "column", gap: 56, width: "100%" }}>
      <div
        style={{ display: "flex", alignItems: "center", gap: 40, fontSize: 96, fontWeight: 500, letterSpacing: -4 }}
      >
        <img src={photo} width={176} height={176} style={{ borderRadius: 88, border: "6px solid #ffffff" }} />
        Faizi Fifita
      </div>
      <div style={{ display: "flex", justifyContent: "space-between" }}>
        {projects.map((project) => (
          <PreviewIcon key={project.slug} project={project} size={80} />
        ))}
      </div>
    </div>,
  );
}

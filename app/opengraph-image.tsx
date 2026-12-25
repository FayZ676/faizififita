import { ogAsset, size } from "./_og/og";
import { ogTitle, preview, PreviewIcon } from "./_og/preview";
import { projects } from "./projects";
import { colors } from "./theme";

export { size };
export const contentType = "image/png";
export const dynamic = "force-static";
export const alt = "Faizi Fifita, above the icons of the apps and tools on this site.";

export default async function Image() {
  const photo = await ogAsset("faizi.png");

  return preview(
    <div style={{ display: "flex", flexDirection: "column", gap: 56, width: "100%" }}>
      <div style={{ display: "flex", alignItems: "center", gap: 40, ...ogTitle(96) }}>
        <img src={photo} width={176} height={176} style={{ borderRadius: 88, border: `6px solid ${colors.paper}` }} />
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

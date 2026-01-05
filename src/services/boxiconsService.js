import { svgTextToTexture } from "../utils/svgToTexture.js";

const BOXICONS_VERSION = "2.1.4";

// unpkg contient les SVG officiels du package boxicons
function getBoxiconsSvgUrl({ pack, name }) {
  // pack: "regular" | "solid" | "logos"
  return `https://unpkg.com/boxicons@${BOXICONS_VERSION}/svg/${pack}/${name}.svg`;
}

export async function loadBoxiconTexture(THREE, iconSpec) {
  const url = getBoxiconsSvgUrl(iconSpec);

  const res = await fetch(url);
  if (!res.ok) throw new Error(`Boxicons SVG fetch failed: ${url}`);

  const svgText = await res.text();

  // Si tu veux forcer une couleur uniforme (ex blanc), dé-commente :
  // const forced = svgText.replace(/currentColor/g, "#FFFFFF");
  // return svgTextToTexture(THREE, forced);

  return svgTextToTexture(THREE, svgText);
}

import { brand, pages } from "./site";
import type { CSSProperties } from "react";
export type Values = Record<string, string>;
export const assets: Values = {
  Logo: "/triangeice-tech.png",
  "Light logo": "/triangeice-tech-light.png",
  Favicon: "/mountain-icon.png",
  "Hero image": "/passu-glacier.jpg",
};
export const fonts: Values = {
  System: "system-ui, sans-serif",
  Humanist: '"Trebuchet MS", sans-serif',
  Serif: "Georgia, serif",
  Modern: "Arial, sans-serif",
  Mono: "ui-monospace, monospace",
};
export const options: Record<string, string[]> = {
  "Heading font": Object.keys(fonts),
  "Body font": Object.keys(fonts),
  "Text size": ["15", "16", "17", "18", "19", "20"],
  "Heading scale": ["90", "100", "110", "120"],
  "Logo width": ["200", "226", "246", "266", "280"],
  "Corner radius": ["0", "6", "12", "18", "24"],
};
export const defaults: Values = {
  "Site name": brand,
  Tagline: "Technology for a Changing Planet.",
  "About text":
    "TriangeIce Tech is an independent, early-stage climate technology initiative. We explore how satellite observations and software can make environmental data easier to interpret and reuse.",
  Tools: "Python, QGIS, PostGIS, PyTorch, Next.js, PostgreSQL",
  LinkedIn: "https://www.linkedin.com/company/triangeice-tech/",
  "Search title": "Technology for a Changing Planet",
  "Search description":
    "Explore climate software, geospatial analysis and Earth observation project proposals.",
  ...assets,
  "Logo width": "266",
  "Heading font": "System",
  "Body font": "System",
  "Text size": "16",
  "Heading scale": "100",
  "Corner radius": "12",
  "Dark color": "#071e33",
  "Link color": "#0864a4",
  "Accent color": "#63e3d0",
  "Highlight color": "#a5e6ff",
  "Section color": "#eff7fb",
  Kicker: "Independent climate technology",
  Headline: "Building Technology for a",
  "Highlighted line": "Changing Planet.",
  Introduction:
    "TriangeIce Tech explores Earth observation, geospatial intelligence, environmental data and artificial intelligence to develop practical solutions for environmental challenges.",
  "Primary button": "Explore Our Projects",
  "Primary destination": "projects",
  "Secondary button": "Collaborate With Us",
  "Secondary destination": "collaborate",
  "About heading": "About TriangeIce Tech",
  "Focus heading": "Technology focus areas",
  "Projects heading": "Featured projects",
  "Tools heading": "Technologies & tools",
  "Tools introduction": "Tools under consideration for the project roadmap",
  "Insights heading": "Latest technical insights",
  "Closing heading": "Have a dataset or a question?",
  "Show introduction": "yes",
  "Show focus areas": "yes",
  "Show projects": "yes",
  "Show comparison": "yes",
  "Show tools": "yes",
  "Show insights": "yes",
  "Show closing invitation": "yes",
  "Method heading": "How we work",
  "Method text":
    "We start with a question, identify the observations it requires and document the assumptions behind each map. Proposals stay labelled until work starts. Experimental tools need independent validation before any operational use.",
  "About introduction":
    "An independent initiative exploring climate resilience through Earth observation, software and spatial analysis.",
  "Projects introduction":
    "Explore project proposals, methods and open questions. Each project carries its current development status.",
  "Focus Areas introduction":
    "Six connected areas of climate technology, from sensing change to building software.",
  "Data & Insights introduction":
    "Technical notes, source datasets and interactive views. Follow the methods and examine their limits.",
  "Contact introduction":
    "Send a question about the work, flag a data issue or suggest a correction.",
  "Collaborate introduction":
    "Propose a dataset, a software contribution or a technical review. Tell us the question you want to investigate and what you could bring.",
  "Contact prompt": "How can we help?",
  "Collaborate prompt":
    "What would you like to build together? Describe your idea, data or expertise.",
  "Contact button": "Send message",
  "Collaborate button": "Submit proposal",
  "Map heading": "Karakoram from orbit",
  "Map introduction":
    "Move the divider to compare two Terra MODIS scenes. Select a point to read approximate coordinates. Cloud cover, viewing angle and image seams can change how snow appears.",
};
const destinations = Object.keys(pages).filter(Boolean);
for (const label of Object.values(pages)) {
  defaults[label + " label"] = label;
  defaults[label + " title"] = label;
}
for (const key of ["Primary destination", "Secondary destination"])
  options[key] = destinations;
export const panels: Record<string, Record<string, string[]>> = {
  SETTINGS: {
    General: [
      "Site name",
      "Tagline",
      "LinkedIn",
      "Search title",
      "Search description",
    ],
    Navigation: Object.values(pages).map((v) => v + " label"),
  },
  APPEARANCE: {
    Branding: Object.keys(assets).concat("Logo width"),
    Typography: ["Heading font", "Body font", "Text size", "Heading scale"],
    Theme: [
      "Dark color",
      "Link color",
      "Accent color",
      "Highlight color",
      "Section color",
      "Corner radius",
    ],
  },
  PAGES: {
    Home: [
      "Kicker",
      "Headline",
      "Highlighted line",
      "Introduction",
      "Primary button",
      "Primary destination",
      "Secondary button",
      "Secondary destination",
    ],
    "Home sections": [
      "Show introduction",
      "About heading",
      "Show focus areas",
      "Focus heading",
      "Show projects",
      "Projects heading",
      "Show comparison",
      "Show tools",
      "Tools heading",
      "Tools introduction",
      "Tools",
      "Show insights",
      "Insights heading",
      "Show closing invitation",
      "Closing heading",
    ],
    ...Object.fromEntries(
      Object.values(pages)
        .slice(1)
        .map((v) => [
          v,
          [
            v + " title",
            v + " introduction",
            ...(v === "About"
              ? ["About text", "Method heading", "Method text"]
              : v === "Contact" || v === "Collaborate"
                ? [v + " prompt", v + " button"]
                : v === "Data & Insights"
                  ? ["Map heading", "Map introduction"]
                  : []),
          ],
        ]),
    ),
  },
};
export const longField = (k: string) =>
  /introduction|description|text$|^Tools$|prompt/i.test(k) &&
  !k.startsWith("Show ");
export const limit = (k: string) =>
  k.endsWith(" label")
    ? 20
    : longField(k)
      ? 2000
      : k === "LinkedIn"
        ? 500
        : 160;
export function theme(v: Values): CSSProperties {
  return {
    "--ink": v["Dark color"],
    "--blue": v["Link color"],
    "--mint": v["Accent color"],
    "--highlight": v["Highlight color"],
    "--pale": v["Section color"],
    "--titles": fonts[v["Heading font"]],
    "--scale": Number(v["Heading scale"]) / 100,
    "--radius": v["Corner radius"] + "px",
    "--logo": v["Logo width"] + "px",
    fontFamily: fonts[v["Body font"]],
    fontSize: v["Text size"] + "px",
    color: v["Dark color"],
  } as CSSProperties;
}

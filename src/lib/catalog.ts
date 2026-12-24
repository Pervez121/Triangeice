import { cache } from "react";
import { prisma } from "./prisma";
import type { Section } from "@prisma/client";

export const sections = {
  PROJECT: "Projects",
  INSIGHT: "Technical insights",
  DATASET: "Datasets",
  FOCUS: "Focus areas",
  CONTRIBUTOR: "Contributors",
  MEDIA: "Media assets",
  SETTINGS: "Website settings",
};
export const paths = {
  PROJECT: "projects",
  INSIGHT: "data-insights",
  DATASET: "datasets",
  FOCUS: "focus-areas",
  CONTRIBUTOR: "contributors",
  MEDIA: "media",
  SETTINGS: "settings",
};
export const statuses = [
  "Proposed",
  "In Development",
  "Experimental",
  "Completed",
  "Archived",
];
export const categories = [
  "Technical article",
  "Environmental data analysis",
  "Research summary",
  "Climate visualization",
  "GIS tutorial",
  "Project findings",
  "Open dataset",
  "Technical documentation",
];
const publishing = [
  "Category",
  "Publication date",
  "Tags",
  "Body",
  "Citations",
  "Source URL",
  "Visualization URL",
];
export const schema: Record<Section, string[]> = {
  PROJECT: [
    "Status",
    "Problem",
    "Objectives",
    "Methodology",
    "Technologies",
    "Geography",
    "Data sources",
    "Image URL",
    "Map URL",
    "Visualization URL",
    "GitHub URL",
    "Demo URL",
    "Contributors",
    "Findings",
    "Limitations",
  ],
  INSIGHT: publishing,
  DATASET: [...publishing, "Download URL", "License"],
  FOCUS: ["Approach"],
  CONTRIBUTOR: [
    "Expertise",
    "Interests",
    "Contributions",
    "GitHub URL",
    "LinkedIn URL",
    "Portfolio URL",
  ],
  MEDIA: ["Asset URL", "Credit"],
  SETTINGS: ["Tools"],
};
export type Item = {
  section: Section;
  slug: string;
  title: string;
  summary: string;
  fields: Record<string, string>;
  published: boolean;
};
export const url = (item: Item) => "/" + paths[item.section] + "/" + item.slug;
const initial: Item[] = [];
function add(
  section: Section,
  slug: string,
  title: string,
  summary: string,
  fields: Item["fields"] = {},
) {
  initial.push({ section, slug, title, summary, fields, published: true });
}
add(
  "SETTINGS",
  "site",
  "Technology for a Changing Planet.",
  "TriangeIce Tech is an independent, early-stage climate technology initiative. We explore how satellite observations and software can make environmental data easier to interpret and reuse.",
  { Tools: "Python, QGIS, PostGIS, PyTorch, Next.js, PostgreSQL" },
);
[
  [
    "earth-observation",
    "Earth Observation",
    "Compare satellite images to study glaciers and changing land surfaces.",
    "Match acquisition dates by season and mask cloud cover before tracing a glacier boundary.",
  ],
  [
    "gis",
    "GIS & Remote Sensing",
    "Turn spatial layers into interactive maps of mountain landscapes.",
    "Reproject raster and vector data onto a common grid and preserve the original scale in the map legend.",
  ],
  [
    "analytics",
    "Environmental Data Analytics",
    "Examine climate trends with time series and interactive dashboards.",
    "Track missing observations alongside averages so readers can see where records are incomplete.",
  ],
  [
    "ai",
    "Artificial Intelligence & Machine Learning",
    "Explore deep learning for classifying ice, water and exposed rock.",
    "Compare predictions with manually labelled samples from separate valleys before reporting accuracy.",
  ],
  [
    "risk",
    "Disaster Risk Technology",
    "Explore glacial lake mapping and flood exposure for preparedness.",
    "Map potential exposure alongside uncertainty. These prototypes provide no forecasts or emergency alerts.",
  ],
  [
    "software",
    "Climate Software Development",
    "Design APIs, automated workflows and data platforms for environmental teams.",
    "Keep source metadata with each transformation and version the outputs for reproducibility.",
  ],
].forEach(([slug, title, summary, Approach]) =>
  add("FOCUS", slug, title, summary, { Approach }),
);
[
  [
    "hunza-glacier-explorer",
    "Hunza Glacier Explorer",
    "Compare dated glacier outlines and satellite scenes across the Hunza Valley.",
    "Glacier outlines and imagery often come from different years.",
    "Overlay dated boundaries on cloud-screened scenes.",
    "Hunza Valley",
  ],
  [
    "historical-glacier-change",
    "Historical Glacier Change Analysis",
    "Trace shifts in glacier extent across comparable seasons.",
    "Seasonal snow can obscure long-term change.",
    "Compare late-season outlines with a documented uncertainty margin.",
    "Karakoram",
  ],
  [
    "glacial-lakes",
    "Glacial Lake Mapping",
    "Locate possible glacial lakes and review water boundaries.",
    "Terrain shadows can resemble water.",
    "Check spectral water masks against terrain and manual review.",
    "Gilgit-Baltistan",
  ],
  [
    "climate-dashboard",
    "Gilgit-Baltistan Climate Dashboard",
    "Explore temperature and precipitation records by district.",
    "Gaps in observation records complicate comparisons.",
    "Aggregate monthly records and show missing dates.",
    "Gilgit-Baltistan",
  ],
  [
    "satellite-analysis",
    "Satellite Imagery Analysis",
    "Inspect cloud cover and image quality before analysis.",
    "Mixed pixels limit surface classification.",
    "Compare source bands and quality flags.",
    "Karakoram",
  ],
  [
    "data-explorer",
    "Environmental Data Explorer",
    "Search open datasets by location, scale and date.",
    "Sources describe coverage in different ways.",
    "Normalize spatial and temporal metadata.",
    "Multiple regions",
  ],
].forEach(([slug, title, summary, Problem, Methodology, Geography]) =>
  add("PROJECT", slug, title, summary, {
    Status: "Proposed",
    Problem,
    Objectives: summary,
    Methodology,
    Geography,
    Limitations:
      "Planning stage. Data selection and validation are still pending.",
  }),
);
add(
  "INSIGHT",
  "compare-scenes",
  "How to read a satellite image pair",
  "A short guide to comparing mountain scenes without mistaking seasonal snow for ice loss.",
  {
    Category: "GIS tutorial",
    "Publication date": "2026-12-24",
    Tags: "MODIS, GIS, glaciers",
    Body: "Start with the acquisition dates. The two Terra scenes in our viewer are one day apart. Find the same ridge on both sides of the divider. Look for shadows, cloud edges and abrupt seams between satellite passes.\n\nFor a longer study, choose images from similar points in the melt season. Align both grids, mask clouds and compare several years. Document the areas you cannot classify. A pair of true-color scenes alone cannot establish a change in glacier mass.",
    Citations:
      "NASA EOSDIS, Terra MODIS corrected reflectance, 15 and 16 October 2024, via GIBS.",
    "Source URL": "https://worldview.earthdata.nasa.gov/",
  },
);
add(
  "DATASET",
  "karakoram-scenes",
  "Karakoram image pair",
  "Two true-color JPEG views for visual comparison. The images cover 73–76° E and 35–37° N.",
  {
    Category: "Open dataset",
    "Publication date": "2026-12-24",
    Tags: "Terra, MODIS",
    Citations:
      "NASA EOSDIS GIBS, MODIS Terra Corrected Reflectance True Color, October 2024.",
    "Source URL": "https://worldview.earthdata.nasa.gov/",
    Body: "Use these rendered images for visual inspection only. They contain no calibrated spectral bands.",
  },
);
export const catalog = cache(async () => {
  const items = new Map(initial.map((i) => [url(i), i]));
  if (process.env.DATABASE_URL) {
    for (const row of await prisma.entry.findMany({
      where: { OR: [{ section: { not: "SETTINGS" } }, { slug: "site" }] },
      orderBy: { updatedAt: "desc" },
    })) {
      const item = { ...row, fields: row.fields as Item["fields"] };
      items.set(url(item), item);
    }
  }
  return Array.from(items.values());
});
export async function list(section: Section) {
  const rows = (await catalog()).filter(
    (i) => i.published && i.section === section,
  );
  return rows.sort((a, b) =>
    (b.fields["Publication date"] || "").localeCompare(
      a.fields["Publication date"] || "",
    ),
  );
}
export async function settings() {
  return (await list("SETTINGS"))[0] ?? initial[0];
}

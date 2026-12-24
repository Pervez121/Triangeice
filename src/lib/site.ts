export const brand = "TriangeIce Tech";
export const origin = new URL(process.env.SITE_URL || "http://localhost:3000");
export const pages = {
  "": "Home",
  about: "About",
  "focus-areas": "Focus Areas",
  projects: "Projects",
  "data-insights": "Data & Insights",
  collaborate: "Collaborate",
  contact: "Contact",
};
export function meta(
  title: string,
  description: string,
  path: string,
  name = brand,
) {
  return {
    title,
    description,
    alternates: { canonical: path },
    openGraph: {
      title: title + " | " + name,
      description,
      url: path,
      images: ["/ridge.jpg"],
      siteName: name,
    },
  };
}

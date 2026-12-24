import { origin, pages } from "@/src/lib/site";
import { catalog, url } from "@/src/lib/catalog";
export const dynamic = "force-dynamic";
export default async function sitemap() {
  return [
    ...Object.keys(pages).map((p) => "/" + p),
    ...(await catalog())
      .filter((i) => i.published && i.section !== "SETTINGS")
      .map(url),
  ].map((path) => ({ url: origin.origin + path }));
}

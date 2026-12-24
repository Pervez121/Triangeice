import { origin } from "@/src/lib/site";
export default function robots() {
  return {
    rules: {
      userAgent: "*",
      disallow: process.env.SITE_URL
        ? ["/dashboard", "/login", "/api/"]
        : ["/"],
    },
    sitemap: origin.origin + "/sitemap.xml",
  };
}

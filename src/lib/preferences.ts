import { cache } from "react";
import { settings } from "./catalog";
import { defaults, Values } from "./customize";
export const preferences = cache(async (): Promise<Values> => {
  const site = await settings();
  return {
    ...defaults,
    ...site.fields,
    "Hero image":
      site.fields["Hero image"] === "/ridge.jpg"
        ? defaults["Hero image"]
        : site.fields["Hero image"] || defaults["Hero image"],
    Tagline: site.title,
    "About text": site.summary,
  };
});

"use server";
import sharp from "sharp";
import { randomUUID } from "node:crypto";
import { revalidatePath } from "next/cache";
import { staff } from "./actions";
import { prisma } from "@/src/lib/prisma";
import {
  assets,
  defaults,
  limit,
  options,
  panels,
  Values,
} from "@/src/lib/customize";
import { preferences } from "@/src/lib/preferences";

function contrast(a: string, b: string) {
  function light(color: string) {
    const channels = [1, 3, 5]
      .map((i) => parseInt(color.slice(i, i + 2), 16) / 255)
      .map((c) => (c <= 0.04045 ? c / 12.92 : ((c + 0.055) / 1.055) ** 2.4));
    return (
      0.05 + channels[0] * 0.2126 + channels[1] * 0.7152 + channels[2] * 0.0722
    );
  }
  return Math.max(light(a) / light(b), light(b) / light(a));
}
export async function customize(form: FormData) {
  const user = await staff();
  const field = (k: string) => String(form.get(k) ?? "").trim();
  const tab = field("tab"),
    panel = field("panel");
  if (
    user.role !== "SUPER_ADMIN" ||
    !Object.hasOwn(panels, tab) ||
    !Object.hasOwn(panels[tab], panel)
  )
    return "Access denied.";
  const changes: Values = {};
  const uploads: { slug: string; bytes: string; version: string }[] = [];
  for (const key of panels[tab][panel]) {
    if (field("reset") === "yes") {
      changes[key] = defaults[key];
      continue;
    }
    if (Object.hasOwn(assets, key)) {
      if (field("restore " + key)) {
        changes[key] = assets[key];
        continue;
      }
      const file = form.get(key);
      if (!file || typeof file === "string" || !file.size) continue;
      if (file.size > 800000) return "Each image must be under 800 KB.";
      try {
        const image = sharp(Buffer.from(await file.arrayBuffer()), {
          limitInputPixels: 16000000,
        });
        const { format } = await image.metadata();
        if (!format || !["png", "jpeg", "webp"].includes(format))
          return "Use PNG, JPEG or WebP.";
        const hero = key === "Hero image",
          icon = key === "Favicon";
        const resized = image
          .rotate()
          .resize(
            icon ? 128 : hero ? 1920 : 1000,
            icon ? 128 : hero ? 1200 : 300,
            {
              fit: icon ? "contain" : "inside",
              withoutEnlargement: !icon,
              background: "#00000000",
            },
          );
        const bytes = (
          await (
            hero ? resized.webp({ quality: 84 }) : resized.png()
          ).toBuffer()
        ).toString("base64");
        const slot = key.toLowerCase().replace(" ", "-"),
          version = randomUUID();
        uploads.push({ slug: "asset-" + slot, version, bytes });
        changes[key] = "/brand/" + slot + "?v=" + version;
      } catch {
        return "Use a valid PNG, JPEG or WebP up to 16 megapixels.";
      }
      continue;
    }
    const value = key.startsWith("Show ")
      ? form.has(key)
        ? "yes"
        : "no"
      : field(key);
    if (
      (!value && !["LinkedIn", "Highlighted line"].includes(key)) ||
      value.length > limit(key) ||
      (options[key] && !options[key].includes(value)) ||
      (key.endsWith(" color") && !/^#[0-9a-f]{6}$/i.test(value))
    )
      return "Check the field " + key;
    if (
      key === "LinkedIn" &&
      value &&
      !/^https:\/\/(www\.)?linkedin\.com\/company\/[a-z0-9_-]+\/?$/i.test(value)
    )
      return "Enter a LinkedIn company URL or leave it empty.";
    changes[key] = value;
  }
  const current = await preferences();
  const merged = { ...current, ...changes };
  if (
    panel === "Theme" &&
    (["#ffffff", merged["Section color"]].some((bg) =>
      [merged["Dark color"], merged["Link color"], "#41576a"].some(
        (text) => contrast(bg, text) < 4.5,
      ),
    ) ||
      [merged["Accent color"], merged["Highlight color"], "#dfecf6"].some(
        (text) => contrast(merged["Dark color"], text) < 4.5,
      ) ||
      [merged["Accent color"], merged["Highlight color"]].some(
        (text) => contrast("#183851", text) < 4.5,
      ))
  )
    return "Increase contrast. Use dark ink and links, light accents and a pale section background.";
  await prisma.$transaction(
    async (tx) => {
      const where = {
        section_slug: { section: "SETTINGS" as const, slug: "site" },
      };
      const site = await tx.entry.findUnique({ where });
      const fields = { ...((site?.fields as Values) ?? {}), ...changes };
      const data = {
        title: changes.Tagline ?? site?.title ?? current.Tagline,
        summary:
          changes["About text"] ?? site?.summary ?? current["About text"],
        fields,
        published: true,
      };
      await tx.entry.upsert({
        where,
        create: { ...where.section_slug, ...data },
        update: data,
      });
      for (const { slug, ...fields } of uploads) {
        const key = { section: "SETTINGS" as const, slug };
        await tx.entry.upsert({
          where: { section_slug: key },
          create: {
            ...key,
            title: slug,
            summary: "Site artwork",
            fields,
            published: false,
          },
          update: { fields },
        });
      }
    },
    { isolationLevel: "Serializable" },
  );
  revalidatePath("/", "layout");
  return null;
}

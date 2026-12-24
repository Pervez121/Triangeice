import { prisma } from "@/src/lib/prisma";
import { assets } from "@/src/lib/customize";
export async function GET(
  request: Request,
  { params }: { params: Promise<{ slot: string }> },
) {
  const { slot } = await params;
  if (
    !Object.keys(assets)
      .map((k) => k.toLowerCase().replace(" ", "-"))
      .includes(slot)
  )
    return new Response(null, { status: 404 });
  const row = await prisma.entry.findUnique({
    where: { section_slug: { section: "SETTINGS", slug: "asset-" + slot } },
    select: { fields: true },
  });
  const asset = row?.fields as { bytes: string; version: string } | undefined;
  if (!asset || asset.version !== new URL(request.url).searchParams.get("v"))
    return new Response(null, { status: 404 });
  return new Response(new Uint8Array(Buffer.from(asset.bytes, "base64")), {
    headers: {
      "Content-Type": slot === "hero-image" ? "image/webp" : "image/png",
      "Cache-Control": "public, max-age=86400, immutable",
      "X-Content-Type-Options": "nosniff",
    },
  });
}

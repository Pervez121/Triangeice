import { preferences } from "@/src/lib/preferences";
import "./globals.css";
import { origin } from "@/src/lib/site";
export const dynamic = "force-dynamic";
export async function generateMetadata() {
  const v = await preferences();
  return {
    icons: { icon: v.Favicon, apple: v.Favicon },
    metadataBase: origin,
    title: { default: v["Site name"], template: "%s | " + v["Site name"] },
    robots: { index: !!process.env.SITE_URL, follow: true },
  };
}
export default function Root({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}

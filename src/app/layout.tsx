import "./globals.css";
import { brand, origin } from "@/src/lib/site";
export const metadata = {
  metadataBase: origin,
  title: { default: brand, template: "%s | " + brand },
  robots: { index: !!process.env.SITE_URL, follow: true },
};
export default function Root({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}

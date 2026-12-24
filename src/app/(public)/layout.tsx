import { preferences } from "@/src/lib/preferences";
import { theme } from "@/src/lib/customize";
import Navbar from "@/src/components/Navbar";
import Footer from "@/src/components/Footer";
export const dynamic = "force-dynamic";
export default async function Public({
  children,
}: {
  children: React.ReactNode;
}) {
  const v = await preferences();
  return (
    <div className="website" style={theme(v)}>
      <Navbar config={v} />
      <main id="content">{children}</main>
      <Footer config={v} />
    </div>
  );
}

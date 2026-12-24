import Navbar from "@/src/components/Navbar";
import Footer from "@/src/components/Footer";
export const dynamic = "force-dynamic";
export default function Public({ children }: { children: React.ReactNode }) {
  return (
    <>
      <Navbar />
      <main id="content">{children}</main>
      <Footer />
    </>
  );
}

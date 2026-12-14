import Navbar from "@/src/components/Navbar";
import Footer from "@/src/components/Footer";
import SectionTitle from "@/src/components/SectionTitle";
import SubmissionForm from "@/src/components/SubmissionForm";

export default function ContactPage() {
  return (
    <div className="min-h-screen bg-slate-50 text-slate-900">
      <Navbar />
      <main id="main-content">
        <section className="mx-auto max-w-7xl px-6 py-20 sm:px-8 lg:px-12">
          <SectionTitle
            eyebrow="Contact"
            title="Let’s connect"
            description="We welcome inquiries from volunteers, partners, supporters, and communities who want to collaborate."
          />
          <div className="mt-10"><SubmissionForm /></div>
        </section>
      </main>
      <Footer />
    </div>
  );
}

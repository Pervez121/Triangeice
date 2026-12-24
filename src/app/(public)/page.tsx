import Hero from "@/src/components/Hero";
import MapView from "@/src/components/Map";
import Cards from "@/src/components/ProjectCard";
import Button from "@/src/components/Button";
import { list, settings } from "@/src/lib/catalog";
import { meta, brand, origin } from "@/src/lib/site";
export const metadata = meta(
  "Technology for a Changing Planet",
  "Explore climate software, geospatial analysis and Earth observation project proposals.",
  "/",
);
export default async function Home() {
  const site = await settings();
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify({
            "@context": "https://schema.org",
            "@type": "WebSite",
            name: brand,
            url: origin.href,
          }),
        }}
      />
      <Hero />
      <section className="wrap blocky intro">
        <h2>About TriangeIce Tech</h2>
        <p>{site.summary}</p>
      </section>
      <section className="pale">
        <div className="wrap blocky">
          <h2>Technology focus areas</h2>
          <Cards items={await list("FOCUS")} />
        </div>
      </section>
      <section className="wrap blocky">
        <h2>Featured projects</h2>
        <Cards
          items={(await list("PROJECT"))
            .filter((i) => i.fields.Status !== "Archived")
            .slice(0, 3)}
        />
      </section>
      <MapView />
      <section className="wrap blocky">
        <h2>Technologies & tools</h2>
        <p>Tools under consideration for the project roadmap</p>
        <div className="tools">
          {site.fields.Tools?.split(",").map((t) => (
            <span key={t}>{t}</span>
          ))}
        </div>
      </section>
      <section className="pale">
        <div className="wrap blocky">
          <h2>Latest technical insights</h2>
          <Cards
            items={[
              ...(await list("INSIGHT")).slice(0, 2),
              ...(await list("DATASET")).slice(0, 1),
            ]}
          />
        </div>
      </section>
      <section className="wrap blocky">
        <h2>Have a dataset or a question?</h2>
        <Button href="/collaborate">Collaborate With Us →</Button>
      </section>
    </>
  );
}

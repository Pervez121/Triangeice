import { preferences } from "@/src/lib/preferences";
import Hero from "@/src/components/Hero";
import MapView from "@/src/components/Map";
import Cards from "@/src/components/ProjectCard";
import Button from "@/src/components/Button";
import { list } from "@/src/lib/catalog";
import { meta, origin } from "@/src/lib/site";
export async function generateMetadata() {
  const v = await preferences();
  return meta(v["Search title"], v["Search description"], "/", v["Site name"]);
}
export default async function Home() {
  const v = await preferences();
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify({
            "@context": "https://schema.org",
            "@type": "WebSite",
            name: v["Site name"],
            url: origin.href,
          }).replaceAll("<", "\\u003c"),
        }}
      />
      <Hero />
      {v["Show introduction"] === "yes" && (
        <section className="wrap blocky intro">
          <h2>{v["About heading"]}</h2>
          <p>{v["About text"]}</p>
        </section>
      )}
      {v["Show focus areas"] === "yes" && (
        <section className="pale">
          <div className="wrap blocky">
            <h2>{v["Focus heading"]}</h2>
            <Cards items={await list("FOCUS")} />
          </div>
        </section>
      )}
      {v["Show projects"] === "yes" && (
        <section className="wrap blocky">
          <h2>{v["Projects heading"]}</h2>
          <Cards
            items={(await list("PROJECT"))
              .filter((i) => i.fields.Status !== "Archived")
              .slice(0, 3)}
          />
        </section>
      )}
      {v["Show comparison"] === "yes" && (
        <MapView
          heading={v["Map heading"]}
          introduction={v["Map introduction"]}
        />
      )}
      {v["Show tools"] === "yes" && (
        <section className="wrap blocky">
          <h2>{v["Tools heading"]}</h2>
          <p>{v["Tools introduction"]}</p>
          <div className="tools">
            {v.Tools?.split(",").map((t) => (
              <span key={t}>{t}</span>
            ))}
          </div>
        </section>
      )}
      {v["Show insights"] === "yes" && (
        <section className="pale">
          <div className="wrap blocky">
            <h2>{v["Insights heading"]}</h2>
            <Cards
              items={[
                ...(await list("INSIGHT")).slice(0, 2),
                ...(await list("DATASET")).slice(0, 1),
              ]}
            />
          </div>
        </section>
      )}
      {v["Show closing invitation"] === "yes" && (
        <section className="wrap blocky">
          <h2>{v["Closing heading"]}</h2>
          <Button href={"/" + v["Secondary destination"]}>
            {v["Secondary button"]} →
          </Button>
        </section>
      )}
    </>
  );
}

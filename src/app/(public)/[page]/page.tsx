import { preferences } from "@/src/lib/preferences";
import Link from "next/link";
import { notFound } from "next/navigation";
import { meta, pages } from "@/src/lib/site";
import { list } from "@/src/lib/catalog";
import Cards from "@/src/components/ProjectCard";
import SubmissionForm from "@/src/components/SubmissionForm";
import MapView from "@/src/components/Map";
type Props = { params: Promise<{ page: string }> };
async function info({ params }: Props) {
  const { page } = await params;
  if (!Object.hasOwn(pages, page)) notFound();
  const key = page as keyof typeof pages;
  const v = await preferences();
  return {
    key,
    title: v[pages[key] + " title"],
    summary: v[pages[key] + " introduction"],
    v,
  };
}
export async function generateMetadata(props: Props) {
  const { key, title, summary, v } = await info(props);
  return meta(title, summary, "/" + key, v["Site name"]);
}
export default async function Page(props: Props) {
  const { key, title, summary, v } = await info(props);
  const people = key === "about" ? await list("CONTRIBUTOR") : [];
  return (
    <>
      <section className="wrap blocky">
        <div className="eyebrow">{v["Site name"]}</div>
        <h1>{title}</h1>
        <p className="lead">{summary}</p>
        {key === "projects" && <Cards items={await list("PROJECT")} />}
        {key === "focus-areas" && <Cards items={await list("FOCUS")} />}
        {key === "about" && (
          <>
            <h2>{v.Tagline}</h2>
            <p>{v["About text"]}</p>
            <h2>{v["Method heading"]}</h2>
            <p>{v["Method text"]}</p>
            {people.length > 0 && (
              <>
                <h2>Contributors</h2>
                <Cards items={people} />
              </>
            )}
            <Link href="/collaborate">Explore collaboration →</Link>
          </>
        )}
        {key === "data-insights" && (
          <>
            <h2>Insights</h2>
            <Cards items={await list("INSIGHT")} />
            <h2>Datasets</h2>
            <Cards items={await list("DATASET")} />
          </>
        )}
        {(key === "contact" || key === "collaborate") && (
          <SubmissionForm
            prompt={v[pages[key] + " prompt"]}
            button={v[pages[key] + " button"]}
            collaborate={key === "collaborate"}
          />
        )}
      </section>
      {key === "data-insights" && (
        <MapView
          heading={v["Map heading"]}
          introduction={v["Map introduction"]}
        />
      )}
    </>
  );
}

import Link from "next/link";
import { notFound } from "next/navigation";
import { meta, pages } from "@/src/lib/site";
import { list, settings } from "@/src/lib/catalog";
import Cards from "@/src/components/ProjectCard";
import SubmissionForm from "@/src/components/SubmissionForm";
import MapView from "@/src/components/Map";
const descriptions = {
  about:
    "An independent initiative exploring climate resilience through Earth observation, software and spatial analysis.",
  projects:
    "Explore project proposals, methods and open questions. Each project carries its current development status.",
  "focus-areas":
    "Six connected areas of climate technology, from sensing change to building software.",
  "data-insights":
    "Technical notes, source datasets and interactive views. Follow the methods and examine their limits.",
  contact:
    "Send a question about the work, flag a data issue or suggest a correction.",
  collaborate:
    "Propose a dataset, a software contribution or a technical review. Tell us the question you want to investigate and what you could bring.",
};
type Props = { params: Promise<{ page: string }> };
async function info({ params }: Props) {
  const { page } = await params;
  if (!Object.hasOwn(descriptions, page)) notFound();
  const key = page as keyof typeof descriptions;
  return { key, title: pages[key], summary: descriptions[key] };
}
export async function generateMetadata(props: Props) {
  const { key, title, summary } = await info(props);
  return meta(title, summary, "/" + key);
}
export default async function Page(props: Props) {
  const { key, title, summary } = await info(props);
  const people = key === "about" ? await list("CONTRIBUTOR") : [];
  return (
    <>
      <section className="wrap blocky">
        <div className="eyebrow">TriangeIce Tech</div>
        <h1>{title}</h1>
        <p className="lead">{summary}</p>
        {key === "projects" && <Cards items={await list("PROJECT")} />}
        {key === "focus-areas" && <Cards items={await list("FOCUS")} />}
        {key === "about" && (
          <>
            <h2>{(await settings()).title}</h2>
            <p>{(await settings()).summary}</p>
            <h2>How we work</h2>
            <p>
              We start with a question, identify the observations it requires
              and document the assumptions behind each map. Proposals stay
              labelled until work starts. Experimental tools need independent
              validation before any operational use.
            </p>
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
          <SubmissionForm collaborate={key === "collaborate"} />
        )}
      </section>
      {key === "data-insights" && <MapView />}
    </>
  );
}

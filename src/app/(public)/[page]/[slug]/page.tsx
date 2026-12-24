import { notFound } from "next/navigation";
import { meta } from "@/src/lib/site";
import { catalog, url, paths } from "@/src/lib/catalog";
type Props = { params: Promise<{ page: string; slug: string }> };
async function find({ params }: Props) {
  const { page, slug } = await params;
  const item = (await catalog()).find(
    (i) =>
      i.published &&
      url(i) === "/" + page + "/" + slug &&
      i.section !== "SETTINGS",
  );
  if (!item) notFound();
  return item;
}
export async function generateMetadata(props: Props) {
  const i = await find(props);
  return meta(i.title, i.summary, url(i));
}
export default async function Detail(props: Props) {
  const i = await find(props);
  return (
    <article className="wrap blocky prose">
      <a
        href={
          "/" +
          (["MEDIA", "DATASET"].includes(i.section)
            ? "data-insights"
            : i.section === "CONTRIBUTOR"
              ? "about"
              : paths[i.section])
        }
      >
        ← Back to overview
      </a>
      <h1>{i.title}</h1>
      <p className="lead">{i.summary}</p>
      {Object.entries(i.fields)
        .filter(([, v]) => v)
        .map(([key, value]) => (
          <div key={key}>
            <h2>{key}</h2>
            {key.endsWith("URL") ? (
              <a href={value} rel="noreferrer">
                {value} ↗
              </a>
            ) : (
              <p>{value}</p>
            )}
          </div>
        ))}
      {i.slug === "karakoram-scenes" && i.section === "DATASET" && (
        <p>
          <a download href="/karakoram.jpg">
            15 October JPEG
          </a>{" "}
          ·{" "}
          <a download href="/karakoram-16.jpg">
            16 October JPEG
          </a>
        </p>
      )}
    </article>
  );
}

import Link from "next/link";
import { Item, url } from "@/src/lib/catalog";
export default function Cards({ items }: { items: Item[] }) {
  return (
    <div className="cards">
      {items.map((item, i) => (
        <Link className="tile" href={url(item)} key={url(item)}>
          <div className="label">
            {item.fields.Status ||
              item.fields.Category ||
              String(i + 1).padStart(2, "0")}{" "}
            <span aria-hidden>↗</span>
          </div>
          <h3>{item.title}</h3>
          <p>{item.summary}</p>
          {item.fields["Publication date"] && (
            <time>{item.fields["Publication date"]}</time>
          )}
        </Link>
      ))}
    </div>
  );
}

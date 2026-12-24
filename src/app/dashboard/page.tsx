import { preferences } from "@/src/lib/preferences";
import Customizer from "./Customizer";
import { panels } from "@/src/lib/customize";
import Link from "next/link";
import { staff, logout, save } from "./actions";
import {
  catalog,
  Item,
  sections,
  statuses,
  categories,
  schema,
  url,
} from "@/src/lib/catalog";
import { prisma } from "@/src/lib/prisma";
import type { Section } from "@prisma/client";
import { Logo } from "@/src/components/Navbar";
export const metadata = { title: "Dashboard", robots: { index: false } };
function Editor({ section, item }: { section: Section; item?: Item }) {
  return (
    <form className="box" action={save}>
      <input type="hidden" name="tab" value={section} />
      <input type="hidden" name="id" value={item?.slug || ""} />
      <label>
        URL slug
        <input
          name="slug"
          required
          maxLength={90}
          pattern="[a-z0-9]+(-[a-z0-9]+)*"
          readOnly={!!item}
          defaultValue={item?.slug}
        />
      </label>
      <label>
        {section === "CONTRIBUTOR"
          ? "Name"
          : section === "SETTINGS"
            ? "Tagline"
            : "Title"}
        <input
          required
          maxLength={160}
          name="title"
          defaultValue={item?.title}
        />
      </label>
      <label>
        {section === "SETTINGS" ? "About text" : "Summary"}
        <textarea
          required
          maxLength={2000}
          name="summary"
          defaultValue={item?.summary}
        />
      </label>
      {schema[section].map((k) => {
        const val = item?.fields[k],
          options =
            k === "Status" ? statuses : k === "Category" ? categories : null;
        return (
          <label key={k}>
            {k}
            {options ? (
              <select name={k} defaultValue={val}>
                {options.map((o) => (
                  <option key={o}>{o}</option>
                ))}
              </select>
            ) : k === "Publication date" || k.endsWith("URL") ? (
              <input
                name={k}
                type={k === "Publication date" ? "date" : "url"}
                pattern={k.endsWith("URL") ? "https://.+" : undefined}
                defaultValue={val}
                required={k === "Publication date" || k === "Asset URL"}
              />
            ) : (
              <textarea
                name={k}
                defaultValue={val}
                rows={k === "Body" ? 10 : 2}
              />
            )}
          </label>
        );
      })}
      {section !== "SETTINGS" && (
        <label>
          <input
            type="checkbox"
            name="published"
            defaultChecked={item?.published}
          />{" "}
          Published on site
        </label>
      )}
      <button>Save changes</button>
    </form>
  );
}
export default async function Dashboard({
  searchParams,
}: {
  searchParams: Promise<Record<string, string>>;
}) {
  const user = await staff(),
    admin = user.role === "SUPER_ADMIN",
    params = await searchParams;
  const tabs: Record<string, string> = { ...sections };
  if (admin) {
    tabs.PAGES = "Pages";
    tabs.APPEARANCE = "Appearance";
    tabs.INBOX = "Inquiries";
    tabs.USERS = "Permissions";
  } else delete tabs.SETTINGS;
  const tab = Object.hasOwn(tabs, params.tab) ? params.tab : "PROJECT";
  const groups = panels[tab];
  const panel =
    groups && Object.hasOwn(groups, params.panel)
      ? params.panel
      : groups
        ? Object.keys(groups)[0]
        : "";
  const rows = (await catalog()).filter((i) => i.section === tab);
  const edit = rows.find((i) => i.slug === params.edit);
  return (
    <>
      <header>
        <div className="wrap bar">
          <Logo config={await preferences()} />
          <span>{user.name}</span>
          <form action={logout}>
            <button>Sign out</button>
          </form>
        </div>
      </header>
      <main className="wrap admin">
        <aside>
          <small>Site management</small>
          {Object.entries(tabs).map(([k, v]) => (
            <Link
              key={k}
              aria-current={tab === k ? "page" : undefined}
              href={"/dashboard?tab=" + k}
            >
              {v}
            </Link>
          ))}
        </aside>
        <section>
          <h1>{tabs[tab]}</h1>
          {params.saved && <p role="status">Changes saved.</p>}
          {params.error && (
            <p role="alert">
              Check the slug is unique and use valid dates and HTTPS links.
            </p>
          )}
          {groups ? (
            <>
              <div className="paneltabs">
                {Object.keys(groups).map((name) => (
                  <Link
                    key={name}
                    aria-current={panel === name ? "page" : undefined}
                    href={
                      "/dashboard?tab=" +
                      tab +
                      "&panel=" +
                      encodeURIComponent(name)
                    }
                  >
                    {name}
                  </Link>
                ))}
              </div>
              <Customizer
                key={tab + panel}
                values={await preferences()}
                tab={tab}
                panel={panel}
              />
            </>
          ) : tab === "USERS" ? (
            (
              await prisma.user.findMany({
                select: { id: true, name: true, email: true, role: true },
                where: {
                  role: { in: ["SUPER_ADMIN", "CONTENT_EDITOR", "DISABLED"] },
                },
              })
            ).map((u) => (
              <form className="box" key={u.id} action={save}>
                <strong>
                  {u.name} · {u.email}
                </strong>
                <input name="tab" type="hidden" value={tab} />
                <input name="id" type="hidden" value={u.id} />
                {u.id === user.id ? (
                  "Your administrator account"
                ) : (
                  <>
                    <label>
                      Access
                      <select name="role" defaultValue={u.role}>
                        <option>SUPER_ADMIN</option>
                        <option>CONTENT_EDITOR</option>
                        <option>DISABLED</option>
                      </select>
                    </label>
                    <button>Update access</button>
                  </>
                )}
              </form>
            ))
          ) : tab === "INBOX" ? (
            <>
              <p>Contact and collaboration messages, newest first.</p>
              {(
                await prisma.submission.findMany({
                  where: { kind: { in: ["CONTACT", "COLLABORATION"] } },
                  orderBy: { createdAt: "desc" },
                })
              ).map((m) => (
                <form key={m.id} action={save} className="box">
                  <small>
                    {m.kind} · {m.createdAt.toISOString().slice(0, 10)}
                  </small>
                  <strong>
                    {m.name} · {m.email}
                  </strong>
                  <p>{m.message}</p>
                  <input type="hidden" name="tab" value={tab} />
                  <input type="hidden" name="id" value={m.id} />
                  <button name="handled" value={m.handled ? "no" : "yes"}>
                    {m.handled ? "Reopen" : "Mark handled"}
                  </button>
                </form>
              ))}
            </>
          ) : edit || (params.edit === "new" && tab !== "SETTINGS") ? (
            <Editor section={tab as Section} item={edit} />
          ) : (
            <>
              {tab !== "SETTINGS" && (
                <Link
                  className="btn primary"
                  href={"/dashboard?tab=" + tab + "&edit=new"}
                >
                  New entry +
                </Link>
              )}
              {rows.map((i) => (
                <div key={i.slug} className="box">
                  <strong>{i.title}</strong>
                  <span>{i.published ? "Published" : "Draft"}</span>
                  <Link href={"/dashboard?tab=" + tab + "&edit=" + i.slug}>
                    Edit
                  </Link>
                  {i.published && tab !== "SETTINGS" && (
                    <Link href={url(i)}>View →</Link>
                  )}
                </div>
              ))}
            </>
          )}
        </section>
      </main>
    </>
  );
}

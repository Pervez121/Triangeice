"use server";
import { redirect } from "next/navigation";
import { cookies } from "next/headers";
import { getCurrentUser, SESSION_COOKIE } from "@/src/lib/session";
import { prisma } from "@/src/lib/prisma";
import { canAccessDashboard } from "@/src/lib/roles";
import {
  catalog,
  categories,
  statuses,
  schema,
  sections,
} from "@/src/lib/catalog";
import type { Section } from "@prisma/client";
export async function staff() {
  const user = await getCurrentUser();
  if (!user || !canAccessDashboard(user.role)) redirect("/login");
  return user;
}
export async function logout() {
  const jar = await cookies();
  const token = jar.get(SESSION_COOKIE)?.value;
  if (token) await prisma.session.deleteMany({ where: { token } });
  jar.delete(SESSION_COOKIE);
  redirect("/login");
}
export async function save(f: FormData) {
  const user = await staff();
  const admin = user.role === "SUPER_ADMIN";
  const get = (k: string) => String(f.get(k) ?? "").trim();
  const tab = get("tab"),
    id = get("id");
  if (!admin && ["USERS", "INBOX", "SETTINGS"].includes(tab))
    redirect("/dashboard");
  if (tab === "USERS") {
    const role = get("role");
    if (
      user.id === id ||
      !(
        role === "CONTENT_EDITOR" ||
        role === "DISABLED" ||
        role === "SUPER_ADMIN"
      )
    )
      redirect("/dashboard");
    await prisma.$transaction([
      prisma.user.update({ where: { id }, data: { role } }),
      prisma.session.deleteMany({ where: { userId: id } }),
    ]);
  } else if (tab === "INBOX") {
    await prisma.submission.update({
      where: { id, kind: { in: ["CONTACT", "COLLABORATION"] } },
      data: { handled: get("handled") === "yes" },
    });
  } else {
    if (!Object.hasOwn(sections, tab)) redirect("/dashboard");
    const section = tab as Section;
    const slug = get("slug"),
      title = get("title"),
      summary = get("summary");
    const invalid = () =>
      redirect(
        "/dashboard?tab=" +
          tab +
          "&error=1&edit=" +
          encodeURIComponent(id || "new"),
      );
    if (
      !/^[a-z0-9]+(-[a-z0-9]+)*$/.test(slug) ||
      slug === "new" ||
      slug.length > 90 ||
      !title ||
      title.length > 160 ||
      !summary ||
      summary.length > 2000 ||
      (id && id !== slug) ||
      (section === "SETTINGS" && slug !== "site")
    )
      return invalid();
    const fields: Record<string, string> = {};
    for (const k of schema[section]) {
      const v = get(k);
      if (v.length > 40000) return invalid();
      if (
        k.endsWith("URL") &&
        v &&
        (!URL.canParse(v) || new URL(v).protocol !== "https:")
      )
        return invalid();
      if (
        (k === "Status" && !statuses.includes(v)) ||
        (k === "Category" && !categories.includes(v)) ||
        (k === "Publication date" &&
          (!/^\d{4}-\d{2}-\d{2}$/.test(v) ||
            !Number.isFinite(Date.parse(v)) ||
            new Date(v).toISOString().slice(0, 10) !== v)) ||
        (k === "Asset URL" && !v)
      )
        return invalid();
      fields[k] = v;
    }
    const data = {
      title,
      summary,
      fields,
      published: get("published") === "on" || section === "SETTINGS",
    };
    if (
      !id &&
      (await catalog()).some((i) => i.section === section && i.slug === slug)
    )
      return invalid();
    await prisma.entry.upsert({
      where: { section_slug: { section, slug } },
      create: { section, slug, ...data },
      update: data,
    });
  }
  redirect("/dashboard?tab=" + tab + "&saved=1");
}

import Link from "next/link";

const links = [
  { href: "/about", label: "About" },
  { href: "/climate-change", label: "Climate Change" },
  { href: "/projects", label: "Projects" },
  { href: "/communities", label: "Communities" },
  { href: "/research", label: "Research" },
  { href: "/volunteer", label: "Volunteer" },
  { href: "/contact", label: "Contact" },
];

export default function Navbar() {
  return (
    <header className="border-b border-slate-200 bg-white">
      <div className="mx-auto flex max-w-7xl items-center justify-between px-6 py-4 sm:px-8 lg:px-12">
        <Link href="/" className="text-lg font-semibold tracking-wide text-slate-900 hover:text-emerald-800">
          Triangeice Institute
        </Link>
        <nav aria-label="Primary navigation" className="hidden gap-6 text-sm font-medium text-slate-700 xl:flex">
          {links.map((link) => (
              <Link key={link.href} href={link.href} className="hover:text-emerald-700">
              {link.label}
            </Link>
          ))}
        </nav>
        <details className="relative xl:hidden">
          <summary className="cursor-pointer p-2 font-medium">Menu</summary>
          <nav aria-label="Mobile navigation" className="absolute right-0 z-50 mt-2 w-60 rounded-lg border border-slate-200 bg-white p-2 shadow-lg">
            {links.map(link => (
              <Link key={link.href} href={link.href} className="block rounded p-3 hover:bg-sky-50">{link.label}</Link>
            ))}
          </nav>
        </details>
      </div>
    </header>
  );
}

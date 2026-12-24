import Link from "next/link";
import { brand, pages } from "@/src/lib/site";
export function Logo() {
  return (
    <Link className="brand" href="/">
      <svg aria-hidden viewBox="0 0 48 48" width="40">
        <path d="M2 39L23 4l7 12-5 9-2-5-11 19Z" fill="#127ace" />
        <path d="M17 39l16-21 13 21Z" fill="#19ae9b" />
      </svg>
      {brand}
    </Link>
  );
}
export default function Navbar() {
  const links = Object.entries(pages).map(([path, title]) => (
    <Link key={path} href={"/" + path}>
      {title}
    </Link>
  ));
  return (
    <header>
      <div className="wrap bar">
        <a className="skip" href="#content">
          Skip to content
        </a>
        <Logo />
        <nav>{links}</nav>
        <details>
          <summary>Menu</summary>
          <nav>{links}</nav>
        </details>
      </div>
    </header>
  );
}

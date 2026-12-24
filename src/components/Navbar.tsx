import Image from "next/image";
import Link from "next/link";
import { brand, pages } from "@/src/lib/site";
export function Logo({ light = false }: { light?: boolean }) {
  return (
    <Link className="brand" href="/">
      <Image
        src={light ? "/triangeice-tech-light.png" : "/triangeice-tech.png"}
        alt={brand}
        width={810}
        height={138}
        loading="eager"
        unoptimized
      />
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

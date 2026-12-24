import type { Values } from "@/src/lib/customize";
import Image from "next/image";
import Link from "next/link";
import { pages } from "@/src/lib/site";
export function Logo({
  light = false,
  config,
}: {
  light?: boolean;
  config: Values;
}) {
  return (
    <Link className="brand" href="/">
      <Image
        src={light ? config["Light logo"] : config.Logo}
        alt={config["Site name"]}
        width={810}
        height={138}
        loading="eager"
        unoptimized
      />
    </Link>
  );
}
export default function Navbar({ config }: { config: Values }) {
  const links = Object.entries(pages).map(([path, title]) => (
    <Link key={path} href={"/" + path}>
      {config[title + " label"]}
    </Link>
  ));
  return (
    <header>
      <div className="wrap bar">
        <a className="skip" href="#content">
          Skip to content
        </a>
        <Logo config={config} />
        <nav>{links}</nav>
        <details>
          <summary>Menu</summary>
          <nav>{links}</nav>
        </details>
      </div>
    </header>
  );
}

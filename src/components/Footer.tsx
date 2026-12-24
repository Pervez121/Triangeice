import type { Values } from "@/src/lib/customize";
import Link from "next/link";
import { Logo } from "./Navbar";
export default function Footer({ config }: { config: Values }) {
  return (
    <footer>
      <div className="wrap bar">
        <Logo light config={config} />
        <span>{config.Tagline}</span>
        <Link href="/data-insights">{config["Data & Insights label"]}</Link>
        <Link href="/contact">{config["Contact label"]} ↗</Link>
        {config.LinkedIn && (
          <a
            href={config.LinkedIn}
            target="_blank"
            rel="noopener noreferrer"
            className="linkedin"
          >
            <svg
              width="18"
              height="18"
              viewBox="0 0 24 24"
              fill="currentColor"
              aria-hidden="true"
            >
              <path d="M4 2a2.4 2.4 0 1 0 0 4.8A2.4 2.4 0 0 0 4 2M2 9h4v13H2zm7 0h4v1.8a4.8 4.8 0 0 1 4.1-2.2c4 0 5 2.6 5 6V22h-4.2v-6.5c0-1.7-.3-3.3-2.3-3.3s-2.5 1.5-2.5 3.3V22H9Z" />
            </svg>
            LinkedIn
          </a>
        )}
      </div>
    </footer>
  );
}

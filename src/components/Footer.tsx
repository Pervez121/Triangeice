import Link from "next/link";
import { Logo } from "./Navbar";
export default function Footer() {
  return (
    <footer>
      <div className="wrap bar">
        <Logo light />
        <span>Technology for a Changing Planet.</span>
        <Link href="/data-insights">Data & Insights</Link>
        <Link href="/contact">Contact ↗</Link>
      </div>
    </footer>
  );
}

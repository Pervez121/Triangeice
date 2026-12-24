import Link from "next/link";
interface ButtonProps {
  children: React.ReactNode;
  href: string;
  variant?: "primary" | "secondary";
  className?: string;
}
export default function Button({
  children,
  href,
  variant = "primary",
  className = "",
}: ButtonProps) {
  return (
    <Link href={href} className={"btn " + variant + " " + className}>
      {children}
    </Link>
  );
}

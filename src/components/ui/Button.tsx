import Link from "next/link";
import type { ReactNode } from "react";
import { ArrowRight } from "./Icons";

type Variant = "primary" | "ghost";

const styles: Record<Variant, string> = {
  primary: "bg-amber text-bg-deep hover:bg-amber-soft",
  ghost: "border border-ink/35 text-ink hover:border-ink hover:bg-ink hover:text-bg-deep",
};

export const buttonClass = (variant: Variant = "primary", className = "") =>
  `group inline-flex min-h-12 items-center justify-center gap-3 rounded-full px-7 text-xs font-medium uppercase tracking-[0.2em] transition-colors duration-300 cursor-pointer ${styles[variant]} ${className}`;

type Props = {
  href: string;
  children: ReactNode;
  variant?: Variant;
  className?: string;
  arrow?: boolean;
  onClick?: () => void;
};

export default function Button({ href, children, variant = "primary", className, arrow = true, onClick }: Props) {
  const external = /^(https?:|mailto:)/.test(href);
  const content = (
    <>
      <span>{children}</span>
      {arrow && (
        <ArrowRight
          width={16}
          height={16}
          className="transition-transform duration-300 ease-out group-hover:translate-x-1"
        />
      )}
    </>
  );

  if (external) {
    const newTab = href.startsWith("http");
    return (
      <a
        href={href}
        className={buttonClass(variant, className)}
        onClick={onClick}
        {...(newTab ? { target: "_blank", rel: "noopener noreferrer" } : {})}
      >
        {content}
      </a>
    );
  }

  return (
    <Link href={href} className={buttonClass(variant, className)} onClick={onClick}>
      {content}
    </Link>
  );
}

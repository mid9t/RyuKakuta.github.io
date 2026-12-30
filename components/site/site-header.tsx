import Link from "next/link";
import { profile } from "@/content/portfolio";
import { Container } from "@/components/site/container";

export type Current = "about" | "research" | "writing" | "background";

const NAV: { id: Current; label: string; href: string }[] = [
  { id: "about", label: "About", href: "/" },
  { id: "research", label: "Research", href: "/research/" },
  { id: "writing", label: "Writing", href: "/articles/" },
  { id: "background", label: "Background", href: "/background/" },
];

export function SiteHeader({ current }: { current?: Current }) {
  return (
    <header className="border-b border-rule">
      <a
        href="#main"
        className="sr-only focus:not-sr-only focus:absolute focus:top-3 focus:left-3 focus:z-50 focus:bg-paper focus:px-3 focus:py-2 focus:text-ink"
      >
        Skip to content
      </a>
      <Container className="flex flex-wrap items-baseline justify-between gap-x-6 gap-y-1 py-3">
        <Link href="/" className="font-serif text-[20px] leading-tight text-ink">
          {profile.name}
        </Link>
        <nav aria-label="Primary" className="flex flex-wrap gap-x-4 sm:gap-x-6">
          {NAV.map((item) => (
            <Link
              key={item.id}
              href={item.href}
              className="nav-link text-[14px] leading-6 text-text-2 aria-[current=page]:font-medium aria-[current=page]:text-ink"
              aria-current={item.id === current ? "page" : undefined}
            >
              {item.label}
            </Link>
          ))}
        </nav>
      </Container>
    </header>
  );
}

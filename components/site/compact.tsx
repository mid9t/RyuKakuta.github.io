import Link from "next/link";
import { cn } from "@/lib/cn";
import { Container } from "@/components/site/container";
import { SiteFooter } from "@/components/site/site-footer";
import { SiteHeader, type Current } from "@/components/site/site-header";

/** Shared building blocks for the four one-screen pages. */

export const accentLink = "text-[13px] leading-5 font-medium text-accent";
export const entryName = "font-medium text-ink";

export function CompactPage({
  current,
  title,
  children,
}: {
  current: Current;
  title?: string;
  children: React.ReactNode;
}) {
  return (
    <>
      <SiteHeader current={current} />
      <main id="main" className="text-[15px] leading-[1.45]">
        <Container className="space-y-5 py-6">
          {title ? (
            <h1 className="mb-5 font-serif text-[28px] leading-tight font-medium tracking-[-0.015em] text-ink">
              {title}
            </h1>
          ) : null}
          {children}
        </Container>
      </main>
      <SiteFooter />
    </>
  );
}

export function Group({
  id,
  title,
  more,
  children,
}: {
  id: string;
  title: string;
  more?: { label: string; href: string };
  children: React.ReactNode;
}) {
  return (
    <section aria-labelledby={id}>
      <div className="flex items-baseline justify-between gap-4 border-b border-ink pb-1.5">
        <h2 id={id} className="text-[13px] leading-5 font-medium text-text-3">
          {title}
        </h2>
        {more ? (
          <Link href={more.href} className={accentLink}>
            {more.label}
          </Link>
        ) : null}
      </div>
      <ul>{children}</ul>
    </section>
  );
}

export function Row({
  meta,
  roomy = false,
  children,
}: {
  meta: React.ReactNode;
  roomy?: boolean;
  children: React.ReactNode;
}) {
  return (
    <li
      className={cn(
        "grid gap-x-4 gap-y-0.5 border-b border-rule sm:grid-cols-[9.5rem_minmax(0,1fr)] sm:items-baseline",
        roomy ? "py-4" : "py-[5px]",
      )}
    >
      <div className="text-[13px] leading-5 text-text-3">{meta}</div>
      <div className="min-w-0">{children}</div>
    </li>
  );
}

/** Secondary text that follows an entry name on the same line. */
export function Aside({ children }: { children: React.ReactNode }) {
  return <span className="text-text-2"> · {children}</span>;
}

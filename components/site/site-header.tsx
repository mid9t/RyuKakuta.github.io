"use client";

import { useState } from "react";
import Link from "next/link";
import { profile } from "@/content/portfolio";
import { cn } from "@/lib/cn";
import { withBase } from "@/lib/site";
import { Container } from "@/components/site/container";

type Current = "home" | "writing";

const NAV = [
  { id: "about", label: "About" },
  { id: "research", label: "Research" },
  { id: "writing", label: "Writing" },
  { id: "background", label: "Background" },
  { id: "contact", label: "Contact" },
] as const;

function navHref(id: string, current?: Current): string {
  if (id === "writing" && current === "writing") return withBase("/articles/");
  if (current === "home") return `#${id}`;
  return withBase(`/#${id}`);
}

export function SiteHeader({ current }: { current?: Current }) {
  const [open, setOpen] = useState(false);

  return (
    <header className="border-b border-rule">
      <a
        href="#main"
        className="sr-only focus:not-sr-only focus:absolute focus:top-3 focus:left-3 focus:z-50 focus:bg-paper focus:px-3 focus:py-2 focus:text-ink"
      >
        Skip to content
      </a>
      <Container className="flex flex-wrap items-center justify-between gap-y-1 py-4 sm:py-5">
        <Link href="/" className="font-serif text-[22px] leading-none text-ink">
          {profile.name}
        </Link>
        <button
          type="button"
          className="border border-rule px-3 py-2 text-nav text-ink sm:hidden"
          aria-expanded={open}
          aria-controls="site-menu"
          onClick={() => setOpen((value) => !value)}
        >
          {open ? "Close" : "Menu"}
        </button>
        <nav
          id="site-menu"
          aria-label="Primary"
          className={cn(
            "w-full flex-col gap-1 sm:flex sm:w-auto sm:flex-row sm:items-center sm:gap-x-7",
            open ? "flex pt-3" : "hidden",
          )}
        >
          {NAV.map((item) => {
            const active = item.id === "writing" && current === "writing";
            return (
              <a
                key={item.id}
                href={navHref(item.id, current)}
                className="nav-link py-2 text-nav text-ink"
                aria-current={active ? "page" : undefined}
                onClick={() => setOpen(false)}
              >
                {item.label}
              </a>
            );
          })}
        </nav>
      </Container>
    </header>
  );
}

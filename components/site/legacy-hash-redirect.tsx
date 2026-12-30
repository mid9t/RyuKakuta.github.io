"use client";

import { useEffect } from "react";
import { withBase } from "@/lib/site";

/** Sections of the former single-page site that now have their own pages. */
const MOVED: Record<string, string> = {
  research: "/research/",
  writing: "/articles/",
  articles: "/articles/",
  background: "/background/",
  experience: "/background/",
};

export function LegacyHashRedirect() {
  useEffect(() => {
    function redirect() {
      const target = MOVED[window.location.hash.slice(1)];
      if (typeof target === "string") window.location.replace(withBase(target));
    }
    redirect();
    window.addEventListener("hashchange", redirect);
    return () => window.removeEventListener("hashchange", redirect);
  }, []);

  return null;
}

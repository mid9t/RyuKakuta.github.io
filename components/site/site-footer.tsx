import Link from "next/link";
import { profile, socials } from "@/content/portfolio";
import { Container } from "@/components/site/container";
import { SiteLink } from "@/components/site/site-link";

export function SiteFooter({ homeLink = false }: { homeLink?: boolean }) {
  const year = new Date().getFullYear();

  return (
    <footer className="border-t border-rule">
      <Container className="flex flex-wrap items-center justify-between gap-x-8 gap-y-3 py-8 text-meta text-text-3">
        <p>
          © {year} {profile.name}
        </p>
        <p className="flex flex-wrap gap-x-5 gap-y-2">
          {homeLink ? (
            <Link href="/" className="text-text-3">
              Home
            </Link>
          ) : null}
          {socials.map((item) => (
            <SiteLink key={item.label} href={item.href} className="text-text-3">
              {item.label}
            </SiteLink>
          ))}
          <SiteLink href={profile.resumeUrl} className="text-text-3">
            Résumé
          </SiteLink>
        </p>
      </Container>
    </footer>
  );
}

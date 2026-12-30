import { profile, socials } from "@/content/portfolio";
import { Container } from "@/components/site/container";
import { SiteLink } from "@/components/site/site-link";

export function SiteFooter() {
  const links = [...socials, { label: "Résumé", href: profile.resumeUrl }];

  return (
    <footer id="contact" className="mt-auto border-t border-rule">
      <Container className="flex flex-wrap items-baseline justify-between gap-x-6 gap-y-1 py-3 text-[13px] leading-5 text-text-3">
        <p>{profile.availability}</p>
        <p className="flex flex-wrap gap-x-4">
          {links.map((item) => (
            <SiteLink key={item.label} href={item.href} className="font-medium text-accent">
              {item.label}
            </SiteLink>
          ))}
        </p>
      </Container>
    </footer>
  );
}

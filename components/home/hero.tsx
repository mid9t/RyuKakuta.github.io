import { keywords, profile, socials } from "@/content/portfolio";
import { Container } from "@/components/site/container";
import { SiteLink } from "@/components/site/site-link";

export function Hero() {
  const profiles = socials.filter((item) => item.label !== "Email");

  return (
    <section id="top" aria-labelledby="home-heading" className="pt-16 pb-20 sm:pt-24 sm:pb-28">
      <Container>
        <p className="text-label font-medium text-text-3 uppercase">{profile.eyebrow}</p>
        <h1
          id="home-heading"
          className="mt-5 max-w-[12em] font-serif text-display font-medium text-balance text-ink"
        >
          {profile.headline}
        </h1>
        <p className="mt-6 max-w-[36rem] text-lead text-text-2">{profile.bio}</p>
        <ul aria-label="Research areas" className="mt-8 flex max-w-[40rem] flex-wrap gap-x-5 gap-y-2">
          {keywords.map((keyword) => (
            <li key={keyword} className="text-meta text-text-3">
              {keyword}
            </li>
          ))}
        </ul>
        <div className="mt-8 flex flex-wrap items-center gap-x-6 gap-y-3 text-nav">
          <a href="#research" className="font-medium text-ink">
            Research
          </a>
          <a href="#writing" className="font-medium text-ink">
            Writing
          </a>
          <SiteLink href={`mailto:${profile.email}`} className="text-text-2">
            Email
          </SiteLink>
          {profiles.map((item) => (
            <SiteLink key={item.label} href={item.href} className="text-text-2">
              {item.label}
            </SiteLink>
          ))}
          <SiteLink href={profile.resumeUrl} className="text-text-2">
            Résumé
          </SiteLink>
        </div>
      </Container>
    </section>
  );
}

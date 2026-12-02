import { profile, socials } from "@/content/portfolio";
import { Container } from "@/components/site/container";
import { SiteLink } from "@/components/site/site-link";

export function Contact() {
  const profiles = socials.filter((item) => item.label !== "Email");

  return (
    <section id="contact" aria-labelledby="contact-title" className="border-t border-rule py-20 sm:py-28">
      <Container>
        <h2 id="contact-title" className="font-serif text-section font-medium text-ink">
          Contact
        </h2>
        <p className="mt-4 max-w-[36rem] text-body text-text-2">{profile.availability}.</p>
        <p className="mt-6">
          <a href={`mailto:${profile.email}`} className="font-serif text-item text-ink break-all">
            {profile.email}
          </a>
        </p>
        <p className="mt-6 flex flex-wrap gap-x-5 gap-y-2 text-nav">
          {profiles.map((item) => (
            <SiteLink key={item.label} href={item.href} className="text-accent">
              {item.label}
            </SiteLink>
          ))}
          <SiteLink href={profile.resumeUrl} className="text-accent">
            Résumé
          </SiteLink>
        </p>
      </Container>
    </section>
  );
}

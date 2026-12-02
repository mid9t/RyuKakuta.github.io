import { SiteHeader } from "@/components/site/site-header";
import { SiteFooter } from "@/components/site/site-footer";
import { Hero } from "@/components/home/hero";
import { Philosophy } from "@/components/home/philosophy";
import { ResearchOverview } from "@/components/home/research-overview";
import { ResearchInterests } from "@/components/home/research-interests";
import { Writing } from "@/components/home/writing";
import { Background } from "@/components/home/background";
import { FutureDirection } from "@/components/home/future-direction";
import { Contact } from "@/components/home/contact";

export default function HomePage() {
  return (
    <>
      <SiteHeader current="home" />
      <main id="main">
        <Hero />
        <Philosophy />
        <ResearchOverview />
        <ResearchInterests />
        <Writing />
        <Background />
        <FutureDirection />
        <Contact />
      </main>
      <SiteFooter />
    </>
  );
}

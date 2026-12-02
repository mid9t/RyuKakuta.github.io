import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { getResearchProject, researchProjects } from "@/content/research";
import { SiteHeader } from "@/components/site/site-header";
import { SiteFooter } from "@/components/site/site-footer";
import { ResearchDocument } from "@/components/research/research-document";

export function generateStaticParams() {
  return researchProjects.map((project) => ({ slug: project.slug }));
}

export const dynamicParams = false;

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const project = getResearchProject(slug);
  if (!project) return {};
  return {
    title: project.name,
    description: project.lead,
  };
}

export default async function ResearchProjectPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const project = getResearchProject(slug);
  if (!project) notFound();

  return (
    <>
      <SiteHeader />
      <main id="main">
        <ResearchDocument project={project} />
      </main>
      <SiteFooter homeLink />
    </>
  );
}

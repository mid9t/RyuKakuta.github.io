import type { ResearchBlock, ResearchProject } from "@/content/research";
import { withBase } from "@/lib/site";
import { Container } from "@/components/site/container";
import { SiteLink } from "@/components/site/site-link";

function Block({ block }: { block: ResearchBlock }) {
  switch (block.type) {
    case "p":
      return <p className="max-w-[40rem] text-body text-text-2">{block.text}</p>;
    case "ul":
      return (
        <ul className="max-w-[40rem] list-disc space-y-2 pl-5 text-body text-text-2">
          {block.items.map((item) => (
            <li key={item}>{item}</li>
          ))}
        </ul>
      );
    case "note":
      return (
        <p className="max-w-[40rem] border-l-2 border-forest py-1 pl-4 text-small text-text-2">
          {block.text}
        </p>
      );
    case "pre":
      return (
        <figure className="max-w-[40rem]">
          <figcaption className="text-meta text-text-3">{block.caption}</figcaption>
          <pre className="mt-3 overflow-x-auto border border-rule p-4 font-mono text-small leading-relaxed text-ink">
            {block.text}
          </pre>
        </figure>
      );
    case "figure":
      return (
        <figure className="max-w-[52rem]">
          {/* Plain img: GitHub Pages has no image optimizer, and the src must include the base path. */}
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src={withBase(block.figure.src)}
            alt={block.figure.alt}
            width={block.figure.width}
            height={block.figure.height}
            loading="lazy"
            className="h-auto w-full border border-rule bg-white"
          />
          <figcaption className="mt-3 max-w-[46rem] text-meta text-text-3">
            {block.figure.caption}
          </figcaption>
        </figure>
      );
    case "table":
      return (
        <figure className="max-w-full">
          <figcaption className="max-w-[46rem] text-meta text-text-3">{block.table.caption}</figcaption>
          <div className="mt-3 overflow-x-auto border border-rule">
            <table className="w-full min-w-[44rem] border-collapse text-left text-small">
              <thead>
                <tr className="border-b border-ink">
                  {block.table.columns.map((column) => (
                    <th key={column} scope="col" className="px-3 py-2 font-medium text-ink">
                      {column}
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {block.table.rows.map((row) => (
                  <tr key={row.join("|")} className="border-b border-rule">
                    {row.map((cell, index) => (
                      <td key={`${cell}-${index}`} className="px-3 py-2 align-top text-text-2">
                        {cell}
                      </td>
                    ))}
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <p className="mt-3 max-w-[46rem] text-meta text-text-3">{block.table.note}</p>
        </figure>
      );
    case "links":
      return (
        <ul className="flex max-w-[40rem] flex-col gap-2 text-nav">
          {block.links.map((link) => (
            <li key={link.href}>
              <SiteLink href={link.href} className="text-accent">
                {link.label}
              </SiteLink>
            </li>
          ))}
        </ul>
      );
    default:
      return null;
  }
}

export function ResearchDocument({ project }: { project: ResearchProject }) {
  return (
    <Container className="pt-12 pb-20 sm:pt-16">
      <p className="text-nav">
        <a href={withBase("/#research")} className="text-text-3">
          Research
        </a>
      </p>
      <p className="mt-6 text-meta text-text-3">
        {project.status} · {project.area}
      </p>
      <h1 className="mt-3 font-serif text-feature font-medium text-ink">{project.name}</h1>
      <p className="mt-4 max-w-[22em] font-serif text-item font-medium text-ink">{project.title}</p>
      <p className="mt-5 max-w-[40rem] text-lead text-text-2">{project.lead}</p>
      <p className="mt-6 text-meta text-text-3">{project.technologies.join(" · ")}</p>
      <p className="mt-4 flex flex-wrap gap-x-5 gap-y-2 text-nav">
        {project.links.map((link) => (
          <SiteLink key={link.href} href={link.href} className="font-medium text-accent">
            {link.label}
          </SiteLink>
        ))}
      </p>

      {project.sections.map((section) => (
        <section key={section.id} aria-labelledby={`${project.slug}-${section.id}`} className="mt-14">
          <h2
            id={`${project.slug}-${section.id}`}
            className="font-serif text-[26px] leading-snug font-medium text-ink"
          >
            {section.heading}
          </h2>
          <div className="mt-5 space-y-4">
            {section.blocks.map((block, index) => (
              <Block key={`${section.id}-${index}`} block={block} />
            ))}
          </div>
        </section>
      ))}
    </Container>
  );
}

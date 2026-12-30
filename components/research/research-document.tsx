import Link from "next/link";
import type { ResearchProject, ResearchTable } from "@/content/research";
import { cn } from "@/lib/cn";
import { withBase } from "@/lib/site";
import { CompactPage, accentLink } from "@/components/site/compact";
import { SiteLink } from "@/components/site/site-link";

function ResultsTable({ table }: { table: ResearchTable }) {
  const cell = (index: number) =>
    cn("py-1 sm:whitespace-nowrap", index === 0 ? "text-left" : "pl-2 text-right sm:pl-4");

  return (
    <>
      <div className="relative overflow-x-auto">
        <table className="w-full border-collapse text-[13px] leading-5">
          <caption className="sr-only">{table.caption}</caption>
          <thead>
            <tr className="border-b border-rule text-text-3">
              {table.columns.map((column, index) => (
                <th key={column} scope="col" className={cn(cell(index), "pt-0 font-medium")}>
                  {column}
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
            {table.rows.map((row) => (
              <tr key={row[0]} className="border-b border-rule text-ink">
                {row.map((value, index) => (
                  <td key={table.columns[index]} className={cell(index)}>
                    {value}
                  </td>
                ))}
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      <p className="mt-2 text-[13px] leading-5 text-text-3">{table.note}</p>
    </>
  );
}

export function ResearchDocument({ project }: { project: ResearchProject }) {
  return (
    <CompactPage current="research">
      <header>
        <p className="text-[13px] leading-5 text-text-3">
          <Link href="/research/">Research</Link> / {project.status} · {project.area}
        </p>
        <div className="mt-1 flex flex-wrap items-baseline gap-x-3">
          <h1 className="font-serif text-[28px] leading-tight font-medium tracking-[-0.015em] text-ink">
            {project.name}
          </h1>
          <p className="font-serif text-[18px] leading-snug text-ink">{project.title}</p>
        </div>
        <p className="mt-1.5 text-text-2">{project.lead}</p>
        <ul className="mt-2 flex flex-wrap gap-x-3.5 gap-y-1">
          {project.resources.map((link) => (
            <li key={link.href} className="flex">
              <SiteLink href={link.href} className={accentLink}>
                {link.label}
              </SiteLink>
            </li>
          ))}
        </ul>
      </header>

      {project.figure ? (
        <a
          href={withBase(project.figure.src)}
          target="_blank"
          rel="noopener noreferrer"
          className="block"
          aria-label={`${project.figure.alt} (opens full size in new tab)`}
        >
          {/* Plain img: GitHub Pages has no image optimizer, and the src must include the base path. */}
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src={withBase(project.figure.src)}
            alt={project.figure.alt}
            width={project.figure.width}
            height={project.figure.height}
            className="mx-auto h-auto max-h-[420px] w-auto max-w-full border border-rule"
          />
        </a>
      ) : null}

      <dl className="border-t border-ink">
        {project.sections.map((section) => (
          <div
            key={section.label}
            className="grid gap-x-4 gap-y-1 border-b border-rule py-2.5 sm:grid-cols-[9.5rem_minmax(0,1fr)] sm:items-baseline"
          >
            <dt className="text-[13px] leading-5 font-medium text-text-3">{section.label}</dt>
            <dd className="min-w-0 text-[14px] leading-normal text-text-2">
              {section.text ? <p>{section.text}</p> : null}
              {section.table ? <ResultsTable table={section.table} /> : null}
            </dd>
          </div>
        ))}
      </dl>
    </CompactPage>
  );
}

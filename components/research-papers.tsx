import { ArrowUpRight } from "lucide-react";

import { Row, Section } from "@/components/section";
import { TagList } from "@/components/tag";
import type { ResearchWork } from "@/lib/orcid";

export function ResearchPapers({ index, works }: { index: string; works: ResearchWork[] }) {
  return (
    <Section
      index={index}
      label="Research"
      title="The Observatory"
      description="Public research works and datasets."
    >
      <div>
        {works.map((paper) => (
          <Row key={paper.id} meta={paper.year}>
            {paper.url ? (
              <a
                href={paper.url}
                target="_blank"
                rel="noopener noreferrer"
                className="group inline-flex items-baseline gap-2"
              >
                <h3 className="max-w-2xl text-xl font-medium leading-snug tracking-tight text-white transition-colors group-hover:text-zinc-300">
                  {paper.title}
                </h3>
                <ArrowUpRight className="h-4 w-4 flex-none translate-y-0.5 text-zinc-700 transition-colors group-hover:text-zinc-400" />
              </a>
            ) : (
              <h3 className="max-w-2xl text-xl font-medium leading-snug tracking-tight text-white">
                {paper.title}
              </h3>
            )}

            {paper.venue && <p className="mt-4 max-w-2xl text-sm leading-7 text-zinc-400">
              {paper.venue}
            </p>}

            <TagList tags={[paper.type]} />
          </Row>
        ))}
      </div>
    </Section>
  );
}

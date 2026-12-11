"use client";

import Link from "next/link";
import { CaseCover } from "@/components/portfolio/case-cover";
import type { PortfolioCase } from "@/content/portfolio/cases";
import { trackPublicEvent } from "@/lib/analytics/events";
import { publicStatusLabel } from "@/lib/public-status";

export function SelectedWork({ cases }: { cases: PortfolioCase[] }) {
  return (
    <div className="selected-work">
      {cases.map((portfolioCase, index) => (
        <Link
          href={`/portafolio/${portfolioCase.slug}`}
          className="work-row"
          key={portfolioCase.slug}
          onClick={() =>
            trackPublicEvent("case_opened", {
              case: portfolioCase.slug,
              funnel: "recruiter",
            })
          }
        >
          <small>0{index + 1}</small>
          <div>
            <span className="status">{publicStatusLabel(portfolioCase.status)}</span>
            <h3 className="h-h3">{portfolioCase.title}</h3>
            <strong>{portfolioCase.strapline}</strong>
          </div>
          <div>
            {portfolioCase.cover ? <CaseCover cover={portfolioCase.cover}/> : null}
            <p>{portfolioCase.summary}</p>
            <span className="text-link">
              Ver caso <span aria-hidden="true">→</span>
            </span>
          </div>
        </Link>
      ))}
    </div>
  );
}

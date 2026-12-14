"use client";
import Image from "next/image";

import type { EvidenceItem } from "@/content/portfolio/evidence";
import { trackPublicEvent } from "@/lib/analytics/events";
import { publicStatusLabel } from "@/lib/public-status";

export function EvidenceCard({ item }: { item: EvidenceItem }) {
  return (
    <details
      className="evidence-card"
      onToggle={(event) => {
        if (event.currentTarget.open) {
          trackPublicEvent("portfolio_evidence_opened", {
            evidence: item.id,
            funnel: "recruiter",
          });
        }
      }}
    >
      <summary>
        {item.media.map(src=><figure className="evidence-media" key={src}><Image src={src} alt={item.mediaAlt??item.title} width={1600} height={900} sizes="(max-width: 720px) 92vw, (max-width: 980px) 65vw, 42vw"/>{item.mediaCaption?<figcaption>{item.mediaCaption}</figcaption>:null}</figure>)}
        <span className="status">{publicStatusLabel(item.status)}</span>
        <h3>{item.title}</h3>
        <p>{item.summary}</p>
        <span className="evidence-open-label"><span className="evidence-open-text">Ver contribución</span><span className="evidence-close-text">Ocultar contribución</span></span>
      </summary>
      <div className="evidence-details">
        <div>
          <small>Participación · {item.date}</small>
          <strong>{item.role}</strong>
        </div>
        <div>
          <small>Capacidad demostrada</small>
          <strong>{item.demonstrates}</strong>
        </div>
        {item.metric && item.metricSource ? (
          <div>
            <small>Resultado verificado</small>
            <strong>{item.metric}</strong>
            <small>{item.metricSource}</small>
          </div>
        ) : null}
      </div>
    </details>
  );
}

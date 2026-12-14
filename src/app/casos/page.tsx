import {pageMetadata} from "@/lib/seo/page-metadata";
import type { Metadata } from "next";
import Link from "next/link";
import { CaseCover } from "@/components/portfolio/case-cover";
import { publicPortfolioCases } from "@/lib/asset-availability";
import { publicStatusLabel } from "@/lib/public-status";

export const metadata: Metadata = pageMetadata("Casos y evidencia","Capacidades y trabajo explicados por problema, contribución y evidencia.","/casos");

export default function Page() {
  return (
    <>
      <section className="page-hero">
        <div className="container">
          <p className="h-eyebrow">CASOS</p>
          <h1 className="h-h2">Proyectos que reflejan lo que hacemos.</h1>
          <p className="h-lead">Conoce proyectos creados desde la estrategia, el diseño y la tecnología.</p>
        </div>
      </section>
      <section className="section cases-section">
        <div className="container">
          <div className="section-head">
            <div><p className="h-eyebrow">PROYECTOS DESTACADOS</p><h2 className="h-h3">Cada proyecto tiene una historia.</h2></div>
            <p className="h-copy">Explora sus objetivos, soluciones y áreas de trabajo.</p>
          </div>
          <div className="case-showcase">
            {publicPortfolioCases().map((item, index) => (
              <Link href={"/portafolio/" + item.slug} className="case-showcase-card" key={item.slug}>
                <div className="case-showcase-top">
                  <span className="case-showcase-index">0{index + 1} / CASO</span>
                  <span className="status">{publicStatusLabel(item.status)}</span>
                </div>
                {item.cover ? <CaseCover cover={item.cover}/> : null}
                <h3>{item.title}</h3>
                <p className="case-showcase-strapline">{item.strapline}</p>
                <p className="case-showcase-summary">{item.summary}</p>
                <div className="case-showcase-proof">
                  <span className="h-eyebrow">ÁREAS DE DESARROLLO</span>
                  <div className="case-showcase-topics">{item.contribution.slice(0, 3).map((part) => <span key={part}>{part}</span>)}</div>
                </div>
                <span className="case-showcase-action">Explorar caso <span aria-hidden="true">↗</span></span>
              </Link>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}

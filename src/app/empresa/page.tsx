import type { Metadata } from "next";
import Link from "next/link";
import { FounderBridge } from "@/components/portfolio/founder-bridge";

export const metadata: Metadata = {
  title: "Empresa",
  description: "Hocker AGI Technologies: marca y ecosistema de estrategia, producto, IA, automatización, marketing y software.",
  alternates: { canonical: "/empresa" }
};

export default function Page() {
  return (
    <>
      <section className="page-hero company-intro">
        <div className="container company-intro-grid">
          <div>
            <p className="h-eyebrow">SOBRE HOCKER AGI TECHNOLOGIES</p>
            <h1 className="h-h2">Negocio, creatividad y tecnología bajo una misma lógica.</h1>
          </div>
          <div className="company-intro-aside">
            <p className="h-lead">Unimos estrategia comercial, marketing, ingeniería y automatización para diseñar soluciones digitales orientadas a problemas concretos.</p>
            <p>Además de servicios para empresas, desarrollamos productos propios que se presentan según su etapa real de evolución.</p>
            <Link href="/soluciones" className="text-link">Conoce nuestros servicios <span aria-hidden="true">→</span></Link>
          </div>
        </div>
      </section>
      <section className="section section-graphite">
        <div className="container"><FounderBridge /></div>
      </section>
      <section className="section section-light company-method-section">
        <div className="container">
          <div className="section-head">
            <div>
              <p className="h-eyebrow">TRABAJO Y CRITERIO</p>
              <h2 className="h-h3">De la intención al trabajo comprobable.</h2>
            </div>
            <p className="h-copy">Un proceso definido, sin prometer resultados que todavía no se hayan medido.</p>
          </div>
          <div className="route-grid company-method-grid">
            <article className="route-card">
              <span className="company-method-number">01 / MÉTODO</span>
              <h3>Cómo trabajamos</h3>
              <p>Objetivo → diseño → construcción → evidencia → evolución.</p>
              <p>Definimos un problema y sus criterios de éxito antes de recomendar herramientas.</p>
            </article>
            <article className="route-card">
              <span className="company-method-number">02 / COMPROMISO</span>
              <h3>Qué no hacemos</h3>
              <p>No presentamos proyectos en desarrollo como productos disponibles, ni cifras sin una fuente comprobable.</p>
              <p>Cada alcance requiere claridad sobre responsables, entrega y validación.</p>
            </article>
          </div>
          <div className="company-method-cta">
            <p>¿Tienes un objetivo de negocio o una idea por construir?</p>
            <Link href="/contacto" className="button button-primary">Cuéntanos el proyecto</Link>
          </div>
        </div>
      </section>
    </>
  );
}

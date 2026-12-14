import {pageMetadata} from "@/lib/seo/page-metadata";
import type { Metadata } from "next";
import Link from "next/link";
import { FounderBridge } from "@/components/portfolio/founder-bridge";

export const metadata: Metadata = pageMetadata("Empresa","Hocker AGI Technologies: marca y ecosistema de estrategia, producto, IA, automatización, marketing y software.","/empresa");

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
            <p className="h-lead">Somos una empresa de tecnología y creatividad que une marketing, desarrollo de software e inteligencia artificial para impulsar nuevas oportunidades.</p>
            <p>Trabajamos con empresas que buscan crecer y construimos tecnología propia para nuevos mercados.</p>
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
              <h2 className="h-h3">De la idea a la solución.</h2>
            </div>
            <p className="h-copy">Cada proyecto comienza con tus objetivos y se desarrolla con una estrategia clara.</p>
          </div>
          <div className="route-grid company-method-grid">
            <article className="route-card">
              <span className="company-method-number">01 / MÉTODO</span>
              <h3>Nuestra forma de trabajar</h3>
              <p>Escuchamos, proponemos, diseñamos, construimos y mejoramos contigo.</p>
              <p>Elegimos las herramientas adecuadas para cada necesidad, sin soluciones innecesarias.</p>
            </article>
            <article className="route-card">
              <span className="company-method-number">02 / COMPROMISO</span>
              <h3>Lo que nos distingue</h3>
              <p>Conectamos creatividad, estrategia y desarrollo en un mismo proceso.</p>
              <p>Desde el primer contacto tendrás claridad sobre el alcance y los próximos pasos.</p>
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

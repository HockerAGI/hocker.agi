import { BrandStage } from "@/components/brand/brand-stage";
import { ButtonLink } from "@/components/ui/button";

export function HomeHero() {
  return (
    <section className="hero">
      <div className="container hero-grid">
        <div className="hero-copy h-reveal">
          <p className="h-eyebrow">HOCKER AGI TECHNOLOGIES</p>
          <h1 className="h-display">
            Ideas que funcionan. <span>Sistemas que evolucionan.</span>
          </h1>
          <p className="h-lead">
            Diseñamos campañas de marketing, desarrollamos software y conectamos procesos con IA y automatización para convertir los objetivos de tu empresa en soluciones concretas.
          </p>
          <p className="hero-context">Marketing <span aria-hidden="true">·</span> Software <span aria-hidden="true">·</span> IA y automatización</p>
          <div className="actions">
            <ButtonLink href="/contacto" eventName="contact_started" eventParams={{ funnel: "corporate", origin: "hero" }}>
              Solicitar diagnóstico
            </ButtonLink>
            <ButtonLink href="#objetivos" variant="secondary" eventName="hero_solution_click" eventParams={{ funnel: "corporate" }}>
              Explorar soluciones
            </ButtonLink>
          </div>
        </div>
        <BrandStage />
      </div>
    </section>
  );
}

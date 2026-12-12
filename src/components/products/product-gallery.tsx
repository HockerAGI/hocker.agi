"use client";

import Image from "next/image";
import Link from "next/link";
import { APPS, type AppItem } from "@/lib/site-data";
import { publicReadiness } from "@/lib/product-readiness";
import { productStatusLabel } from "@/lib/public-status";
import { trackPublicEvent } from "@/lib/analytics/events";

function onOpen(slug: string) {
  trackPublicEvent("product_opened", { product: slug, funnel: "corporate" });
}

function CompactProduct({ app, hasIcon }: { app: AppItem; hasIcon: boolean }) {
  const readiness = publicReadiness(app.slug, app.availability);
  return (
    <Link href={"/apps/" + app.slug} className="product-compact" onClick={() => onOpen(app.slug)}>
      <div className="product-compact-top">
        {hasIcon ? <Image src={app.icon} alt={"Logotipo de " + app.title} width={128} height={128} sizes="72px" /> : null}
        <span className="status">{productStatusLabel(readiness.state)}</span>
      </div>
      <div className="product-compact-body">
        
        <h3>{app.title}</h3>
        <p>{app.short}</p>
      </div>
      <span className="product-compact-arrow" aria-hidden="true">↗</span>
    </Link>
  );
}

export function ProductGallery({ limit, availableIcons, featuredShowcase }: { limit?: number; availableIcons: string[]; featuredShowcase?: string }) {
  const apps = limit ? APPS.slice(0, limit) : APPS;
  const [featured, ...others] = apps;
  if (!featured) return null;
  const readiness = publicReadiness(featured.slug, featured.availability);

  return (
    <div className="product-showcase">
      <Link href={"/apps/" + featured.slug} className={(featuredShowcase || availableIcons.includes(featured.icon)) ? "product-feature" : "product-feature product-feature-text-only"} onClick={() => onOpen(featured.slug)}>
        <div className="product-feature-content">
          <p className="h-eyebrow">PLATAFORMA HOCKER</p>
          <div className="product-readiness">
            <span className="status">{productStatusLabel(readiness.state)}</span>
            
          </div>
          <h3>{featured.title}</h3>
          <p className="product-feature-tagline">{featured.tagline}</p>
          <p className="product-feature-description">{featured.summary}</p>
          <span className="product-feature-action">Descubrir Hocker ONE <span aria-hidden="true">↗</span></span>
        </div>
        {featuredShowcase ? <div className="product-feature-showcase"><Image src={featuredShowcase} alt="Presentación editorial de Hocker ONE y su panel operativo" width={1600} height={900} sizes="(max-width: 980px) 92vw, (max-width: 1400px) 42vw, 600px"/><span className="product-showcase-caption">Presentación del producto · no es un estado en tiempo real</span></div> : availableIcons.includes(featured.icon) ? <div className="product-feature-media">
          <div className="product-feature-rings" aria-hidden="true" />
          <Image src={featured.icon} alt={"Logotipo oficial de " + featured.title} width={512} height={512} sizes="(max-width: 720px) 180px, 280px" />
          <span className="product-feature-footnote">Conoce Hocker ONE</span>
        </div> : null}
      </Link>
      {others.length ? <div className="product-compact-grid">{others.map((app) => <CompactProduct app={app} hasIcon={availableIcons.includes(app.icon)} key={app.slug} />)}</div> : null}
    </div>
  );
}

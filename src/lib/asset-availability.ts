// Server-side asset resolution; never import this module into a client component.
import { existsSync } from "node:fs";
import { join } from "node:path";
import { EVIDENCE } from "@/content/portfolio/evidence";
import { APPS } from "@/lib/site-data";
import { PORTFOLIO_CASES } from "@/content/portfolio/cases";

export function publicAssetAvailable(src: string): boolean {
  return /^\/[a-zA-Z0-9._/-]+$/.test(src) &&
    !src.split("/").includes("..") &&
    existsSync(join(process.cwd(), "public", src.slice(1)));
}

export function availableProductIcons(): string[] {
  return APPS.filter(app => publicAssetAvailable(app.icon)).map(app => app.icon);
}

export function publicPortfolioCases() {
  return PORTFOLIO_CASES.map(item => ({
    ...item,
    cover: item.cover && publicAssetAvailable(item.cover.src) ? item.cover : undefined,
  }));
}

export function availableFeaturedShowcase(): string | undefined {
 const src = "/showcase/hocker-one-showcase.webp";
 return publicAssetAvailable(src) ? src : undefined;
}
export function publicEvidence() {
 return EVIDENCE.filter(item=>item.visibility==="PUBLIC").map(item=>({...item,media:item.media.filter(publicAssetAvailable)}));
}

import { CaseCover } from "@/components/portfolio/case-cover";
import { publicAssetAvailable } from "@/lib/asset-availability";
export function NovaShowcase() {
 const src = "/showcase/hocker-ai-ecosystem.webp";
 if (!publicAssetAvailable(src)) return null;
 return <div className="nova-showcase"><CaseCover cover={{src,alt:"Identidad visual NOVA IA, con un núcleo y órbitas conectadas",caption:"Representación conceptual de NOVA IA; no es un mapa de infraestructura ni una consola operativa."}}/></div>;
}

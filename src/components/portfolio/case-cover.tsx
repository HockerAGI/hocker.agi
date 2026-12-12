import Image from "next/image";
import type { PortfolioCase } from "@/content/portfolio/cases";
export function CaseCover({cover}:{cover:NonNullable<PortfolioCase["cover"]>}){
 return <figure className="case-cover"><Image src={cover.src} alt={cover.alt} width={1600} height={900} sizes="(max-width: 768px) 92vw, (max-width: 1200px) 48vw, 720px" /><figcaption>{cover.caption}</figcaption></figure>;
}

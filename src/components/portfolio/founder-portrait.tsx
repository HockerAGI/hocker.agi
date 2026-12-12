import Image from "next/image";
import { publicAssetAvailable } from "@/lib/asset-availability";
export function FounderPortrait({ priority = false }: { priority?: boolean }) {
 const src = "/people/armando-chavez.webp";
 if (!publicAssetAvailable(src)) return null;
 return <figure className="founder-portrait"><Image src={src} alt="Retrato editorial de Armando Chávez, fundador de HOCKER AGI Technologies" width={1200} height={1500} sizes="(max-width: 720px) 86vw, (max-width: 980px) 360px, 400px" preload={priority}/></figure>;
}

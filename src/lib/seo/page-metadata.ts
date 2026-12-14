import type {Metadata} from "next";
import {PUBLIC_SITE} from "@/lib/public-site";
export function pageMetadata(title:string,description:string,path:string):Metadata{
 return {title,description,alternates:{canonical:path},openGraph:{title,description,url:path,siteName:PUBLIC_SITE.brand,locale:PUBLIC_SITE.locale,type:"website",images:[{url:PUBLIC_SITE.ogImage,width:1200,height:630,alt:PUBLIC_SITE.brand}]},twitter:{card:"summary_large_image",title,description,images:[PUBLIC_SITE.ogImage]}};
}

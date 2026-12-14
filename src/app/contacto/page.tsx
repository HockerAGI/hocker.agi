import type { Metadata } from "next";
import { ContactPanel } from "@/components/conversion/contact-panel";
import { contactContext, CONTACT_TOPICS } from "@/lib/contact-context";
import { PUBLIC_SITE } from "@/lib/public-site";
import { pageMetadata } from "@/lib/seo/page-metadata";
export const metadata:Metadata=pageMetadata("Contacto","Cuéntanos qué quieres crear, mejorar o automatizar. Conversemos sobre tu proyecto.","/contacto");
export default async function Page({searchParams}:{searchParams:Promise<{servicio?:string|string[];etapa?:string|string[];inversion?:string|string[]}>}){
 const {topic,stage,budget}=contactContext(await searchParams);
 return <section className="section"><div className="container contact-layout"><div><p className="h-eyebrow">CONTACTO</p><h1 className="h-h2">¿Qué quieres crear?</h1><p className="h-lead">Cuéntanos qué quieres crear, mejorar o automatizar. Definamos juntos el alcance y el siguiente paso.</p>{topic?<p className="h-copy">Tu interés: {CONTACT_TOPICS[topic]}</p>:null}<p className="h-copy"><a href={`mailto:${PUBLIC_SITE.email}`}>{PUBLIC_SITE.email}</a><br/>{PUBLIC_SITE.phoneDisplay}</p></div><ContactPanel topic={topic} stage={stage} budget={budget}/></div></section>;
}

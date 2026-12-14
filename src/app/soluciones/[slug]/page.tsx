import type{Metadata}from"next";
import Link from"next/link";
import{notFound}from"next/navigation";
import{SERVICES}from"@/content/solutions/services";
import{PUBLIC_SITE}from"@/lib/public-site";
import{contactHref}from"@/lib/contact-context";
import{ButtonLink}from"@/components/ui/button";
export function generateStaticParams(){return SERVICES.map(s=>({slug:s.slug}));}
export async function generateMetadata({params}:{params:Promise<{slug:string}>}):Promise<Metadata>{
 const {slug}=await params;const s=SERVICES.find(s=>s.slug===slug);return s?{title:s.title,description:s.summary,alternates:{canonical:"/soluciones/"+s.slug},openGraph:{title:s.title,description:s.summary,url:"/soluciones/"+s.slug,images:[{url:PUBLIC_SITE.ogImage,width:1200,height:630}]},twitter:{card:"summary_large_image",title:s.title,description:s.summary,images:[PUBLIC_SITE.ogImage]}}:{};
}
export default async function Page({params}:{params:Promise<{slug:string}>}){
 const {slug}=await params;const s=SERVICES.find(s=>s.slug===slug);if(!s)notFound();const href=contactHref(s.topic,"servicio");
 return <><section className="page-hero"><div className="container"><Link className="text-link" href="/soluciones">Todas las soluciones</Link><p className="h-eyebrow">SERVICIOS HOCKER</p><h1 className="h-h2">{s.title}</h1><p className="h-lead">{s.summary}</p><p className="h-copy">{s.audience}</p><div className="actions"><ButtonLink href={href} eventName="contact_started" eventParams={{funnel:"corporate",service:s.slug}}>Solicitar diagnóstico</ButtonLink></div></div></section><section className="section section-light"><div className="container"><h2 className="h-h3">Qué podemos desarrollar contigo</h2><div className="route-grid route-grid-spaced">{s.deliverables.map((d,i)=><article className="route-card" key={d}><span className="h-eyebrow">0{i+1}</span><h3>{d}</h3></article>)}</div></div></section><section className="section"><div className="container"><p className="h-eyebrow">EVIDENCIA Y MÉTODO</p><h2 className="h-h3">Conoce nuestro enfoque</h2><p className="h-copy">Cada proyecto comienza con objetivos, alcance y criterios de aceptación. Explora nuestra experiencia relacionada, sin promesas de resultados no verificados.</p><Link className="text-link" href={"/portafolio/"+s.caseSlug}>Ver experiencia relacionada →</Link></div></section><section className="section section-graphite"><div className="container service-faq"><h2 className="h-h3">Preguntas frecuentes</h2>{s.questions.map(q=><details key={q.q}><summary>{q.q}</summary><p>{q.a}</p></details>)}<div className="actions"><ButtonLink href={href} eventName="contact_started" eventParams={{funnel:"corporate",service:s.slug}}>Conversemos sobre tu proyecto</ButtonLink></div></div></section></>;
}

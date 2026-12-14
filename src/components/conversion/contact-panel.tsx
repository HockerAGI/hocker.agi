import { LeadForm } from "@/components/lead-form";
import { PUBLIC_SITE } from "@/lib/public-site";
import { leadReceiver } from "@/lib/lead-config";
import { CONTACT_TOPICS, type ContactTopic } from "@/lib/contact-context";
import { ContactChannels } from "./contact-channels";
export function ContactPanel({topic,stage="",budget=""}:{topic?:ContactTopic;stage?:string;budget?:string}){
 const configured=Boolean(leadReceiver());
 const need=topic?CONTACT_TOPICS[topic]:"";
 return configured?<LeadForm initialNeed={need} initialBudget={budget} initialStage={stage}/>:<div className="lead-form" role="region" aria-label="Contacto directo">
  <p className="h-eyebrow">DIAGNÓSTICO INICIAL</p><h2 className="h-h3">Conversemos sobre tu proyecto.</h2>
  <p className="h-copy">Cuéntanos qué quieres crear, mejorar o automatizar. Te atendemos directamente por correo o WhatsApp.</p>
  {need?<p className="h-copy">Servicio de interés: <strong>{need}</strong></p>:null}
  {stage?<p className="h-copy">Etapa: {stage}</p>:null}{budget?<p className="h-copy">Inversión orientativa: {budget}</p>:null}
  <ContactChannels whatsapp={PUBLIC_SITE.whatsapp} email={PUBLIC_SITE.email} topic={need} stage={stage} budget={budget}/>
 </div>;
}

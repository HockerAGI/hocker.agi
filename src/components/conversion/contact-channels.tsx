"use client";
import {trackPublicEvent} from "@/lib/analytics/events";
export function ContactChannels({whatsapp,email,topic="",stage="",budget=""}:{whatsapp:string;email:string;topic?:string;stage?:string;budget?:string}){
 const subject=topic?"Consulta sobre "+topic:"Consulta de proyecto HOCKER";
 const message="Hola, quiero conversar sobre un proyecto con Hocker AGI Technologies."+(topic?" Me interesa: "+topic+".":"")+(stage?" Etapa: "+stage+".":"")+(budget?" Inversión orientativa: "+budget+".":"");
 return <div className="form-actions"><a className="button button-primary" href={whatsapp+"?text="+encodeURIComponent(message)} target="_blank" rel="noopener noreferrer" onClick={()=>trackPublicEvent("whatsapp_handoff",{funnel:"corporate",origin:"direct_contact"})}>Escribir por WhatsApp</a><a className="button button-secondary" href={"mailto:"+email+"?subject="+encodeURIComponent(subject)+"&body="+encodeURIComponent(message)} onClick={()=>trackPublicEvent("contact_started",{funnel:"corporate",origin:"email"})}>Enviar correo</a></div>;
}

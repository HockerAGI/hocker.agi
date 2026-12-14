export type PublicEventName="hero_solution_click"|"goal_selected"|"solution_opened"|"product_opened"|"case_opened"|"portfolio_evidence_opened"|"cv_downloaded"|"agi_mission_selected"|"contact_started"|"lead_submitted"|"whatsapp_handoff"|"form_start"|"diagnostic_started"|"diagnostic_completed";
type Params=Record<string,string|number|boolean>;
declare global{interface Window{dataLayer?:unknown[];gtag?:(...args:unknown[])=>void;fbq?:((...args:unknown[])=>void)&{queue:unknown[][]};}}
export function measurementConsent(){try{const value=JSON.parse(localStorage.getItem("hocker.consent.v2")??"null");return {analytics:value?.analytics===true,ads:value?.ads===true};}catch{return {analytics:false,ads:false};}}
const names:Partial<Record<PublicEventName,string>>={lead_submitted:"generate_lead",whatsapp_handoff:"whatsapp_click",goal_selected:"select_goal"};
// Only allow non-identifying event dimensions. Never send contact fields or arbitrary URL strings.
const dimensions=new Set(["funnel","origin","goal","solution","product","case","evidence","mission","service"]);
export function trackPublicEvent(name:PublicEventName,params:Params={}){
 if(typeof window==="undefined")return;
 const consent=measurementConsent();const safe=Object.fromEntries(Object.entries(params).filter(([k,v])=>dimensions.has(k)&&typeof v==="string"&&/^[a-zA-Z0-9_-]{1,80}$/.test(v)));
 if(consent.analytics&&window.gtag&&process.env.NEXT_PUBLIC_GA_ID)window.gtag("event",names[name]??name,safe);
 if(consent.ads&&window.fbq&&process.env.NEXT_PUBLIC_META_PIXEL_ID){
  if(name==="lead_submitted")window.fbq("track","Lead");
  else if(name==="whatsapp_handoff")window.fbq("trackCustom","WhatsAppClick",safe);
 }
}

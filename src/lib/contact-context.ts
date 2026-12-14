export const CONTACT_TOPICS={
 growth:"Marketing, publicidad y adquisición",software:"Aplicación, plataforma o software",automation:"IA aplicada y automatización",strategy:"Estrategia y consultoría",web:"Sitio, ecommerce o producto digital",ecommerce:"Sitio, ecommerce o producto digital",branding:"Branding, contenido o audiovisual"
} as const;
export type ContactTopic=keyof typeof CONTACT_TOPICS;
export function contactTopic(value:unknown):ContactTopic|undefined{
 return typeof value==="string"&&Object.prototype.hasOwnProperty.call(CONTACT_TOPICS,value)?value as ContactTopic:undefined;
}
export const BUSINESS_STAGES={idea:"Idea o emprendimiento",growth:"Negocio en crecimiento",established:"Empresa consolidada",unknown:"Por definir"} as const;
export const INVESTMENT_RANGES={unknown:"",low:"Menos de $15,000 MXN",mid:"$15,000–$40,000 MXN",high:"$40,000–$100,000 MXN",enterprise:"Más de $100,000 MXN"} as const;
export function contactContext(values:{servicio?:unknown;etapa?:unknown;inversion?:unknown}){
 const stage=typeof values.etapa==="string"&&Object.prototype.hasOwnProperty.call(BUSINESS_STAGES,values.etapa)?BUSINESS_STAGES[values.etapa as keyof typeof BUSINESS_STAGES]:"";
 const budget=typeof values.inversion==="string"&&Object.prototype.hasOwnProperty.call(INVESTMENT_RANGES,values.inversion)?INVESTMENT_RANGES[values.inversion as keyof typeof INVESTMENT_RANGES]:"";
 return {topic:contactTopic(values.servicio),stage:stage==="Por definir"?"":stage,budget};
}
export function contactHref(topic:ContactTopic,origin?:string){return "/contacto?"+new URLSearchParams({servicio:topic,...(origin?{origen:origin}:{})}).toString();}

export type IntentId="leads"|"sales"|"product"|"automation"|"presence"|"unknown";
export const INTENTS=[
{id:"leads",label:"Conseguir clientes",solutionIds:["growth","strategy"],topic:"growth",services:["publicidad-digital","marketing-digital"]},
{id:"sales",label:"Vender más",solutionIds:["growth","automation"],topic:"ecommerce",services:["ecommerce","publicidad-digital"]},
{id:"product",label:"Crear una app o plataforma",solutionIds:["software","strategy"],topic:"software",services:["desarrollo-software","consultoria"]},
{id:"automation",label:"Automatizar mi empresa",solutionIds:["automation","software"],topic:"automation",services:["ia-automatizacion","desarrollo-software"]},
{id:"presence",label:"Mejorar mi presencia digital",solutionIds:["growth","software"],topic:"web",services:["desarrollo-web","branding"]},
{id:"unknown",label:"No sé por dónde empezar",solutionIds:["strategy"],topic:"strategy",services:["consultoria"]}]as const;

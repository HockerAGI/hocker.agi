export type PublicReadinessState="VERIFIED"|"DOCUMENTED"|"IN_PROGRESS"|"TARGET";
export type PublicReadiness={state:PublicReadinessState;label:string};
const R:Record<string,PublicReadiness>={
"hocker-one":{state:"VERIFIED",label:"Evolución activa"},"hocker-ads":{state:"IN_PROGRESS",label:"Desarrollo activo"},"hocker-hub":{state:"IN_PROGRESS",label:"Implementación por etapas"},"hocker-drive-cloud":{state:"IN_PROGRESS",label:"Implementación por etapas"},"hocker-wallet":{state:"DOCUMENTED",label:"Consolidación técnica · alcance regulado"},"chido-casino":{state:"DOCUMENTED",label:"Consolidación · sujeta a regulación"},"trackhok":{state:"TARGET",label:"Diseño objetivo · uso autorizado"},"nexpa":{state:"TARGET",label:"Diseño objetivo · consentimiento requerido"},"hocker-up":{state:"TARGET",label:"Diseño objetivo"}};
export function publicReadiness(slug:string,fallback="Estado por verificar"):PublicReadiness{return R[slug]??{state:"DOCUMENTED",label:fallback}}

import {measurementConsent} from "./events";
const KEY="hocker.campaign.v1";
const KEYS=["utm_source","utm_medium","utm_campaign","utm_content","utm_term"] as const;
type Campaign=Partial<Record<(typeof KEYS)[number],string>>;
function sanitize(raw:unknown){return typeof raw==="string"&&/^[a-zA-Z0-9_.-]{1,120}$/.test(raw)?raw:"";}
function current():Campaign{
 const params=new URLSearchParams(window.location.search);
 return Object.fromEntries(KEYS.flatMap(key=>{const value=sanitize(params.get(key));return value?[[key,value]]:[];}));
}
export function clearCampaign(){try{sessionStorage.removeItem(KEY);}catch{/* Storage may be unavailable. */}}
export function rememberCampaign(){
 if(!measurementConsent().analytics){clearCampaign();return;}
 try{const c=current();if(Object.keys(c).length)sessionStorage.setItem(KEY,JSON.stringify(c));}catch{/* No persistent tracking fallback. */}
}
export function readCampaign():Campaign{
 if(typeof window==="undefined"||!measurementConsent().analytics)return {};
 try{const previous=JSON.parse(sessionStorage.getItem(KEY)??"{}");const clean=Object.fromEntries(KEYS.flatMap(key=>{const value=sanitize(previous?.[key]);return value?[[key,value]]:[];}));return {...clean,...current()};}catch{return current();}
}

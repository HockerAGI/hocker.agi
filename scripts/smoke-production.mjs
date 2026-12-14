import assert from "node:assert/strict";
const baseUrl=process.env.BASE_URL??"http://127.0.0.1:3100";
async function waitForServer(){let lastError;for(let attempt=0;attempt<40;attempt+=1){try{const response=await fetch(baseUrl+"/",{redirect:"manual"});if(response.ok)return;lastError=new Error("Unexpected readiness status "+response.status)}catch(error){lastError=error}await new Promise(resolve=>setTimeout(resolve,500))}throw lastError??new Error("Production server did not become ready")}
async function assertPage(pathname,requiredText){const response=await fetch(baseUrl+pathname,{redirect:"manual"});assert.equal(response.status,200,pathname+" should return HTTP 200");const html=await response.text();assert.match(html,new RegExp(requiredText,"i"),pathname+" should contain "+requiredText);return html}
async function assertAsset(pathname,expectedType){const response=await fetch(baseUrl+pathname,{redirect:"manual"});assert.equal(response.status,200,pathname+" should return HTTP 200");assert.match(response.headers.get("content-type")??"",expectedType,pathname+" content type");const body=await response.arrayBuffer();assert.ok(body.byteLength>1000,pathname+" should contain a non-empty optimized asset")}
async function assertMetaVerification(){const response=await fetch(baseUrl+"/pxwx21bfd8slsb2yxfxmpt2d6g5rwo.html",{redirect:"manual"});assert.equal(response.status,200,"Meta verification file should return HTTP 200");assert.match(response.headers.get("content-type")??"",/text\/html/i,"Meta verification content type");const body=(await response.text()).trim();assert.equal(body,"pxwx21bfd8slsb2yxfxmpt2d6g5rwo","Meta verification token must remain exact")}
await waitForServer();
const home=await assertPage("/","Ideas que funcionan");assert.match(home,/Sistemas que evolucionan/i);assert.doesNotMatch(home,/SYSTEM VIEW|GOVERNED|CONTROL PLANE/i);assert.match(home,/\+52 664 209 1143/);assert.doesNotMatch(home,/\+52 663 209 1143/);
for(const[pathname,text]of [["/soluciones","Soluciones hechas para tus objetivos"],["/apps","Tecnología desarrollada con visión"],["/agis","IA para transformar ideas en posibilidades"],["/casos","Proyectos que reflejan lo que hacemos"],["/portafolio","Construyo ideas"],["/portafolio/hocker-agi","Hocker AGI Technologies"],["/portafolio/ecommerce-dropshipping","Ecommerce &amp; Dropshipping"],["/apps/hocker-one","Hocker ONE"],["/apps/hocker-wallet","subwallets"],["/apps/hocker-hub","Hocker Hub"],["/apps/nexpa","NEXPA"]])await assertPage(pathname,text);
for(const[pathname,type]of [["/brand/hocker-agi-official-transparent.png",/image\/png/i],["/brand/hocker-agi-symbol-transparent-512.png",/image\/png/i],["/icon.png",/image\/png/i],["/apple-icon.png",/image\/png/i],["/og-image.png",/image\/png/i],["/apps/hocker-hub/icon.png",/image\/png/i],["/apps/hocker-one/logo-horizontal.png",/image\/png/i],["/apps/hocker-wallet/og-image.png",/image\/png/i]])await assertAsset(pathname,type);
const productSlugs=["hocker-one","hocker-ads","hocker-hub","hocker-drive-cloud","hocker-wallet","chido-casino","trackhok","nexpa","hocker-up"];
for(const slug of productSlugs){
 for(const name of ["icon.png","logo-horizontal.png","og-image.png"])await assertAsset("/apps/"+slug+"/"+name,/image\/png/i);
 const page=await assertPage("/apps/"+slug,"og:image");
 assert.ok(page.includes("/apps/"+slug+"/og-image.png"),slug+" should have its own social image");
}
const legacyPortfolio=await fetch(baseUrl+"/portfolio",{redirect:"manual"});assert.ok([307,308].includes(legacyPortfolio.status),"legacy portfolio should redirect permanently");assert.equal(new URL(legacyPortfolio.headers.get("location")??"",baseUrl).pathname,"/portafolio");
const legacyNexpa=await fetch(baseUrl+"/apps/nexpa-app",{redirect:"manual"});assert.ok([307,308].includes(legacyNexpa.status),"legacy NEXPA route should redirect permanently");assert.equal(new URL(legacyNexpa.headers.get("location")??"",baseUrl).pathname,"/apps/nexpa");
await assertAsset("/showcase/ecommerce-dropshipping.webp",/image\/webp/i);
for(const route of ["/casos","/portafolio","/soluciones","/portafolio/ecommerce-dropshipping"]){const html=await assertPage(route,"ecommerce-dropshipping");assert.ok(html.includes("ecommerce-dropshipping.webp"),route+" should render the commercial illustration");}
const former=await fetch(baseUrl+"/portafolio/score-store",{redirect:"manual"});assert.equal(former.status,308);assert.equal(new URL(former.headers.get("location")??"",baseUrl).pathname,"/portafolio/ecommerce-dropshipping");
await assertAsset("/favicon.ico",/image\/(?:x-icon|vnd\.microsoft\.icon)/i);
for(const name of ["favicon-96.png","icon-192.png","icon-maskable.png"])await assertAsset("/"+name,/image\/png/i);
await assertAsset("/showcase/hocker-agi-web-case.webp",/image\/webp/i);
await assertAsset("/social/og-caso-hocker-agi.png",/image\/png/i);
for(const route of ["/","/casos","/portafolio","/portafolio/hocker-agi"]){
 const html=await assertPage(route,"Hocker AGI");
 assert.ok(html.includes("hocker-agi-web-case.webp"),route+" must render the corporate case showcase");
}
const casePage=await assertPage("/portafolio/hocker-agi","og:image");
assert.ok(casePage.includes("/social/og-caso-hocker-agi.png"));
const manifestResponse=await fetch(baseUrl+"/manifest.webmanifest");
assert.equal(manifestResponse.status,200);
const manifest=await manifestResponse.json();
assert.ok(manifest.icons.some(icon=>icon.src==="/icon-maskable.png"&&icon.purpose==="maskable"));
assert.ok(manifest.icons.some(icon=>icon.src==="/icon-192.png"&&icon.sizes==="192x192"));
for(const [route,asset] of [["/","hocker-one-showcase.webp"],["/apps","hocker-one-showcase.webp"],["/apps/hocker-one","hocker-one-showcase.webp"],["/agis","hocker-ai-ecosystem.webp"],["/ecosistema","hocker-ai-ecosystem.webp"],["/portafolio","pinocho-project.webp"],["/portafolio","armando-chavez.webp"],["/empresa","armando-chavez.webp"]]){
 const html=await assertPage(route,"Hocker");
 assert.ok(html.includes(asset),route+" should render "+asset);
}
for(const file of ["hocker-one-showcase.webp","hocker-ai-ecosystem.webp","pinocho-project.webp"])await assertAsset("/showcase/"+file,/image\/webp/i);
await assertAsset("/people/armando-chavez.webp",/image\/webp/i);
for(const [route,asset] of [["/portafolio","og-portafolio.png"],["/portafolio/ecommerce-dropshipping","og-caso-ecommerce-dropshipping.png"]]){
 const html=await assertPage(route,"og:image");
 assert.ok(html.includes("/social/"+asset));
}
for(const slug of ["marketing-digital","publicidad-digital","desarrollo-web","desarrollo-software","ia-automatizacion","ecommerce","branding","consultoria"]){
 const html=await assertPage("/soluciones/"+slug,"Solicitar diagnóstico");
 assert.ok(html.includes("servicio="));assert.ok(html.includes("/soluciones/"+slug));
}
const contact=await assertPage("/contacto?servicio=automation&etapa=growth&inversion=mid","IA aplicada y automatización");
assert.match(contact,/Negocio en crecimiento/);
const contactHome=await assertPage("/","Diagnóstico inicial");
if(process.env.LEADS_CAPTURE_ENABLED!=="true"){
 assert.ok(!contact.includes('action="/api/leads"'));
 assert.ok(!contactHome.includes('action="/api/leads"'));
 assert.match(contact,/Escribir por WhatsApp/);
}
for(const route of ["/legal/privacy","/legal/terms"]){
 const html=await assertPage(route,"LEGAL");
 assert.equal((html.match(/<main(?:\s|>)/g)||[]).length,1);
}
for(const body of ["null","[]","42"]){
 const response=await fetch(baseUrl+"/api/leads",{method:"POST",headers:{"content-type":"application/json"},body});
 assert.equal(response.status,400,"Invalid JSON shape should be rejected");
}
await assertMetaVerification();
console.log("Production smoke checks passed for HOCKER TRIAD routes, redirects, truth, brand assets, and Meta domain verification.");
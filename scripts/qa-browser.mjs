// QA only: dependencies are installed outside the application by CI.
import assert from "node:assert/strict";
import {createRequire} from "node:module";
import {readFileSync} from "node:fs";
const require=createRequire(process.env.BROWSER_QA_PACKAGE??"/tmp/hocker-browser-qa/package.json");
const {chromium}=require("playwright");
const axePath=require.resolve("axe-core/axe.min.js");
const base=process.env.BASE_URL??"http://127.0.0.1:3100";
const browser=await chromium.launch({headless:true});
const errors=[];
const slugs=["marketing-digital","publicidad-digital","desarrollo-web","desarrollo-software","ia-automatizacion","ecommerce","branding","consultoria"];
const apps=["hocker-one","hocker-ads","hocker-hub","hocker-drive-cloud","hocker-wallet","chido-casino","trackhok","nexpa","hocker-up"];
const paths=["/","/soluciones","/agis","/ecosistema","/apps","/casos","/empresa","/portafolio","/contacto","/legal/privacy","/legal/terms","/portafolio/hocker-agi","/portafolio/ecommerce-dropshipping",...slugs.map(s=>"/soluciones/"+s),...apps.map(s=>"/apps/"+s)];
const links=new Set();
let checks=0,images=0;
const record=(message)=>errors.push(message);
try{
 for(const width of [390,1440,320,1024]){
  const context=await browser.newContext({viewport:{width,height:900},reducedMotion:"reduce"});
  const page=await context.newPage();let current="";
  page.on("pageerror",e=>record(current+" "+width+" JS: "+e.message));
  page.on("response",r=>{if(r.url().startsWith(base)&&r.status()>=400)record(current+" "+width+" HTTP "+r.status()+" "+r.url().slice(base.length));});
  for(const path of width===390||width===1440?paths:["/","/soluciones","/agis","/portafolio","/contacto"]){
   current=path;
   const response=await page.goto(base+path,{waitUntil:"domcontentloaded"});
   if(response?.status()!==200)record(path+" HTTP "+response?.status());
   await page.evaluate(()=>{localStorage.setItem("hocker.consent.v2",JSON.stringify({analytics:false,ads:false}));window.dispatchEvent(new Event("hocker.consent.v2:change"));});
   await page.evaluate(async()=>{const imgs=[...document.images].filter(i=>i.getClientRects().length);for(const im of imgs)im.loading="eager";await Promise.all(imgs.map(i=>i.decode().catch(()=>{})));});
   const data=await page.evaluate(()=>({overflow:document.documentElement.scrollWidth-innerWidth,main:document.querySelectorAll("main").length,h1:document.querySelectorAll("h1").length,broken:[...document.images].filter(i=>i.getClientRects().length&&(!i.complete||!i.naturalWidth)).map(i=>i.getAttribute("src")),images:[...document.images].filter(i=>i.getClientRects().length).length,links:[...document.querySelectorAll("a[href]")].map(a=>a.getAttribute("href"))}));
   checks++;images+=data.images;
   if(data.overflow>1||data.main!==1||data.h1!==1||data.broken.length)record(path+" "+width+" layout "+JSON.stringify(data).slice(0,800));
   for(const href of data.links){if(href?.startsWith("/")&&!href.startsWith("//"))links.add(href);else if(href?.startsWith("#")){if(!await page.evaluate(h=>!!document.getElementById(decodeURIComponent(h.slice(1))),href))record(path+" missing fragment "+href);}}
   if(width===390||width===1440){
    await page.evaluate(readFileSync(axePath,"utf8"));
    const result=await page.evaluate(async()=>{if(!window.axe)return null;return window.axe.run(document,{runOnly:{type:"rule",values:["color-contrast","button-name","link-name","image-alt","label","aria-valid-attr-value"]}});});
    if(!result)record(path+" axe unavailable");else for(const v of result.violations)record(path+" "+width+" "+v.id+": "+v.nodes.map(n=>n.target.join(" ")).join(", "));
   }
  }
  await context.close();
 }
 const context=await browser.newContext({viewport:{width:390,height:844},reducedMotion:"reduce"});
 await context.addInitScript(()=>localStorage.setItem("hocker.consent.v2",JSON.stringify({analytics:false,ads:false})));
 const page=await context.newPage();
 await page.goto(base+"/");
 await page.getByRole("button",{name:"Abrir menú"}).click();
 await page.getByRole("navigation",{name:"Navegación móvil"}).getByRole("link",{name:"Soluciones",exact:true}).click();
 await page.waitForURL("**/soluciones");
 await page.getByRole("button",{name:"Automatizar mi empresa"}).click();
 assert.match(await page.locator(".intent-result a.button").getAttribute("href"),/servicio=automation/);
 await page.locator(".intent-result").getByRole("link",{name:"Inteligencia artificial y automatización"}).click();
 await page.waitForURL("**/soluciones/ia-automatizacion");
 await page.locator(".service-faq summary").first().click();
 assert.equal(await page.locator(".service-faq details").first().getAttribute("open"),"");
 await page.goto(base+"/agis");
 const diag=page.locator(".diagnostic-panel");
 await diag.getByRole("radio",{name:"Automatizar procesos"}).check();
 await diag.getByRole("button",{name:"Continuar",exact:true}).click();
 await diag.getByRole("radio",{name:"Negocio en crecimiento"}).check();
 await diag.getByRole("button",{name:"Continuar",exact:true}).click();
 await diag.getByRole("radio",{name:"$15,000–$40,000 MXN",exact:true}).check();
 await diag.getByRole("button",{name:"Continuar",exact:true}).click();
 await diag.getByRole("link",{name:"Continuar a contacto"}).click();
 await page.waitForURL("**/contacto?*");
 assert.match(await page.locator("main").innerText(),/Negocio en crecimiento/);
 assert.match(await page.getByRole("link",{name:"Escribir por WhatsApp"}).getAttribute("href"),/^https:\/\/wa\.me\//);
 await page.goto(base+"/portafolio");await page.locator(".evidence-card summary").first().click();
 assert.equal(await page.locator(".evidence-card").first().getAttribute("open"),"");
 await context.close();
 for(const href of links){
  const url=new URL(href,base);
  const r=await fetch(url,{redirect:"follow"});if(!r.ok)record("Broken internal link "+href+" "+r.status);
  if(url.hash&&r.ok){const h=await r.text();const id=decodeURIComponent(url.hash.slice(1));if(!h.includes('id="'+id+'"'))record("Broken target "+href);}
 }
 console.log(JSON.stringify({viewportPages:checks,visibleImages:images,internalLinks:links.size,issues:errors},null,2));
 assert.equal(errors.length,0,"Browser QA issues: "+errors.join("\n"));
}finally{await browser.close();}

import test from "node:test";
import assert from "node:assert/strict";
import {readFileSync} from "node:fs";
const read=p=>readFileSync(new URL("../"+p,import.meta.url),"utf8");
test("both contact surfaces use the same receiver gate",()=>{
 assert.match(read("src/app/page.tsx"),/<ContactPanel\/>/);
 assert.match(read("src/app/contacto/page.tsx"),/<ContactPanel topic=\{topic\}/);
 assert.match(read("src/lib/lead-config.ts"),/LEADS_CAPTURE_ENABLED!=="true"/);
 assert.match(read("src/lib/lead-config.ts"),/https:/);
 assert.match(read("src/components/conversion/contact-panel.tsx"),/ContactChannels/);
});
test("receiver requires matching durable-acceptance contract and idempotency key",()=>{
 const api=read("src/app/api/leads/route.ts");
 assert.match(api,/receipt\?\.accepted!==true/);assert.match(api,/receipt\.requestId!==requestId/);
 assert.match(api,/Idempotency-Key/);assert.match(api,/Array\.isArray\(parsed\)/);
});
test("eight service routes are generated and discoverable",()=>{
 const service=read("src/content/solutions/services.ts");
 const slugs=[...service.matchAll(/slug:"([^"]+)"/g)].map(x=>x[1]);
 assert.equal(slugs.length,8);assert.equal(new Set(slugs).size,8);
 assert.match(read("src/app/soluciones/[slug]/page.tsx"),/generateStaticParams/);
 assert.match(read("src/app/sitemap.ts"),/SERVICES\.map/);
});
test("analytics obeys consent and excludes contact data from vendor events",()=>{
 const events=read("src/lib/analytics/events.ts");
 assert.match(events,/consent\.analytics&&window\.gtag/);assert.match(events,/consent\.ads&&window\.fbq/);
 assert.match(events,/lead_submitted:"generate_lead"/);assert.match(events,/whatsapp_handoff:"whatsapp_click"/);
 assert.match(read("src/lib/analytics/attribution.ts"),/!measurementConsent\(\)\.analytics/);
});
test("legal pages have a single main landmark through site shell",()=>{
 for(const name of ["privacy","terms"])assert.doesNotMatch(read("src/app/legal/"+name+"/page.tsx"),/<main\b/);
 assert.match(read("src/components/site-shell.tsx"),/<main id="main-content"/);
});
test("diagnostic context is enumerated, not arbitrary query text",()=>{
 assert.match(read("src/lib/contact-context.ts"),/Object\.prototype\.hasOwnProperty\.call/);
 assert.match(read("src/components/conversion/diagnostic.tsx"),/contactHref\(goal/);
 assert.match(read("src/app/contacto/page.tsx"),/contactContext\(await searchParams\)/);
});

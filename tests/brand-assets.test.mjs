import assert from "node:assert/strict";
import { access, readdir, readFile } from "node:fs/promises";
import { createHash } from "node:crypto";
import path from "node:path";
import { fileURLToPath } from "node:url";
import test from "node:test";
import sharp from "sharp";
const root=fileURLToPath(new URL("..",import.meta.url));
const productSlugs=["hocker-one","hocker-ads","hocker-hub","hocker-drive-cloud","hocker-wallet","chido-casino","trackhok","nexpa","hocker-up"];
const expected=[["icon.png",512,512,true],["logo-horizontal.png",1600,600,true],["og-image.png",1200,630,false]];
async function assertImage(file,width,height,alpha){
 const m=await sharp(file).metadata();
 assert.equal(m.width,width,file+" width");
 assert.equal(m.height,height,file+" height");
 assert.equal(m.format,"png",file+" format");
 assert.equal(m.hasAlpha,alpha,file+" alpha");
 if(alpha){const stats=await sharp(file).stats();assert.equal(stats.channels[3].min,0,file+" must have transparent pixels");assert.equal(stats.channels[3].max,255,file+" must have opaque pixels");}
}
test("nine public products ship exactly the approved three-format identity kit",async()=>{
 const apps=path.join(root,"public","apps");
 assert.deepEqual((await readdir(apps)).sort(),[...productSlugs].sort());
 for(const slug of productSlugs){
  const dir=path.join(apps,slug);
  assert.deepEqual((await readdir(dir)).sort(),expected.map(x=>x[0]).sort());
  for(const [name,w,h,a] of expected)await assertImage(path.join(dir,name),w,h,a);
 }
});
test("the official owner originals retain their exact hashes",async()=>{
 const hashes=[["hocker-agi-official-transparent.png","7f48ad29a8c57a62973d85c3184625fd770d83474fe7152f8a57fe8c2d3b6bcb"],["hocker-agi-symbol-transparent-512.png","f5672892a23db02458912b4a896f32a887f12e299506fae2096d62b7d1b7d7a1"]];
 for(const [name,sha] of hashes)assert.equal(createHash("sha256").update(await readFile(path.join(root,"public","brand",name))).digest("hex"),sha);
});
test("corporate site icons and social image must be present and correctly sized before release",async()=>{
 await assertImage(path.join(root,"public","icon.png"),512,512,true);
 await assertImage(path.join(root,"public","apple-icon.png"),180,180,false);
 await assertImage(path.join(root,"public","og-image.png"),1200,630,false);
 await access(path.join(root,"public","favicon.ico"));
});

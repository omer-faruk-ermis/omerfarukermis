const {chromium}=require("C:/Users/user/AppData/Local/Temp/claude/ec29f026d20d029c/0e3c3f4c-9fd4-4fe3-83be-28598e09a647/scratchpad/tools/node_modules/playwright-core");
const fs=require("fs"),path=require("path");const JSZip=require("jszip");const {PDFDocument}=require("pdf-lib");
const sharp=require("C:/Users/user/AppData/Local/Temp/claude/ec29f026d20d029c/0e3c3f4c-9fd4-4fe3-83be-28598e09a647/scratchpad/tools/node_modules/sharp");
const FX=path.join(__dirname,"fx"),OUT="C:/Youtube/omerfarukermis/_review/tools-ofis";fs.mkdirSync(OUT,{recursive:true});
const slug=process.argv[2];const T=require("./tests/"+slug+".cjs");
(async()=>{
 const b=await chromium.launch({executablePath:"C:/Program Files/Google/Chrome/Application/chrome.exe"});
 for(const w of [1440,390]){
  const ctx=await b.newContext({viewport:{width:w,height:w>500?900:844},acceptDownloads:true,deviceScaleFactor:1,hasTouch:w<500,isMobile:w<500});
  const p=await ctx.newPage();const errs=[];p.on("pageerror",e=>errs.push("PAGEERR "+e.message));p.on("console",m=>{if(m.type()==="error")errs.push("CONSOLE "+m.text())});
  await p.goto("http://localhost:4610/"+slug+"/",{waitUntil:"load"});
  const H={p,w,FX,OUT,JSZip,PDFDocument,sharp,fs,
   async dl(fn){const [d]=await Promise.all([p.waitForEvent("download",{timeout:60000}),fn()]);const f=path.join(OUT,"dl-"+w+"-"+d.suggestedFilename());await d.saveAs(f);return f;},
   async pdfText(f){const b64=fs.readFileSync(f).toString("base64");return p.evaluate(async(b)=>{const u=Uint8Array.from(atob(b),c=>c.charCodeAt(0));const d=await FT.openPdf(u,"t");const pg=await d.getPage(1);const tc=await pg.getTextContent();return {pages:d.numPages,text:tc.items.map(i=>i.str).join(" ").slice(0,300)};},b64);},
   async shot(n){await p.screenshot({path:path.join(OUT,slug+"-"+n+"-"+w+".png"),fullPage:false});}};
  try{await T(H);}catch(e){console.log("FAIL",w,e.message);}
  const ov=await p.evaluate(()=>document.documentElement.scrollWidth-innerWidth);
  console.log(w,"overflow",ov,"errors",errs.slice(0,6));
  await ctx.close();
 }
 await b.close();
})();

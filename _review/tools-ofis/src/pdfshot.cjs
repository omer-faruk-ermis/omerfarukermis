const {chromium}=require("C:/Users/user/AppData/Local/Temp/claude/ec29f026d20d029c/0e3c3f4c-9fd4-4fe3-83be-28598e09a647/scratchpad/tools/node_modules/playwright-core");const fs=require("fs");
(async()=>{const b=await chromium.launch({executablePath:"C:/Program Files/Google/Chrome/Application/chrome.exe"});const p=await b.newPage({viewport:{width:1300,height:950}});
await p.goto("http://localhost:4610/pdf-to-word/");await p.waitForFunction(()=>window.FT);
for(const [f,out,pg] of process.argv.slice(2).map(a=>a.split("|"))){const b64=fs.readFileSync(f).toString("base64");
await p.evaluate(async([b,pg])=>{const u=Uint8Array.from(atob(b),c=>c.charCodeAt(0));const d=await FT.openPdf(u,"t");const page=await d.getPage(+pg||1);const c=await FT.renderPage(page,{width:900});document.body.innerHTML="";document.body.style.background="#888";c.style.cssText="display:block;margin:10px";document.body.appendChild(c);},[b64,pg]);
await p.screenshot({path:out});}
await b.close();})();

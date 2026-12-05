module.exports=async(H)=>{const {p,FX}=H;
 await H.shot("empty");
 await p.setInputFiles("#drop input[type=file]",[1,2,3,4].map(i=>FX+"/foto"+i+".jpg"));
 await p.waitForFunction(()=>document.querySelector("#pv canvas"),null,{timeout:30000});await p.waitForTimeout(500);
 let f=await H.dl(()=>p.click("#go"));let m=await H.sharp(f).metadata();console.log("row",m.format,m.width,m.height,"|",await p.textContent("#st"));
 await p.click('#lay [data-v="grid"]');await p.waitForTimeout(300);
 if(H.w>500){await p.selectOption("#fmt","image/png");}
 f=await H.dl(()=>p.click("#go"));m=await H.sharp(f).metadata();console.log("grid",m.format,m.width,m.height);
 const st=await H.sharp(f).stats();console.log("grid corner px",await H.sharp(f).extract({left:2,top:2,width:1,height:1}).raw().toBuffer());
 await H.shot("loaded");
 await p.click('#lay [data-v="col"]');await p.setInputFiles("#drop input[type=file]",[5,6].map(i=>FX+"/foto"+i+".jpg"));await p.waitForTimeout(800);
 f=await H.dl(()=>p.click("#go"));m=await H.sharp(f).metadata();console.log("col6",m.format,m.width,m.height,await p.textContent("#count"));
 await p.waitForTimeout(300);await H.shot("done");
};

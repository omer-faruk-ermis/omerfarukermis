module.exports=async(H)=>{const {p,FX}=H;
 await H.shot("empty");
 await p.setInputFiles("#drop input[type=file]",FX+"/foto1.jpg");
 await p.waitForFunction(()=>/sürükle|açılamadı/.test(document.querySelector("#st").textContent),null,{timeout:30000});
 console.log("st:",await p.textContent("#st"),"|",await p.textContent("#count"));
 await p.click('#ratio [data-v="1"]');await p.waitForTimeout(300);
 await H.shot("loaded");
 let f=await H.dl(()=>p.click("#go"));let m=await H.sharp(f).metadata();console.log("1:1",m.format,m.width,m.height);
 await p.click('#ratio [data-v="vesika"]');await p.waitForTimeout(300);
 f=await H.dl(()=>p.click("#go"));m=await H.sharp(f).metadata();console.log("vesika",m.format,m.width,m.height);
 await p.click('#ratio [data-v="916"]');await p.click('#tools [data-a="rr"]');await p.waitForTimeout(300);
 if(H.w>500){await p.selectOption("#fmt","image/webp");}
 f=await H.dl(()=>p.click("#go"));m=await H.sharp(f).metadata();console.log("9:16 rot",m.format,m.width,m.height,(m.width/m.height).toFixed(3));
 await p.waitForTimeout(300);await H.shot("done");
};

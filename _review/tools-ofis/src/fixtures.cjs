const fs=require("fs"),path=require("path");
const {PDFDocument,rgb}=require("pdf-lib");const fontkit=require("@pdf-lib/fontkit");
const docx=require("docx");const XLSX=require("xlsx");
const sharp=require("C:/Users/user/AppData/Local/Temp/claude/ec29f026d20d029c/0e3c3f4c-9fd4-4fe3-83be-28598e09a647/scratchpad/tools/node_modules/sharp");
const FX=path.join(__dirname,"fx");
(async()=>{
 const pdf=await PDFDocument.create();pdf.registerFontkit(fontkit);
 const f=await pdf.embedFont(fs.readFileSync(FX+"/Roboto.ttf"),{subset:true});const fb=await pdf.embedFont(fs.readFileSync(FX+"/RobotoB.ttf"),{subset:true});
 for(let p=0;p<2;p++){const pg=pdf.addPage([595,842]);let y=780;
  pg.drawText(p?"İkinci Bölüm: Şartlar":"Kira Sözleşmesi Örneği",{x:60,y,size:22,font:fb});y-=40;
  const para="Bu sözleşme Ankara'da düzenlenmiştir. Kiracı, aylık kira bedelini her ayın beşinci gününe kadar ödemeyi kabul eder. Ğ ş ı İ ö ç ü harfleri doğru görünmelidir.";
  const words=para.split(" ");let line="";const lines=[];for(const w of words){const t=line?line+" "+w:w;if(f.widthOfTextAtSize(t,11)>470){lines.push(line);line=w}else line=t}lines.push(line);
  for(let k=0;k<2;k++){for(const l of lines){pg.drawText(l,{x:60,y,size:11,font:f});y-=15}y-=12}
 }
 fs.writeFileSync(FX+"/metin.pdf",await pdf.save());
 const img=await sharp({create:{width:800,height:1100,channels:3,background:"#eeeeee"}}).jpeg().toBuffer();
 const sp=await PDFDocument.create();const ji=await sp.embedJpg(img);sp.addPage([595,842]).drawImage(ji,{x:0,y:0,width:595,height:842});fs.writeFileSync(FX+"/taranmis.pdf",await sp.save());
 const d=new docx.Document({sections:[{children:[
  new docx.Paragraph({text:"Dilekçe Örneği Başlığı",heading:docx.HeadingLevel.HEADING_1}),
  new docx.Paragraph({children:[new docx.TextRun("Sayın Müdürlüğüne, "),new docx.TextRun({text:"kalın kısım",bold:true}),new docx.TextRun(" ve ğüşıöç İĞÜŞÖÇ karakterleri.")]}),
  ...Array.from({length:40},(_, i)=>new docx.Paragraph("Paragraf "+(i+1)+": Öğrenci belgesi talebimin değerlendirilmesini saygılarımla arz ederim. Çalışma günü ve ışık.")),
  new docx.Table({rows:[["Ad","Şehir"],["Ömer","Ankara"],["Ayşe","İzmir"]].map(r=>new docx.TableRow({children:r.map(c=>new docx.TableCell({children:[new docx.Paragraph(c)]}))}))})
 ]}]});
 fs.writeFileSync(FX+"/dilekce.docx",await docx.Packer.toBuffer(d));
 const rows=[["Ürün","Şehir","Adet","Fiyat (₺)","Açıklama"]];for(let i=1;i<=120;i++)rows.push(["Ürün "+i,["İstanbul","Ankara","Muğla","Şırnak"][i%4],i*3,(i*12.5).toFixed(2),"Çağrı merkezi üzerinden sipariş "+i]);
 const wb=XLSX.utils.book_new();XLSX.utils.book_append_sheet(wb,XLSX.utils.aoa_to_sheet(rows),"Satışlar");
 const wide=[Array.from({length:22},(_,i)=>"Sütun "+(i+1))];for(let r=0;r<30;r++)wide.push(Array.from({length:22},(_,i)=>"değer "+r+"-"+i));
 XLSX.utils.book_append_sheet(wb,XLSX.utils.aoa_to_sheet(wide),"Geniş Tablo");
 XLSX.writeFile(wb,FX+"/satis.xlsx");
 fs.writeFileSync(FX+"/liste.csv","\ufeffAd;Soyad;Şehir\nÖmer;Ermiş;Ankara\nGül;Işık;Çorum\n");
 const cols=["#e85d4a","#4a90e2","#9be564","#ffb547","#8a5cf6","#1abc9c"];
 for(let i=0;i<6;i++){const w=[1600,1200,900,2000,1000,1500][i],h=[1200,1600,900,1000,1500,1500][i];
  await sharp({create:{width:w,height:h,channels:3,background:cols[i]}}).composite([{input:Buffer.from(`<svg width="${w}" height="${h}"><text x="50%" y="50%" font-size="${Math.round(h/4)}" text-anchor="middle" fill="white" font-family="Arial">${i+1}</text></svg>`)}]).jpeg().toFile(FX+`/foto${i+1}.jpg`);}
 console.log("ok",fs.readdirSync(FX));
})();

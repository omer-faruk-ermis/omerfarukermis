const fs=require('fs');
const add={
'resim-kucultme.mjs':['<h3>Gizlilik: fotoğrafların yüklenmez</h3>',`<h3>Telefonda fotoğraf küçültme</h3>
          <p>Araç Android ve iPhone tarayıcılarında da çalışır. <b>Fotoğraf seç</b>'e dokununca galeri açılır; birden fazla fotoğrafı aynı anda seçebilirsin. Küçültülen dosyalar İndirilenler klasörüne kaydedilir. iPhone'da tek fotoğrafı galeriye almak için indirilen dosyayı açıp paylaş menüsünden <b>Resmi Kaydet</b>'e dokun. iPhone fotoğrafları HEIC formatındaysa önce JPG'ye çevirmen gerekir; Ayarlar'da "En Uyumlu" formatı seçiliyse fotoğraflar zaten JPG'dir.</p>
          <h3>Gizlilik: fotoğrafların yüklenmez</h3>`],
'resim-boyutlandirma.mjs':['<h3>Gizlilik</h3>',`<h3>Piksel, santimetre ve DPI ilişkisi</h3>
          <p>Ekranda yalnız piksel önemlidir; santimetre, baskıda anlam kazanır. Dönüşüm basit: <code>piksel = cm ÷ 2,54 × DPI</code>. Örneğin 10 × 15 cm fotoğraf baskısı için 300 DPI'da 1181 × 1772 piksel gerekir. Fotoğrafçılar ve matbaalar genellikle 300 DPI ister; ofis yazıcısında 150-200 DPI da iyi sonuç verir. Elindeki resmin pikseli yetmiyorsa büyütmek yerine baskı ölçüsünü küçültmek daha net sonuç verir.</p>
          <h3>Gizlilik</h3>`]};
for(const [f,[a,b]] of Object.entries(add)){let s=fs.readFileSync(f,'utf8');if(!s.includes(a))console.log('YOK',f);s=s.replace(a,()=>b);fs.writeFileSync(f,s);}

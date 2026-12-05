const fs=require('fs');
const add={
'heic-to-jpg.mjs':['<h3>Bilmen gerekenler</h3>',`<h3>Windows'ta HEIC açmanın diğer yolları</h3>
          <p>Windows 10 ve 11'de Microsoft Store'dan "HEIF Görüntü Uzantıları" ile "HEVC Video Uzantıları" kurulursa Fotoğraflar uygulaması HEIC dosyalarını açabilir; ancak HEVC uzantısı bazı bilgisayarlarda ücretlidir ve dosyayı JPG'ye dönüştürmez. Bir forma yükleyecek, e-postayla gönderecek ya da baskıya verecek olsan da yine JPG gerekir. Bu sayfa kurulum istemeden, ücretsiz ve tarayıcıdan aynı işi görür.</p>
          <h3>Bilmen gerekenler</h3>`],
'jpg-to-png.mjs':['<h3>Gizlilik</h3>',`<h3>Telefonda kullanım</h3>
          <p>Araç Android ve iPhone tarayıcılarında da çalışır. <b>JPG seç</b>'e dokunduğunda galeri açılır; birden fazla fotoğrafı aynı anda işaretleyebilirsin. Dönüşen PNG'ler İndirilenler klasörüne kaydedilir. iPhone'da birden fazla dosya ZIP olarak iner; Dosyalar uygulamasında ZIP'e dokununca klasör olarak açılır. Telefonda çok büyük fotoğrafları (48 MP ve üzeri) PNG yapmak birkaç saniye sürebilir, çünkü her piksel kayıpsız saklanır.</p>
          <h3>Gizlilik</h3>`],
'png-to-jpg.mjs':['<h3>Dosyaların güvende</h3>',`<h3>Ekran görüntülerini JPG yapmak</h3>
          <p>Windows'ta <span class="kbd">Win</span>+<span class="kbd">Shift</span>+<span class="kbd">S</span> ile aldığın ekran görüntüsü panoya PNG olarak kopyalanır. Bu sayfayı açıp <span class="kbd">Ctrl</span>+<span class="kbd">V</span> yaparsan görüntü listeye eklenir, <b>Çevir</b> ile JPG olarak iner; ayrıca dosya kaydetmene gerek kalmaz. Yazı içeren ekran görüntülerinde kaliteyi %90'ın üzerinde tutmak harflerin etrafındaki bulanıklığı önler.</p>
          <h3>Dosyaların güvende</h3>`],
'webp-to-jpg.mjs':['<h3>Dosyalar nerede işleniyor?</h3>',`<h3>WebP'yi hiç indirmemek mümkün mü?</h3>
          <p>Bazı tarayıcı eklentileri resmi doğrudan JPG olarak kaydetmeyi sağlar, ama her bilgisayara eklenti kurmak pratik değil. Ayrıca site WebP'den başka format sunmuyorsa eklenti de arka planda aynı dönüşümü yapar. En kısa yol, WebP'yi indirip bu sayfaya bırakmaktır; toplu çeviri sayesinde bir ürün sayfasındaki tüm görselleri tek seferde JPG yapabilirsin.</p>
          <h3>Dosyalar nerede işleniyor?</h3>`]};
for(const [f,[a,b]] of Object.entries(add)){let s=fs.readFileSync(f,'utf8');if(!s.includes(a))console.log('YOK',f);s=s.replace(a,()=>b);fs.writeFileSync(f,s);}

const fs=require("fs");
function ins(file,marker,add){let s=fs.readFileSync(file,"utf8");if(!s.includes(marker))throw file+" marker";s=s.replace(marker,add+marker);fs.writeFileSync(file,s);}
ins("p-word-to-pdf.cjs","<h3>Sık karşılaşılan durumlar</h3>",`<h3>Önizleme neden önemli?</h3>
          <p>PDF'ye geçmeden önce belgen sayfada A4 görünümünde gösterilir. Yazı boyutunu 10, 11 ya da 12 punto yapabilir, kenar boşluğunu daraltıp genişletebilirsin. Geniş tablolar dikey sayfaya sığmıyorsa <b>Yatay</b> yönü seç; tablonun tamamı tek satırda görünür. Önizlemede bir şey eksikse, örneğin bir metin kutusundaki yazı görünmüyorsa, bu yazıyı Word'de normal paragrafa taşıyıp dosyayı yeniden seçmek en kısa çözümdür. Resimler belgenin içine gömülü olduğu sürece PDF'de de yer alır.</p>
          `);
ins("p-excel-to-pdf.cjs","<h3>CSV dosyaları</h3>",`<h3>Birden fazla çalışma sayfası</h3>
          <p>Dosyada Ocak, Şubat, Mart gibi ayrı sayfalar varsa <b>Çalışma sayfası</b> listesinden birini seçebilir ya da <b>Tüm sayfalar</b> ile hepsini tek PDF'de toplayabilirsin. Her çalışma sayfası yeni bir PDF sayfasından başlar ve üstünde adı yazar; böylece çıktıda hangi tablonun hangi aya ait olduğu karışmaz. Boş sayfalar atlanır, tablonun sonundaki boş satır ve sütunlar da otomatik temizlenir.</p>
          `);
ins("p-resim-kirpma.cjs","<h3>Döndürme ve aynalama</h3>",`<h3>Kırpma ile küçültme arasındaki fark</h3>
          <p>Kırpma resmin bir bölümünü keser, kalan kısmın çözünürlüğünü değiştirmez. Küçültme ise resmin tamamını korur, piksel sayısını ya da dosya boyutunu azaltır. Bir başvuru formu "en az 600 × 800 piksel, en fazla 500 KB" istiyorsa önce burada doğru oranda kırp, ardından dosya boyutunu küçült. Kırptığın alan istenen ölçüden küçükse fotoğrafı büyütmek netliği artırmaz; daha yakından ve daha iyi ışıkta yeniden çekmek en iyi sonucu verir.</p>
          `);
ins("p-fotograf-birlestirme.cjs","<h3>Instagram ve WhatsApp için ipuçları</h3>",`<h3>Sıralama ve fotoğraf ekleme</h3>
          <p>Fotoğrafları seçtiğin sırayla eklenir. Sırayı değiştirmek için küçük resmi tutup sürükle ya da altındaki ‹ › düğmelerini kullan; ızgarada fotoğraflar soldan sağa, yukarıdan aşağıya dizilir. Sonradan fotoğraf eklemek için üstteki <b>+ Fotoğraf ekle</b> alanına dokun; yanlış seçtiğin fotoğrafı × ile kaldırabilirsin. Izgarada son satır eksik kalırsa, örneğin 5 fotoğrafta, son satırdaki fotoğraflar ortalanır.</p>
          `);

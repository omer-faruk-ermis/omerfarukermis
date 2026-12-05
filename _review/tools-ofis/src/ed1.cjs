const fs=require("fs");const p="p-pdf-to-word.cjs";let s=fs.readFileSync(p,"utf8");
s=s.replace("Paragraf olarak birleştir (önerilen)","Paragrafa birleştir").replace(">Her satır ayrı paragraf<",">Her satır ayrı<").replace(">Her sayfa yeni Word sayfası<",">Her sayfa ayrı<");
const add=`<h3>Hangi PDF'ler iyi çevrilir?</h3>
          <table>
            <tr><th>PDF türü</th><th>Beklenen sonuç</th></tr>
            <tr><td>Word'den "PDF olarak kaydet" ile oluşmuş belge</td><td>Çok iyi: paragraflar ve başlıklar temiz gelir</td></tr>
            <tr><td>e-Devlet, banka, fatura çıktısı</td><td>İyi: metin doğru, tablolar düz metin olur</td></tr>
            <tr><td>Akademik makale, iki sütunlu sayfa</td><td>Orta: sütun sırası yer yer karışabilir</td></tr>
            <tr><td>Taranmış belge, fotoğraftan PDF</td><td>Metin çıkmaz, araç seni uyarır</td></tr>
          </table>
          <p>Dönüştürme sırasında araç her satırın yazı boyutunu ve satırlar arasındaki boşluğu ölçer. Satır aralığı normalden belirgin şekilde büyükse yeni paragraf başlar; gövde metninden en az yüzde 18 büyük, kısa satırlar başlık sayılır. Bu sayede Word'de "Başlık 1" ve "Başlık 2" stillerini hazır bulursun ve içindekiler tablosunu tek tıkla oluşturabilirsin. Çıktıdaki sayfa boyutu A4, kenar boşlukları 2 cm'dir.</p>
          `;
s=s.replace("<p>Ters yönde çalışman",add+"<p>Ters yönde çalışman");fs.writeFileSync(p,s);

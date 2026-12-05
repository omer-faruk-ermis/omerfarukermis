// desc / ogDesc / SSS satırlarında "siz" hitabını "sen"e çevirir (sözlük tabanlı), sonra kalanları listeler.
const fs = require("fs"), path = require("path");
const MAP = [
  // emir kipleri
  ["seçin", "seç"], ["Seçin", "Seç"], ["girin", "gir"], ["yazın", "yaz"], ["işaretleyin", "işaretle"], ["tıklayın", "tıkla"], ["kullanın", "kullan"],
  ["bırakın", "bırak"], ["basın", "bas"], ["çevirin", "çevir"], ["dönüştürün", "dönüştür"], ["küçültün", "küçült"], ["birleştirin", "birleştir"],
  ["indirin", "indir"], ["oluşturun", "oluştur"], ["döndürün", "döndür"], ["bölün", "böl"], ["çıkarın", "çıkar"], ["yapın", "yap"], ["deneyin", "dene"],
  ["kaldırın", "kaldır"], ["silin", "sil"], ["okutun", "okut"], ["ekleyin", "ekle"], ["öğrenin", "öğren"], ["boyutlandırın", "boyutlandır"], ["yükleyin", "yükle"],
  ["ayarlayın", "ayarla"], ["sıralayın", "sırala"], ["görün", "gör"], ["sıkıştırın", "sıkıştır"],
  // -ebilirsiniz
  ["abilirsiniz", "abilirsin"], ["ebilirsiniz", "ebilirsin"],
  // iyelik
  ["dosyalarınız", "dosyaların"], ["dosyanız", "dosyan"], ["Dosyanız", "Dosyan"], ["Dosyalarınız", "Dosyaların"], ["cihazınız", "cihazın"], ["tarayıcınız", "tarayıcın"],
  ["fotoğraflarınız", "fotoğrafların"], ["Fotoğraflarınız", "Fotoğrafların"], ["fotoğrafınız", "fotoğrafın"], ["resimlerinizi", "resimlerini"], ["resimleriniz", "resimlerin"],
  ["istediğiniz", "istediğin"], ["seçtiğiniz", "seçtiğin"], ["biliyorsanız", "biliyorsan"], ["isterseniz", "istersen"], ["kapatsanız", "kapatsan"],
  ["kapattığınızda", "kapattığında"], ["çevirmeniz", "çevirmen"], ["kaldırmanız", "kaldırman"], ["gerekirse", "gerekirse"], ["ideal kilonuzu", "ideal kilonu"],
  ["PNG'lerinizi", "PNG'lerini"], ["boyunuz", "boyun"], ["kendiniz", "kendin"], ["Şifreniz", "Şifren"], ["şifreniz", "şifren"],
  ["sayfalarınızı", "sayfalarını"], ["sayfalarını", "sayfalarını"], ["PDF'lerinizi", "PDF'lerini"], ["belgeleriniz", "belgelerin"], ["içeriğiniz", "içeriğin"],
  ["kullanabilirsiniz", "kullanabilirsin"], ["gerekir", "gerekir"],
];
const files = process.argv.slice(2);
for (const f of files) {
  let lines = fs.readFileSync(f, "utf8").split("\n"), n = 0;
  lines = lines.map((l) => {
    if (!/^\s*(desc|ogDesc):|^\s{4}\["/.test(l)) return l;
    let o = l;
    for (const [a, b] of MAP) o = o.split(a).join(b);
    if (o !== l) n++;
    return o;
  });
  fs.writeFileSync(f, lines.join("\n"));
  const left = lines.filter((l) => /^\s*(desc|ogDesc):|^\s{4}\["/.test(l) && /(ınız|iniz|unuz|ünüz|sınız|siniz|[^ ]+(?:ın|in|un|ün)\b[.,;])/.test(l));
  console.log(path.basename(f), n, "satır değişti");
  left.forEach((l) => console.log("   ? " + l.trim().slice(0, 220)));
}

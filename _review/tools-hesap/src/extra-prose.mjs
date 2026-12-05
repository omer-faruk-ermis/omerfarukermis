/* Sayfa metinlerini 400+ kelimeye tamamlayan ek bölümler. gen.mjs, son iç-link paragrafından önce ekler. */
export default {
  "brut-net-maas-hesaplama": `
          <h3>Nasıl kullanılır?</h3>
          <ol>
            <li>Yönü seç: elindeki rakam bordrodaki brütse "Brütten nete", hesabına yatan paraysa "Netten brüte".</li>
            <li>Tutarı yaz. 45.000 ya da 45.000,50 gibi Türkçe biçimde girebilirsin.</li>
            <li>İşverensen ya da işveren maliyetini merak ediyorsan teşvik türünü seç.</li>
            <li>Yıl içinde zam aldıysan zam ayını ve yeni tutarı ekle; tablo o aydan itibaren yeni rakamla devam eder.</li>
            <li>12 aylık tabloyu CSV olarak indirip Excel'de açabilir, "Paylaşım linki" ile aynı hesabı başkasına gönderebilirsin.</li>
          </ol>`,
  "kidem-tazminati-hesaplama": `
          <h3>Giydirilmiş ücrete neler girer?</h3>
          <p>Kıdem hesabında yalnız çıplak brüt maaş değil, işçiye düzenli olarak sağlanan para ve parayla ölçülebilen menfaatler de dikkate alınır: yemek kartı ya da nakit yemek yardımı, yol parası, düzenli prim, yakacak yardımı ve yıllık ikramiyenin 12'de biri gibi. Fazla mesai ücreti ve arızi ödemeler dahil edilmez. Bordronda bu kalemlerin aylık tutarını toplayıp "düzenli yan ödemeler" alanına yazarsan araç giydirilmiş ücreti kendisi bulur.</p>`,
  "ihbar-tazminati-hesaplama": `
          <h3>Nasıl kullanılır?</h3>
          <ol>
            <li>İşe giriş tarihini ve fesih bildiriminin yapıldığı tarihi seç.</li>
            <li>Son brüt ücretini, varsa düzenli yan ödemelerin aylık toplamını yaz.</li>
            <li>Gelir vergisi dilimini seç. Yılın ilk aylarındaysan büyük ihtimalle %15, yılın sonlarında ve yüksek maaşta %20 veya %27 dilimindesin.</li>
            <li>Sonuç kutusu ihbar süresini, brüt ve net tutarı gösterir. "Sonucu kopyala" ile İK birimine gönderebilirsin.</li>
          </ol>`,
  "issizlik-maasi-hesaplama": `
          <h3>Nasıl kullanılır?</h3>
          <ol>
            <li>Bordrolarından son dört ayın prime esas brüt kazancını yaz. Hepsi aynıysa yalnız ilk kutu yeterli.</li>
            <li>e-Devlet'teki hizmet dökümünden son üç yıldaki prim gün sayını bul ve gir.</li>
            <li>Son 120 gün aralıksız çalıştıysan kutuyu işaretli bırak.</li>
            <li>Sonuç kutusu aylık net ödeneği, kaç ay alacağını ve toplam tutarı gösterir.</li>
          </ol>
          <p>Ödenek her ayın sonunda PTT üzerinden ödenir ve bu süre boyunca genel sağlık sigortası primin İŞKUR tarafından yatırılır. Yeni bir işe girdiğin gün ödeme kesilir.</p>`,
  "kira-artis-hesaplama": `
          <h3>Nasıl kullanılır?</h3>
          <ol>
            <li>Şu an ödediğin aylık kirayı yaz.</li>
            <li>Kira sözleşmenin yenilendiği ayı seç. Liste, en güncel aydan geriye doğru sıralıdır; yanında o ayın üst sınırı yazar.</li>
            <li>Ev sahibinle farklı bir oranda anlaştıysan "Oranı elle gir" alanını kullan.</li>
            <li>Sonuç kutusunda yeni kira, aylık ve yıllık fark görünür. Tablodan başka bir aya tıklayarak karşılaştırma yapabilirsin.</li>
          </ol>
          <p>Ev sahibine ileteceğin artış hesabını "Paylaşım linki" ile gönderebilirsin; bağlantıyı açan kişi aynı tutarı ve oranı görür.</p>`,
  "kredi-hesaplama": `
          <h3>Nasıl kullanılır?</h3>
          <ol>
            <li>Kredi türünü seç; KKDF ve BSMV alanları türüne göre dolar.</li>
            <li>Çekmek istediğin tutarı, vadeyi (ay) ve bankanın verdiği aylık faiz oranını yaz.</li>
            <li>Sonuç kutusunda aylık taksit, toplam geri ödeme ve toplam maliyet görünür; altta ay ay ödeme planı listelenir.</li>
            <li>Farklı bankaların tekliflerini karşılaştırmak için faiz oranını değiştirip toplam geri ödemeye bak.</li>
          </ol>`,
  "tapu-harci-hesaplama": `
          <h3>Nasıl kullanılır?</h3>
          <ol>
            <li>Tapuda beyan edilecek satış bedelini yaz.</li>
            <li>Belediyeden öğrendiğin emlak vergi değerini ekle. Bedel bu değerin altındaysa araç harcı emlak vergi değerinden hesaplar.</li>
            <li>Biliyorsan döner sermaye bedelini gir.</li>
            <li>Harcı kimin ödeyeceğini seç; sonuçta alıcının ve satıcının cebinden çıkacak tutar ayrı ayrı görünür.</li>
          </ol>
          <p>Harç, tapu randevusundan önce Web Tapu ya da banka üzerinden ödenir; ödeme yapılmadan devir işlemi tamamlanmaz.</p>`,
  "yillik-izin-hesaplama": `
          <h3>Nasıl kullanılır?</h3>
          <ol>
            <li>Aynı işverende işe başladığın tarihi gir. Aynı işverene ait farklı işyerlerinde geçen süreler birleştirilir.</li>
            <li>Hesap tarihi varsayılan olarak bugündür; ileri bir tarih seçerek o güne kadar kaç gün hak edeceğini görebilirsin.</li>
            <li>Doğum tarihini eklersen 18 yaş ve altı ile 50 yaş ve üstü kuralı otomatik uygulanır.</li>
          </ol>`,
  "kdv-hesaplama": `
          <h3>KDV tevkifatı ve istisnalar</h3>
          <p>Bazı hizmetlerde (temizlik, güvenlik, yapım işleri gibi) alıcı, hesaplanan KDV'nin bir kısmını satıcıya ödemeyip doğrudan vergi dairesine yatırır; buna tevkifat denir. Örneğin 5/10 tevkifatlı 10.000 TL + %20 KDV'lik faturada KDV 2.000 TL'dir, bunun 1.000 TL'si alıcı tarafından beyan edilir. Bu araç toplam KDV'yi hesaplar; tevkifat oranını ayrıca uygulaman gerekir. İhracat ve bazı teslimler ise KDV'den istisnadır.</p>`,
  "not-ortalamasi-hesaplama": `
          <h3>AKTS ile hesap</h3>
          <p>Bazı üniversiteler ortalamayı ulusal kredi yerine AKTS (Avrupa Kredi Transfer Sistemi) üzerinden hesaplar. Yöntem aynıdır; yalnız kredi sütununa dersin AKTS değerini yazarsın. Transkriptinde iki sütun da varsa hangisinin kullanıldığını öğrenci işlerinden öğren; sonuç birkaç yüzde puan değişebilir.</p>`,
  "vize-final-hesaplama": `
          <h3>Nasıl kullanılır?</h3>
          <ol>
            <li>Vize notunu ve dersin vize yüzdesini yaz (ör. 40). Final yüzdesi otomatik hesaplanır.</li>
            <li>Okulunun geçme notunu ve varsa final barajını gir.</li>
            <li>Final notunu boş bırakırsan gereken en düşük notu, yazarsan dönem sonu ortalamanı görürsün.</li>
          </ol>`,
  "vucut-kitle-indeksi-hesaplama": `
          <h3>Yüksek veya düşük VKİ ne anlama gelir?</h3>
          <p>VKİ 25'in üzerine çıktıkça tip 2 diyabet, yüksek tansiyon, kalp-damar hastalıkları ve uyku apnesi riski artar. 30 ve üzeri obezite olarak tanımlanır ve tedavi gerektiren bir sağlık sorunu kabul edilir. 18,5'in altı ise beslenme yetersizliği, kemik erimesi ve bağışıklık zayıflığıyla ilişkilidir. Her iki uçta da kişisel değerlendirme için aile hekimine başvurmak iyi bir başlangıçtır.</p>`,
  "ideal-kilo-hesaplama": `
          <h3>Nasıl kullanılır?</h3>
          <ol>
            <li>Cinsiyetini seç; formüllerin katsayıları kadın ve erkekte farklıdır.</li>
            <li>Boyunu santimetre olarak yaz.</li>
            <li>İstersen şu anki kilonu ekle; araç formül ortalamasıyla farkını ve sağlıklı aralıkta olup olmadığını söyler.</li>
          </ol>`,
  "gebelik-hesaplama": "",
  "yas-hesaplama": `
          <h3>Nasıl kullanılır?</h3>
          <ol>
            <li>Doğum tarihini takvimden seç ya da gün.ay.yıl olarak yaz.</li>
            <li>Bugünkü yaşını görmek için ikinci alanı olduğu gibi bırak; belirli bir tarihteki yaşın için o tarihi seç.</li>
            <li>Sonucu "Sonucu kopyala" ile paylaşabilir, "Paylaşım linki" ile aynı hesabı başkasına gönderebilirsin.</li>
          </ol>`,
  "gun-hesaplama": "",
  "yuzde-hesaplama": `
          <h3>Yüzde puan ile yüzde farkı</h3>
          <p>Faiz %40'tan %45'e çıktığında artış "5 yüzde puan"dır; oransal olarak ise (45 − 40) / 40 = %12,5'lik bir artıştır. Haberlerde ve kredi tekliflerinde bu ikisi sık karıştırılır. Oranların farkını konuşurken "puan", oranın kendi içindeki değişimini konuşurken "yüzde" demek doğrudur.</p>`
};

/* İkinci ek: kısa "bilmen gerekenler" bölümleri */
export const EXTRA2 = {
  "gebelik-hesaplama": `
          <h3>Hafta hesabında sık karışan noktalar</h3>
          <p>"20 haftalık" ile "20. haftada" aynı şey değildir. 20 hafta 3 günlük bir gebelik, 21. haftanın içindedir. Doktor raporlarında genellikle "20+3" şeklinde tamamlanan hafta ve gün yazılır; hesaplayıcının büyük rakamı da bu biçimi kullanır. Ay hesabı ise yaklaşıktır: 40 hafta dokuz takvim ayından biraz fazladır, bu yüzden "kaç aylık hamileyim" sorusunun cevabı haftaya göre bir ay oynayabilir.</p>`,
  "gun-hesaplama": `
          <h3>Ay farkı neden gün sayısıyla örtüşmez?</h3>
          <p>Aylar 28 ile 31 gün arasında değiştiği için "2 ay" her zaman 60 gün değildir. 31 Ocak'a bir ay eklendiğinde Şubat'ın son gününe gidilir. Araç ay farkını takvime göre (yıl, ay, gün olarak) ayrıca gösterir; sözleşmelerde "ay" geçiyorsa bu satırı, "gün" geçiyorsa toplam gün sayısını esas almak gerekir.</p>`,
  "tapu-harci-hesaplama": `
          <h3>Harç dışında vergi doğar mı?</h3>
          <p>Konutu alış tarihinden itibaren 5 yıl dolmadan kârla satarsan, satıcı tarafında değer artış kazancı vergisi gündeme gelebilir; 2026 için belirlenen istisna tutarının üzerindeki kazanç gelir vergisi beyannamesiyle beyan edilir. Alıcı ise tapu harcından sonra her yıl belediyeye emlak vergisi öder. İkinci el konut satışında KDV yoktur; müteahhitten ilk satışta ise net alan ve arsa değerine göre KDV uygulanır.</p>`,
  "vucut-kitle-indeksi-hesaplama": `
          <h3>Örnek hesaplar</h3>
          <p>1,60 m ve 58 kg: 58 / 2,56 = 22,7 (normal). 1,82 m ve 95 kg: 95 / 3,3124 = 28,7 (fazla kilolu). 1,68 m ve 50 kg: 50 / 2,8224 = 17,7 (zayıf). Aynı kişinin 5 kg vermesi VKİ'yi boyuna göre yaklaşık 1,5–2 puan düşürür; hesaplayıcıda kiloyu değiştirerek hedefini deneyebilirsin. Ölçümü sabah, aç karnına ve aynı tartıyla yapmak sonuçları karşılaştırılabilir kılar; gün içindeki 1–2 kg'lık oynamalar su ve besinden kaynaklanır, gerçek kilo değişimi değildir.</p>`,
  "yas-hesaplama": `
          <h3>Resmî işlemlerde yaş nasıl kabul edilir?</h3>
          <p>Türk hukukunda yaş, doğum gününün başlangıcıyla dolmuş sayılır. Örneğin 18 yaşını doldurma şartı olan bir başvuruda doğum gününde başvuru yapılabilir. Nüfus kaydında yalnız doğum yılı varsa (gün ve ay bilinmiyorsa), doğum tarihi o yılın 1 Temmuz'u kabul edilir. Emeklilik gibi hesaplarda SGK kayıtlarındaki tarih esas alınır.</p>`,
  "ideal-kilo-hesaplama": `
          <h3>Uzun ve kısa boylarda farklar</h3>
          <p>180 cm'lik bir erkek için Devine 75,0 kg, Robinson 72,7 kg, Miller 71,5 kg ve Hamwi 77,3 kg verir; ortalama 74,1 kg'dır ve sağlıklı aralık 59,9–80,7 kg'dır. Boy uzadıkça Hamwi ve Devine diğerlerinden hızlı artar. Bu yüzden 190 cm üzerindeki kişilerde formüller arasındaki fark 8–10 kg'a çıkabilir; böyle durumlarda sağlıklı VKİ aralığı daha anlamlı bir hedeftir. 155 cm altındaki kadınlarda ise formüller gerçekçi olmayan düşük sonuçlar verebilir; aynı nedenle burada da VKİ aralığına bakmak daha doğrudur. Hedef kilonu belirlerken bel çevresi ve vücut yağ oranı da hesaba katılmalıdır.</p>`,
  "ihbar-tazminati-hesaplama": `
          <h3>İhbar süresine uymamanın işçiye etkisi</h3>
          <p>İstifa eden işçi de ihbar süresine uymak zorundadır. Örneğin 2 yıldır çalışan biri 6 haftalık bildirim vermeden işi bırakırsa, işveren 6 haftalık ücret tutarını işçiden talep edebilir ve çoğu zaman son maaştan ya da diğer alacaklardan mahsup eder. Haklı nedenle (maaşın ödenmemesi, sağlık sebepleri gibi) yapılan fesihlerde bu yükümlülük yoktur.</p>`,
  "issizlik-maasi-hesaplama": `
          <h3>Ödenek sırasında dikkat edilecekler</h3>
          <p>İşsizlik ödeneği alırken İŞKUR'un önerdiği uygun bir işi geçerli neden olmadan reddedersen ya da kursa katılmazsan ödenek kesilebilir. Kayıt dışı çalıştığın tespit edilirse aldığın tutarlar faiziyle geri istenir. Ödeneği tamamen bitirmeden yeni bir işe girer ve oradan da çıkarsan, kalan hakkını belirli şartlarla devam ettirebilirsin.</p>`,
  "kira-artis-hesaplama": `
          <h3>Bir örnekle oranın geçmişi</h3>
          <p>2025 Ocak'ında yenilenen bir sözleşmede tavan %58,51 civarındaydı; 2026 sonunda ise %31 seviyesine geriledi. Yani aynı 20.000 TL'lik kira, 2025 başında 31.700 TL'ye kadar artırılabilirken bugün en fazla yaklaşık 26.300 TL'ye çıkabiliyor. Yenileme ayın geldiğinde tabloyu bir kez daha kontrol et; oranlar her ay değişiyor.</p>`,
  "kredi-hesaplama": `
          <h3>Vade uzadıkça ne değişir?</h3>
          <p>Aynı 200.000 TL'lik ihtiyaç kredisi %3,29 faizle 12 ay vadede yaklaşık 21.654 TL taksit ve 259.852 TL geri ödeme demektir; 24 ayda taksit 13.492 TL'ye düşer ama toplam geri ödeme 323.808 TL'ye çıkar. Daha düşük taksit, daha yüksek toplam maliyet anlamına gelir. Bütçeni zorlamayacak en kısa vadeyi seçmek genellikle en ucuz yoldur.</p>`,
  "kdv-hesaplama": `
          <h3>Fiyat etiketlerinde KDV</h3>
          <p>Tüketiciye satılan ürünlerde etiket fiyatı KDV dahil yazılmak zorundadır; "+KDV" ifadesi genellikle şirketlere yönelik tekliflerde görülür. Bir teklifte "50.000 TL + KDV" yazıyorsa %20 oranla ödeyeceğin tutar 60.000 TL'dir. Serbest meslek makbuzunda ise KDV'nin yanında gelir vergisi stopajı da hesaplanır.</p>`,
  "not-ortalamasi-hesaplama": `
          <h3>Ortalama kaç olmalı?</h3>
          <p>Birçok üniversitede GANO 2,00'nin altına düşen öğrenci "sınamalı" duruma geçer, 3,00 ve üzeri onur, 3,50 ve üzeri yüksek onur öğrencisi sayılır. Çift ana dal ve yan dal başvuruları genellikle 3,00, Erasmus başvuruları ise lisans için 2,20 ortalama ister. Lisede ise ortalama, YKS'deki OBP (ortaöğretim başarı puanı) hesabına girer.</p>`,
  "vize-final-hesaplama": `
          <h3>Ödev ve quiz notları nasıl eklenir?</h3>
          <p>Ders değerlendirmesi %20 vize, %20 ödev, %60 final gibiyse vize alanına vize ve ödevin ağırlıklı ortalamasını, vize yüzdesine de toplam payı (%40) yaz. Örneğin vize 50, ödev 90 ise (50 × 20 + 90 × 20) / 40 = 70 girersin. Böylece formül aynı kalır ve gereken final doğru çıkar.</p>`,
  "yillik-izin-hesaplama": `
          <h3>Kullanılmayan izin ücreti</h3>
          <p>İş sözleşmesi hangi nedenle biterse bitsin, kullanılmamış yıllık izin günlerinin ücreti son brüt ücretten ödenir. Günlük ücret, aylık brütün 30'a bölünmesiyle bulunur: 45.000 TL brüt ve 12 gün kullanılmamış izin için 18.000 TL brüt ödeme yapılır. Bu tutardan gelir vergisi ve damga vergisi kesilir.</p>`
};

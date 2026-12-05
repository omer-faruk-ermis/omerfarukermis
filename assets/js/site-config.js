/* Site geneli ayarlar. Tek yerden değişir, tüm sayfalar okur.
   GA4 / AdSense kimliklerini buraya yazınca otomatik devreye girer. */
window.SITE = {
  name: "Ömer Faruk Ermiş",
  url: "https://www.omerfarukermis.com",
  email: "omerfarukermis171@gmail.com",
  phone: "+90 553 584 62 63",
  wa: "905535846263",
  socials: {
    youtube: "https://www.youtube.com/@ermisfaruk",
    instagram: "https://www.instagram.com/labfaruk",
    threads: "https://www.threads.com/@labfaruk",
    tiktok: "https://www.tiktok.com/@omerfarukermis",
    github: "https://github.com/omer-faruk-ermis"
  },
  /* Google Analytics 4 ölçüm kimliği, ör. "G-ABC123XYZ". Boşsa hiçbir şey yüklenmez. */
  ga4: "",
  /* Google AdSense yayıncı kimliği, ör. "ca-pub-1234567890123456".
     Doluysa reklam alanlarının bir kısmı AdSense'e, kalanı kendi reklamlarına gider. */
  adsenseClient: "",
  adsenseSlots: { banner: "", card: "" },
  /* AdSense açıkken kendi reklamlarının gösterilme oranı (0-1) */
  houseAdShare: 0.5
};

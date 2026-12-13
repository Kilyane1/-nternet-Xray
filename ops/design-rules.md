# Tasarım kuralları (demo siteler)

Her demo site bu kurallara göre yapılır. Kaynak: Jay E (RoboNuggets), "25 Tricks to Level Up
Claude Design in 13 Mins" (https://youtu.be/_SVU3oC4JX8). Videonun dökümü bu ortamdan
alınamadı; aşağıdaki A bölümü videoyu özetleyen sayfalardan doğrulanabilen ipuçlarıdır
(25'in tamamı değil). B bölümü bu projede müşterinin geri bildirimiyle öğrenilen kurallardır.

## A. Videodan gelen kurallar (bizim statik HTML demolarımıza uyarlanmış)

### Kolay
1. **Önce tasarım sistemi.** Koda başlamadan demo klasörüne `DESIGN.md` yaz: 4–6 adlandırılmış renk
   (hex), iki font (başlık + metin), köşe yarıçapı, boşluk ölçeği, buton stili, yasaklar.
   Sayfa bu dosyadaki değerler dışına çıkmaz.
2. **Referans galerisi.** İşletmenin sektörü için 3 hazır tasarım sistemine bak
   (styles.referral.design galerisi erişilebiliyorsa) ve birini çıkış noktası seç; neden seçtiğini
   `DESIGN.md`'ye yaz. Varsayılan "AI görünümü" yerine gerçek bir sistemden başla.
3. **Fontu sen seç, varsayılanı bırakma.** Fontshare, Fontesk ya da FontJoy'dan bir başlık ve bir
   metin fontu seç ve adlarını `DESIGN.md`'ye yaz. Türkçe karakterleri (ı İ ş ğ ü ö ç) mutlaka
   destekleyen fontu seç; ekran görüntüsünde "Kıyı", "Kardeşler" gibi kelimeleri kontrol et.
4. **Metin rehberi.** Aynı sektörden 5 gerçek işletme/rakip sitesinin metnine bak; ton, cümle
   uzunluğu, fiiller ve yasak kelimeleri içeren kısa bir metin rehberini `DESIGN.md`'ye ekle.
   Rakiplerin metnini kopyalama, yalnızca üslubunu öğren.
5. **Önce küçük ekran.** Önce sadece hero (ilk ekran) yap, bir kez eleştir (ui-design-review:ui-review),
   düzelt; sonra sayfanın gerisine geç.

### Orta
6. **Sistemleri bilerek karıştır.** İki sistemi karıştıracaksan rolleri ayır (ör. birinden renk,
   ötekinden tipografi) ve bunu `DESIGN.md`'ye yaz; aynı iş için iki farklı stil kullanma.
7. **Bileşen kütüphanelerinden desen al.** 21st.dev, React Bits gibi kütüphanelerdeki kalıplara
   (kart, menü, form, kayan şerit) bak; statik HTML'de sade CSS ile yeniden yaz, React bağımlılığı
   ekleme.
8. **İkonlar SVG olsun.** Iconify / Lordicon tarzı çizgi ikonlar, satır içi SVG olarak; emoji ikon yok.
   Tek bir ikon ailesi, tek çizgi kalınlığı.

### İleri
9. **Apple İnsan Arayüzü Yönergeleri.** Dokunma hedefi en az 44×44 px, net hiyerarşi, tutarlı
   geri bildirim, okunur metin boyutu (gövde en az 16–17 px).
10. **Hareket tek ve anlamlı.** GSAP ya da CSS ile tek bir düzenli giriş anı ya da kaydırma anı;
    her bölüme ayrı fade-in ekleme. `prefers-reduced-motion` her zaman desteklenir.
11. **Videoyu grafiğe çevir.** Instagram/Reels için demo kaydı ya da konuşma dökümünden senkron
    hareketli grafik üretmek mümkün (motion-reel skill'i ile).

## B. Bu projede öğrenilenler (Eray'ın geri bildirimi)

12. **Kalite çıtası:** `products/2026-12-11/kiyi-site/` ve `products/2026-12-11-2/adali-site/`
    (2026-12-13 yeniden tasarımı). Yeni demo en az bu seviyede olmalı, ama palet/font/düzen farklı.
13. **Hazır kit logosu yok.** Logo, işletme adının seçilen fontla yazıldığı bir yazı logosu
    (ör. "**Kıyı** Restaurant"). İşletmenin gerçek logosunu kopyalama ya da uydurma.
14. **İlk ekran güçlü olmalı:** tam ekran fotoğraf + okunur karartma üstünde büyük başlık, ya da
    güçlü bir bölünmüş düzen; ana buton (Ara / Masa ayırt / Servis iste) ilk ekranda.
15. **Fotoğraf metinle uyuşmalı.** Fotoğraf neyi gösteriyorsa altındaki yazı onu söyler; aynı
    yemeğin/işin fotoğrafını üç kez kullanma. Temsili fotoğraflar Wikimedia Commons'tan, credits
    sayfasıyla.
16. **Sektöre özgü bir parça olsun:** restoranda basılı menü kartı, ustada hizmet kartları + adım
    adım süreç, emlakta ilan kartları gibi. Her demoda bir akılda kalan öğe.
17. **Mobilde sabit alt çubuk:** Ara + ana eylem, 50 px yükseklikte.
18. **Düzenli altbilgi, dev isim YOK** (Eray geri bildirimi, 2026-12-13: ekranı kaplayan dev ad kötü
    görünüyor, harf kuyrukları çizgiye taşıyor). Normal boyutta yazı logo + tek cümle tanım, yanında
    Adres / Saatler / İletişim sütunları (masaüstünde 4 sütun, telefonda alt alta), en altta tek satırda
    "Eray Öztürk'ün sizin için hazırladığı örnek tasarım. Fotoğraflar temsilidir…" notu ve fotoğraf
    kaynakları bağlantısı, ikisi aynı hizada.
19. **Uydurma yok:** fiyat, yorum, puan, yıl, ödül uydurma. Emin olmadığın hizmet ayrıntısını raporda
    "işletmeye sorulacak" diye işaretle.
20. **Kontrol:** 375 / 768 / 1440 genişlikte ekran görüntüsü al, ui-design-review:ui-review ile incele,
    en önemli 3 sorunu düzelt, sonra formu (WhatsApp mesajı) ve tel: linklerini test et.

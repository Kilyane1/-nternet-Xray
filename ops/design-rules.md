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
    (ör. "**Kıyı** Restaurant"), isteğe bağlı olarak kural 21'e uyan bir amblemle. İşletmenin gerçek logosunu
    kopyalama ya da uydurma.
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
21. **Ucuz amblem yok** (Eray geri bildirimi, 2026-12-13: Ustalar, Arzum ve Beşir'deki adın yanındaki işaret
    "ucuz ve kötü" görünüyordu). taste-skill'in dağıttığı işaretler (`<span class="mark" data-mark="dots|arc|ring|
    petal|leaf|stack">`, `mark--initial` harf kutusu) ve tek basit geometrik şekil (daire, halka, yonca, yaprak,
    harf kutusu) hiçbir demoda kullanılmaz; deal ne verirse versin bu kural geçerlidir. Amblem koyacaksan şunların
    hepsi olmalı:
    - **İşletmeye özgü bir nesne:** o işin gerçek aleti ya da ürünü (fırında başak, kuaförde makas ya da fön
      makinesi, ustada anahtar, balıkçıda balık). Kimse görünce "bu herhangi bir site" dememeli.
    - **Bir çerçeve:** mühür (dolu daire + ince iç halka) ya da işe uyan bir biçim (salon aynası kemeri gibi);
      vurgu rengi zemin, nesne zeminin açık rengiyle. Çerçeve her demoda aynı olmasın.
    - **Kilit düzen:** amblem + ad (başlık fontu, 600) + altında küçük, aralıklı, büyük harf alt satır (metin
      fontu, vurgu rengi). Adın yanına gri ikinci kelime koyma.
    - **Boyut:** masaüstünde 34–36 px, telefonda 30–32 px yükseklik; 16 px favicon'da da nesne seçilmeli.
      Favicon aynı amblem olmalı (harfli kare favicon yok).
    - **Koyu zeminde:** altbilgi marka bandında renkler ters döner (çerçeve açık, nesne koyu).
    - **Kontrol:** 1440 ve 390 px ekran görüntüsünde üst çubukta ve altbilgide bak; nesne 16 px'te seçilmiyorsa
      sadeleştir. Örnekler: Ustalar (kiremit mühür, başak), Arzum (zeytin mühür, makas), Beşir (petrol ayna, fön).
    - `python3 ops/scripts/logo_check.py <site-klasörü>` FAIL veriyorsa demo yayına gitmez.
22. **Müşteri yorumları ve güven önde** (Eray geri bildirimi, 2026-12-13: "demolarda müşterilerimin yorumlarını
    öne çıkar", örnek: locamgayrimenkul.com ve mrdproje.com). Ziyaretçi ilk kaydırmada işletmeye neden
    güveneceğini görmeli. Örnek sitelerden yalnızca tasarım dili alınır; metin, logo, görsel kopyalanmaz.
    - **Güven bandı hero'nun hemen altında** (mrdproje "Rakamlarla MRD" düzeni): 3–4 gerçek sayı; Google/Yandex
      puanı (ör. 4,8 ★), yorum sayısı ve kaynağı ("Google'da 126 yorum"), açılış yılı / kaç yıldır hizmette,
      bir iş sayısı. Büyük rakam (başlık fontu, vurgu rengi), altında küçük etiket, aralarında ince ayırıcı;
      telefonda 2×2. Bilinmeyen sayı yazılmaz, bant 2 sayıyla da kurulabilir.
    - **Yorum bölümü sayfanın üst yarısında** (en geç 2. ya da 3. bölüm, hizmetlerden önce ya da hemen sonra):
      `<section id="yorumlar">`. Locam'daki gibi tek büyük yorum kartı + önceki/sonraki okları, ya da 3 kart:
      5 yıldız, iri tırnak işareti, 20–28 px alıntı, kişinin adı ve baş harfiyle soyadı ("Ayşe K."),
      kaynak ve tarih ("Google · Ekim 2026"). Bölüm başlığının üstünde küçük etiket satırı ("MÜŞTERİ YORUMLARI"),
      başlıkta tek vurgu renkli kelime.
    - **Yorumlar gerçek olur** (kural 19): işletmenin Google/Yandex sayfasından seçilmiş, kısaltılmış ama
      anlamı değiştirilmemiş 3–6 yorum; kaynak her kartta yazılır, Google profiline "Tüm yorumlar" bağlantısı
      eklenir. Yorum bulunamazsa uydurulmaz: bölüm "İşletmeye sorulacak: yorumlar" notuyla rapora yazılır ve
      demoda güven bandı tek başına kalır.
    - **Yüz fotoğrafı yok:** stok portre ya da yapay yüz konmaz; kişinin baş harfi vurgu rengi dairede durur.
      Yanına bir görsel gerekiyorsa işletmenin kendi mekân/ürün fotoğrafı kullanılır.
    - **Örnek sitelerden alınan diğer düzenler:** hero'da küçük etiket satırı + kalın büyük başlık (tek kelime
      vurgu renginde); birincil dolu buton (WhatsApp simgeli "Teklif / Randevu İsteyin") + ikincil çerçeveli
      buton; üst çubukta telefon hap butonu; sağ altta sabit WhatsApp butonu; numaralı adımlar ("01–04");
      sayfa sonunda telefon + WhatsApp iletişim şeridi. Kalite çıtası kural 12'deki demolar ve bu iki sitedir.
    - `python3 ops/scripts/review_check.py <site-klasörü>` FAIL veriyorsa demo yayına gitmez.
23. **Efekt ve renk: canlı ama abartısız** (Eray geri bildirimi, 2026-12-13: "sitelere efekt ekle, renkli yap,
    çok fazla değil"). Soluk bej + tek koyu renk yetmez; site işin karakterini renkle ve küçük hareketlerle
    göstermeli.
    - **Renk:** zemin sıcak ve hafif renkli (saf gri/bej değil), bir ana vurgu (amblem rengi) + bir ikinci
      vurgu (işe uyan: fırında bal sarısı, balıkçıda deniz mavisi, kuaförde pudra pembe). En az bir bant
      vurgu renginde dolu zemin (güven bandı ya da sipariş bölümü), altbilgi koyu ama renkli (kakao, lacivert,
      zeytin; düz siyah değil). Sayfanın kendi stilinde 4'ten fazla doygun renk olmaz.
    - **Efektler** (hepsi küçük, hızlı, anlamlı):
      - Kaydırınca belirme: bölüm başlıkları, kartlar ve fotoğraflar 12–20 px aşağıdan, 400–600 ms, sırayla
        (kartlar arası 60–90 ms). İşaret: `data-reveal`.
      - Hero: fotoğraf açılışta 1,06'dan 1'e yavaş yakınlaşır (tek istisna: en çok 1,6 s); başlıkta tek vurgu
        kelime renkli.
      - Güven bandındaki sayılar görününce 0'dan gerçek değere sayar (`data-count`), son değer HTML'de yazılı
        durur (JS yoksa da doğru görünür).
      - Hover: kart 3–4 px yükselir + yumuşak gölge; fotoğraf çerçeve içinde 1,04 büyür; buton hafif kalkar.
      - Masaüstünde sağ altta sabit yuvarlak WhatsApp butonu (telefonda alt işlem çubuğu zaten var).
    - **Sınırlar:** yalnızca `transform` ve `opacity` canlandırılır; 700 ms'den uzun efekt, sürekli dönen/
      zıplayan öğe, paralaks, otomatik kayan slayt yok. `prefers-reduced-motion: reduce` olduğunda hiçbir şey
      hareket etmez, her şey baştan görünür. Efekt kodu küçük ve satır içi (kütüphane yok).
    - `python3 ops/scripts/effects_check.py <site-klasörü>` FAIL veriyorsa demo yayına gitmez.

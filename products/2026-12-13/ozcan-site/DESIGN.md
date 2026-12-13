# Özcan Pansiyon — tasarım sistemi (ops/design-rules.md kural 1'e göre)

## Çıkış noktası
- Tür: yer (place) — Karasu'da denize sıfır pansiyon. taste-skill kiti (system.css) üstüne kurulu.
- Referans sistemler (kural 2): styles.referral.design galerisine bu ortamdan erişilemedi. Bunun yerine
  taste-skill'in yer sayfası referansları (Daunt Books, Gail's, Fogo Island Inn tarzı: fotoğraf + düz renk + tek
  yazı anı) ve kit içindeki üç hazır yer sayfası (hero-place, in-page photo-chapters, footer-visit) incelendi.
  Seçilen: kitin "place" sistemi; renk ve font deste ile dağıtıldı (aşağıda), elle seçilmedi.
- Kıyas: kiyi-site (koyu deniz mavisi), adali-site (beton + turuncu), kiroglu-site (orman yeşili + güneş sarısı).
  Bu sayfa onlardan farklı: kireç badanası zemin, aşı boyası (okra) vurgu, klasik serif başlık, keskin köşeler.

## Renkler (deste: limewash-ochre — kireç badanalı duvar ve kum rengi, Karadeniz evlerinin aşı boyası)
| Ad | Hex | Rol |
|---|---|---|
| Kireç | #f4efe5 | sayfa zemini (--p-bg) |
| Kum | #e7dfcf | panel/ikinci zemin (--p-surface: konum paneli, form) |
| İs | #29251e | metin, çizgiler (--p-ink) |
| Taş | #675e51 | ikincil metin (--p-muted) |
| Aşı | #8c6418 | tek vurgu: ana buton, odak halkası (--p-accent / --p-action) |
| Koyu aşı | #6e4c10 | yalnızca kapanış bandı zemini (beyaz yazı 7:1'i geçsin diye) |

## Fontlar (deste: garamond — Google Fonts, Türkçe karakterli)
- Başlık: **EB Garamond** 400 (logo da bu fontla: "Özcan Pansiyon" yazı logosu, kit işareti yok — kural 13).
- Metin: **Jost** 400/500.
- h2: clamp(28px, 1.4vw + 20px, 40px). h1 kitin yer ölçüsünde (48/32), büyütülmedi.

## Bileşenler
- Köşe: keskin (data-radius="sharp"; yer sayfasında fotoğraf ve kart köşesi 0, buton 2px).
- Boşluk: kitin 4-8-12-16-24-32-48-64-96-128 ölçeği.
- Buton: tek stil, "block" (dolu, 48px). Ana eylem tek: **WhatsApp'tan oda sor**.
- Hero: tam genişlik fotoğraf (üstünde yazı yok), altında başlık; masaüstünde fotoğraf min(680px, 60svh).
- Akılda kalan öğe (kural 16): "Doğu Karadeniz Caddesi'nden kumsala" foto-bölümleri (photo-chapters):
  kaydırdıkça üç fotoğraf alttan açılır, sol altta bölüm metni.
- Yazı anı: adres ("Doğu Karadeniz Caddesi, Karasu") konum bölümünde büyük harf boyunda.
- Kapanış: aşı rengi bant (ground-brand), 1:1 fotoğraf, buton değil bağlantı.
- Altbilgi (kural 18): yazı logo + tek cümle, Adres / Saatler / İletişim sütunları, tek satır not + kaynak linki.
- Mobil alt çubuk (kural 17): Ara + WhatsApp'tan oda sor, 48–50px.
- İkonlar: kullanılmadı (yer sayfası: fotoğraf + yazı).

## Metin rehberi (kural 4)
- Rakip/benzer pansiyon sitelerine bu oturumda erişilmedi; Booking/ilan dilinden öğrenilen ton: kısa, bilgi önce
  ("denize sıfır", "24 saat resepsiyon", "kahvaltı dahil mi sorun").
- Ton: resepsiyondaki kişi gibi, sade ve net. "Siz" diliyle, cümleler 6–14 kelime.
- Fiiller: sor, yaz, ara, gel. Buton = fiil + nesne ("WhatsApp'tan oda sor", "Yol tarifi al").
- Yasak: uydurma fiyat, puan, yorum, yıl, ödül, "ücretsiz" iddiası; "eşsiz", "muhteşem", "huzur dolu",
  "kaliteli hizmet", "uygun fiyat"; ünlem.
- Bilinmeyen bilgi (telefon, oda tipleri, giriş/çıkış saati) `data-assumed` ile işaretli, raporda "işletmeye sorulacak".

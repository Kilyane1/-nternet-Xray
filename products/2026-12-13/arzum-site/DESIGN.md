# Arzum Bayan Kuaförü — tasarım sistemi (ops/design-rules.md'ye göre)

## Referans
Çıkış noktası: sakin, taş rengi bir kuaför salonu; aynalar, ahşap tezgâh, zeytin yeşili tek vurgu.
taste-skill dağıtımı (deal) "wellness" sektörü için `three-stones` paletini ve `nunito` yazı çiftini verdi;
kuaför için en yakın sektör wellness. Referans galerisi (styles.referral.design) bu ortamdan açılamadı;
bunun yerine taste-skill'in place (yer) sistemi ve kit sınıfları çıkış noktası. Kardeş demo (Özcan Pansiyon:
serif, kireç/okr, renk bandı ritmi, blok buton) ile karışmasın diye: tek sans font, taş zemin + yüzey bandı
ritmi (surface-pairs), ok'lu butonlar, ortada isimli bölünmüş menü (nav-split).

## Renkler (start.mjs çıktısı, :root bloğu olduğu gibi)
| Ad | Hex | Rol |
|---|---|---|
| Taş | #eeecea | ana zemin |
| Çakıl | #e4e1dd | yüzey bandı (hizmetler), ziyaret paneli, form paneli |
| Kömür | #333231 | metin, çizgiler |
| Kül | #625f5b | ikincil metin |
| Zeytin | #5c6b54 | tek vurgu: ana buton, odak halkası |
| Koyu zeytin | #4a5843 | yalnız kapanış bandı zemini (beyaz yazı 7:1 için koyulaştırıldı) |

## Fontlar
- Başlık ve metin: **Nunito** (Google Fonts, 400–600), tek aile iki ağırlık: başlık 400, etiket/buton 500.
  Türkçe karakterler (ı İ ş ğ ü ö ç) destekleniyor; ekran görüntüsünde "Kuaförü", "Barbaros Caddesi'nde" kontrol edildi.
- Logo (13 Ara, Eray: kit işareti ucuz görünüyordu; kural 21): zeytin yeşili yuvarlak mühür, içinde krem renkli açık makas
  (salonun aleti) ve ince iç halka; yanında "Arzum" Nunito 600, altında aralıklı küçük "BAYAN KUAFÖRÜ" zeytin rengiyle.
  Altbilgide marka bandı üstünde mühür krem, makas koyu zeytin. Favicon aynı mühür. Gerçek logo kopyalanmadı/uydurulmadı.

## Bileşenler
- Köşe: kare (place: fotoğraf ve kart 0, buton 2px; `data-radius="sharp"`).
- Boşluk ölçeği: 4, 8, 12, 16, 24, 32, 48, 64, 96, 128 (system.css `--s-1`…`--s-10`).
- Buton: tek stil, `data-buttons="arrow"`, 48px; ana eylem "WhatsApp'tan randevu al" (menü, hero, form, telefon çubuğu).
- Kompozisyonlar (dağıtıldı): hizmetler `strip` (4 kare detay), salon `trio` (4:5, 1:1, 4:3), tip anı `name`
  (kapanış bandında "Arzum", ölçülü boyutta), moment `photo-chapters` (3 bölüm: yıkama, ayna, kurutma).
- **Akılda kalan öğe:** "Barbaros Caddesi'nde bir randevu" fotoğraf bölümleri; kaydırdıkça bir fotoğraf
  ötekinin üstünden açılır. Ve randevu formu WhatsApp mesajını hazır yazar.
- İkon: kit dışı ikon yok; emoji yok.
- Mobil: altta sabit çubuk, "Salonu ara" + "WhatsApp'tan randevu al".

## Metin rehberi
- Rakip sitelerine bu ortamdan bakılamadı; ton kuaforler.net ilanının dili ve Karasu esnafının sade
  konuşmasından alındı. Rakip metni kopyalanmadı.
- Ton: mahalle kuaförü; kısa, net, saygılı. "Formu doldurun, mesaj WhatsApp'ta hazır açılır."
- Cümle: en fazla 14 kelime. Fiil sonda, istek kipi: "yazın", "sorun", "arayın".
- Kelimeler: randevu, kesim, boya, fön, cilt bakımı, manikür, pedikür, makyaj, Barbaros Caddesi, Yalı Mahallesi.
- Yasak: "profesyonel ekip", "kaliteli hizmet", "uygun fiyat", "hayalinizdeki saç", uydurma fiyat, yorum,
  puan, yıl, ödül, ücretsiz hizmet.
- Gerçek bilgi: Yalı Mah., Barbaros Cd. No:39, Karasu / Sakarya; 0533 249 39 54. Hizmet listesi ilan
  metninden, işletmeye sorulacak. Saatler tahmini (data-assumed), işletmeye sorulacak.

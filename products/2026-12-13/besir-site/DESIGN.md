# Beşir Bayan Kuaför — tasarım sistemi (ops/design-rules.md'ye göre)

## Referans
Pasaj içindeki bir mahalle kuaförü: buz beyazı zemin, petrol mavisi tek vurgu, fotoğraflar önde.
taste-skill dağıtımı (deal, wellness) `cool-white-slate` paletini ve `gabarito` yazı çiftini verdi.
Aynı gün yapılan kardeş demo (Arzum: three-stones, Nunito, ok'lu buton, petal işareti, nav-split) ile karışmasın diye:
farklı palet, farklı font, hap (pill) buton, halka (ring) işareti, ortada menü (nav-centre).

## Renkler
| Ad | Hex | Rol |
|---|---|---|
| Buz | #f7f9fa | ana zemin |
| Kırağı | #ecf0f2 | yüzey bandı (hizmetler), ziyaret kartı, form |
| Arduvaz | #1f3038 | metin |
| Gri arduvaz | #5d6b72 | ikincil metin |
| Petrol | #0d7480 | tek vurgu: ana buton, odak halkası |
| Koyu petrol | #0a5f69 | yalnız kapanış bandı (beyaz yazı 7,36:1) |

## Fontlar
- Başlık: **Gabarito** 400; metin: **Figtree** 400, buton/etiket 500. Türkçe karakterler destekleniyor.
- Logo (13 Ara, Eray: kit işareti ucuz görünüyordu; kural 21): petrol mavisi kemerli salon aynası, içinde krem renkli
  fön makinesi (randevunun "kurutma ve fön" adımı) ve ince iç çerçeve; yanında "Beşir" Gabarito 600, altında aralıklı küçük
  "BAYAN KUAFÖR" petrol rengiyle. Altbilgide ayna beyaz, fön makinesi koyu petrol. Favicon aynı işaret.
  Gerçek logo kopyalanmadı/uydurulmadı.

## Bileşenler
- Köşe kare (`data-radius="sharp"`), buton `data-buttons="pill"`, 48px.
- Bölümler: hero (boş salon), "Pasajda salonu bulmak" (adres + kat/dükkân + yol tarifi), hizmetler + 4'lü detay şeridi,
  photo-chapters (havlu → koltuk → kurutma), WhatsApp randevu formu, marka bandında kapanış ("Beşir" büyük yazı).
- Akılda kalan öğe: pasaj içindeki salonun nasıl bulunacağı (bulvarın yaya kısmı, 1. kat, 2 numara).

## Metin rehberi
- Ton: mahalle kuaförü; kısa, net, saygılı. Cümle en fazla 14 kelime.
- Gerçek bilgi (kuaforler.net ilanı): İncili Mah., Atatürk Blv. (trafiğe kapalı alan), Alayamca Pasajı Kat 1 D:2, Karasu;
  0538 656 54 60; hizmetler: saç kesimi/renklendirme, cilt bakımı/masaj, manikür/pedikür, makyaj.
- Saatler tahmini (data-assumed), işletmeye sorulacak. Uydurma fiyat, yorum, puan, yıl, ödül yok.
- Fotoğrafların hepsi Wikimedia Commons'tan temsili (credits.html); salonun kendi fotoğraflarıyla değişecek.

## Kontrol
gate.mjs: GATE: PASS (3. tur). Muafiyetler (.taste-skill/waivers.json): telefon numarası (2, ilanda herkese açık),
section-height (photo-chapters 3 ekran), no-visual (randevu bölümünde telefonda görsel formun kendisi).

# Kıroğlu Emlak — tasarım sistemi (ops/design-rules.md'ye göre)

## Referans
Çıkış noktası: emlak ofisinin vitrin camındaki ilan kartları ve duvardaki bölge haritası.
Karasu'nun iki yüzü: sahil (kum, deniz) ve Kocaali tarafının yeşil, fındıklı köyleri.

## Renkler
| Ad | Hex | Rol |
|---|---|---|
| Kum | #f4efe6 | ana zemin |
| Orman | #17392c | koyu bantlar, başlıklar |
| Fındık | #7a5532 | ikincil metin vurgusu, çizgiler |
| Güneş | #f0b429 | tek vurgu: ana buton, seçili bölge |
| Mürekkep | #14201b | metin |
| Kâğıt | #fffdf8 | kart zemini |

## Fontlar (Fontshare, Türkçe karakter test edildi)
- Başlık: **Erode** 600 (logo dahil)
- Metin: **Switzer** 400/500/600

## Bileşenler
- Köşe: 14px kart, buton 999px. Buton yüksekliği 52px.
- **Akılda kalan öğe:** "Nerede yaşamak istersiniz?" bölge seçici. Üç seçenek (sahile yürüme,
  çarşıya yakın, Kocaali'de bahçeli ev); seçince fotoğraf ve metin değişir, form bölge alanı dolar.
- Vitrin kartları: portföy türleri, ilan kartı gibi (üstte tür etiketi, altta "ilanları görün").
- İkonlar: satır içi SVG, 1.8 çizgi; emoji yok.
- Hareket: yalnız bölge seçiminde fotoğraf yumuşak geçer; reduced-motion'da kapalı.

## Metin rehberi
- Ton: komşu emlakçı; sakin, net. "Önce ne istediğinizi söyleyin, gerisini birlikte daraltalım."
- Kelimeler: satılık, kiralık, yazlık, arsa, 2+1, denize yürüme mesafesi, tapu, gezdirme.
- Yasak: "hayalinizdeki ev", "güvenilir", "profesyonel", uydurma ilan/fiyat/m²/yorum.
- Gerçek bilgi: İncilli Mah. 617. Sk. No:3/B, 0532 492 38 17, Özcan Kır ve Canberk Kır,
  Emlakjet'te 17. yıl. Saatler tahmini: işletmeye sorulacak.

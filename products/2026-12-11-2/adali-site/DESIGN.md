# Adalı Kardeşler — tasarım sistemi (ops/design-rules.md'ye göre)

## Referans
Çıkış noktası: atölye iş emri (servis fişi) + ölçü aleti. Önceki siyah-sarı yerine
açık atölye: beton grisi zemin, mürekkep siyahı, iş güvenliği turuncusu.

## Renkler
| Ad | Hex | Rol |
|---|---|---|
| Mürekkep | #121416 | metin, koyu bantlar |
| Beton | #e4e2dc | ana açık zemin |
| Fiş | #fbfaf6 | kart/fiş zemini |
| Çelik | #8a9096 | çizgiler, ikincil metin |
| Turuncu | #ff5f1f | tek vurgu: ana buton, ibre, damga |
| Yağ | #2b3a33 | ikinci koyu bant (koyu yeşil-gri) |

## Fontlar (Fontshare, Türkçe karakterler test edildi)
- Başlık: **Cabinet Grotesk** 800 — logo da bu fontla.
- Metin: **General Sans** 400/500/600.

## Bileşenler
- Köşe: 6px. Butonlar 54px.
- **Akılda kalan öğe:** hero'da emisyon göstergesi (SVG ibre sayfa açılınca bir kez döner) ve
  servis formu bir "iş emri fişi" gibi: kesik çizgiler, fiş numarası yerine tarih alanı, turuncu damga.
- İkonlar: satır içi SVG çizgi ikon, 1.8 çizgi; emoji yok.
- Hizmetler bir kontrol listesi (✓ yerine SVG onay ikonu).

## Metin rehberi
- Ton: usta konuşması, net, abartısız. "Önce bakarız, sonra söyleriz."
- Cümle: en fazla 12 kelime. Fiil önde: "Ustayı arayın", "Fiyat sorun".
- Gerçek bilgi: emisyon ölçümü ilk yıldan sonra her yıl; geçemeyen araç 30 gün içinde onarılıp
  yeniden ölçülür (Egzoz Gazı Emisyonu Kontrolü Yönetmeliği). Atölyenin yetki belgesi işletmeye sorulacak.
- Yasak: "profesyonel ekip", "kaliteli hizmet", "uygun fiyat", uydurma yıl/yorum/fiyat.

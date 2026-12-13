# Kıyı Restaurant — tasarım sistemi (ops/design-rules.md'ye göre)

## Referans
Çıkış noktası: Karadeniz balıkçı tezgâhı + liman. Gece yeşili (önceki sürüm) yerine sabah limanı:
derin Karadeniz laciverti, köpük beyazı, şamandıra kırmızısı. Hazır "krem + terrakota" AI kalıbından uzak.

## Renkler
| Ad | Hex | Rol |
|---|---|---|
| Karadeniz | #0d2340 | ana koyu zemin, başlıklar |
| Liman | #173a63 | ikinci koyu zemin |
| Köpük | #eef2f3 | açık zemin |
| Hamsi gümüşü | #9fb3bf | ince çizgiler, ikincil metin (koyu zeminde) |
| Şamandıra | #e5482f | tek vurgu: ana buton, etiket ipi, fiyat etiketi deliği |
| Mürekkep | #0b1622 | gövde metni (açık zeminde) |

## Fontlar (Fontshare, Türkçe karakterler test edildi)
- Başlık: **Gambetta** 600 (sıcak, sağlam serif) — logo da bu fontla.
- Metin: **Satoshi** 400/500/700.

## Bileşenler
- Köşe: 4px (etiketler), 999px (butonlar). Butonlar 52px yükseklik.
- **Akılda kalan öğe:** "Tezgâh etiketleri" — her balık beyaz bir fiyat etiketi kartında,
  ipi ve deliğiyle, hafif eğik. Fiyat yerine "kömürde / tava / mevsiminde".
- İkonlar: satır içi SVG çizgi ikon (Lucide/Iconify stili), 1.8 çizgi kalınlığı.
- Hareket: yalnızca hero başlığı sayfa açılınca bir kez yükselir; reduced-motion'da kapalı.

## Metin rehberi
- Ton: esnaf sıcaklığı, kısa ve somut. "Sabah gelen balık akşam kömürde."
- Cümle: en fazla 12–14 kelime. Fiil önde: "Arayın", "Masa ayırtın", "Bugünü sorun".
- Sektör dili: "tek kişilik", "2–3 kişilik", "kılçıksız", "mevsiminde", "tezgâh".
- Yasak: "eşsiz lezzet", "unutulmaz deneyim", "en taze", "kalite", uydurma fiyat/yıl/yorum.

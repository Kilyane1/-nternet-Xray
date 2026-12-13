# Sapanca Çiçekçisi — tasarım sistemi (ops/design-rules.md'ye göre)

## Referans
Sapanca'da Mimar Sinan Caddesi'nde çiçekçi. Google'da 4,9 (160 yorum); yorumlarda Bayburt'tan, Artvin'den
uzaktan sipariş verenler var. Sayfanın fikri: "uzaktaki sevdiğinize taze bir buket". Hediye kartı (etiket) dili.

Önceki demolardan farkı (Kıyı, Adalı, Kıroğlu, Arzum, Beşir, Ustalar):
- Palet: şakayık pembesi zemin + fuşya + yaprak yeşili + kadife sarısı. Daha önce pembe/fuşya hiç kullanılmadı.
- Yazı: Cormorant Garamond (italik vurgu kelimesi) + Manrope. İkisi de ilk kez.
- Düzen: solda büyük italik serif başlık, sağda yaprak biçimli büyük örnek hediye kartı ve üstünde eğik puan etiketi;
  kartlar yaprak köşeli; adımlar dolu fuşya bantta; altbilgi koyu mürdüm.
- Efekt dili: yukarı kayan ve hafif dönen kart girişleri, sayaçlar, hover'da 3 px kalkma.
- Fotoğraf yok (v2): başka çiçekçilerin fotoğrafları çıkarıldı. Yerlerinde gerçek arayüz var: örnek hediye kartı ve formun hazırladığı örnek WhatsApp mesajı. İşletmenin kendi fotoğrafları gelince eklenecek.
- Amblem: hediye kartı etiketi (sol tarafı kesik, delikli) içinde lale. Mühür/kemer ayna değil.

## Renkler
| Ad | Hex | Rol |
|---|---|---|
| Şakayık | #fbf1ee | ana zemin |
| Gül kurusu | #f5e2dd | yüzey (yorum kartları, form) |
| Mürdüm | #2a1a22 | metin |
| Mürdüm gece | #2b1622 | koyu altbilgi |
| Gri gül | #6e5560 | ikincil metin |
| Fuşya | #c2185b | ana vurgu: ana buton, vurgu kelimesi, dolu bant, büyük sayılar |
| Yaprak | #2f7d4f | ikinci vurgu: yıldızlar dışında ikonlar, adım numaraları |
| Kadife | #f2a33a | yıldızlar ve küçük işaretler |
| WhatsApp | #25d366 | yalnız masaüstü yüzen WhatsApp düğmesi |

Doygun renk sayısı (kural 23): 3 (fuşya, kadife, WhatsApp).

## Fontlar
- Başlık: **Cormorant Garamond** 600 (italik 600 vurgu kelimesinde). Metin: **Manrope** 400/600/700. Türkçe karakter destekli (Google Fonts, latin-ext).
- Logo: "Sapanca Çiçekçisi" Cormorant 600 + "ÇİÇEK · BUKET · SAPANCA" küçük, aralıklı, fuşya.

## Bileşenler
- Köşe: kartlar yaprak köşe (28px 6px 28px 6px), butonlar hap (999px). Boşluk ölçüsü 8'in katları.
- Ana buton: dolu fuşya, beyaz yazı, 52px; ikincil: fuşya çerçeveli.
- Mobil alt çubuk 50px: Ara + WhatsApp. Masaüstünde sağ altta yuvarlak WhatsApp düğmesi.
- Akılda kalan öğe (kural 16): canlı "kart notu" önizlemeli sipariş formu. Yazdıkça küçük hediye kartı güncellenir, gönderince WhatsApp'ta hazır mesaj açılır.

## Yasaklar
Emoji yok, uydurma fiyat/yıl/ödül yok, sonsuz animasyon yok, otomatik kayan galeri yok, yorumda fotoğraf yok.

## Bilgi kaynakları (13.12.2026, Google Haritalar)
Adres Rüstempaşa, Mimar Sinan Cd. no:24/E, 54600 Sapanca/Sakarya; 0530 053 91 31; Pzt–Cmt 09:00–21:00, Pazar 10:00–21:00;
mağaza içinde alışveriş, arabaya teslim alma, adrese servis. Yorumlar Google'dan, kısaltıldı, anlamı değiştirilmedi;
"2 hafta önce" gibi göreli tarihler 13.12.2026'ya göre aya çevrildi.
İşletmeye sorulacak: fiyatlar, teslimat bölgesi ve ücreti, ödeme şekli, saksı/çelenk gibi diğer ürünler, kuruluş yılı, logo, gerçek fotoğraflar.

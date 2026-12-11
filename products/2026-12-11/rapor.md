# Günlük rapor: 11.12.2026

> **Drive bağlantısı yoktu.** Bu oturumda Google Drive araçları (mcp__Google_Drive__*) bulunmuyordu. Ayrıca kurulum oturumunun notuna göre Drive bağlantısı dosya içeriğini güncelleyemiyor. Bu yüzden bütçe sayacı ve tüm çıktılar repoya kaydedildi (`ops/budget.json`, `products/2026-12-11/`, `ops/ledger/2026-12-11.md`).
> **Push yapılamadı:** git proxy bu repoya yazma izni vermedi (403). Bu oturum repoya yalnızca okuma yetkisiyle bağlıydı. Commit'ler yerelde duruyor.

## Eray'ın yapması gerekenler (en hızlı para getirebilecek iş en üstte)
1. **R10 #1, WordPress SEO + scraper (9.500 TL)** dün açılmış, ilan sahibi "verilmedi" yazmış. Teklifi bugün `r10-teklifler.md` dosyasından kopyalayıp gönder. Rakip teklif 10.000 TL / 7 gün.
2. **Kıyı Restaurant (4.500 TL + 750 TL/ay):** `isletme-teklif.md` içindeki mesajı `demo-telefon.png` ile WhatsApp'tan at ya da demoyu telefonda açıp restorana uğra (İpsiz Recep Cd. No:94). Önce numarayı Google Haritalar'dan teyit et.
3. **R10 #2, gelir paylaşımlı iş ortaklığı:** konuya cevap olarak yaz (ilan sahibinin PM kutusu dolu). Düzenli iş getirebilir.
4. **R10 #3, İslami arşiv tasarımı (3.500 TL):** düşük bütçeli ama kapsamı net, portfolyoya iş kazandırır.
5. **Instagram:** `instagram-gorsel.png` + `instagram-taslak.md` açıklamasını kendi hesabından paylaş (hafta içi 19:00–21:00).
6. Repo yazma izni: kodlama ortamının kaynaklarına `kilyane1/-nternet-xray` reposunu ekle ki ajan push edebilsin.
7. `ops/budget.json` içindeki kullanım yüzdelerini uygulamadaki "Kullanım" ekranına bakarak güncelle.

## Adaylar (ayrıntı: `adaylar.md`)
| İşletme | Tür | Web durumu | Puan |
|---|---|---|---|
| **Kıyı Restaurant**, İpsiz Recep Cd. 94, Karasu | Balık restoranı | Kendi sitesi yok, sadece rehber sayfası. Google'da 4,2 puan, 593 yorum | 9/10 → demo yapıldı |
| Liman Restoran, 122. Sk. 12, Karasu | Restoran/kafe | Site yok, sadece Facebook | 7/10 |
| Mavi Sofra, Plaj Cd. 1, Karasu | Meze-balık | Site yok, Instagram belirsiz | 6/10 |

Telefon ve saat bilgileri üçüncü taraf listelerden (Restaurant Guru, Yandex) alındı. Gitmeden önce teyit et.

## Yapılanlar
- **Demo:** `demo-kiyi-restaurant.html`, tek dosya ve mobil öncelikli. Tıkla-ara, WhatsApp'tan rezervasyon, yol tarifi, alta yapışık Ara/WhatsApp çubuğu, "Bugün tezgâhta" balık tahtası, menü, hizmetler, saatler. Ayrıca Schema.org Restaurant verisi ve "Eray Öztürk'ün sizin için hazırladığı örnek tasarım" notu var. Fotoğraf yerine yer tutucu kullanıldı, sahte yorum yok.
  - Kontrol (iPhone 13, Playwright): yatay taşma yok (390 px), JS hatası yok, 3 tel: ve 2 wa.me bağlantısı var. Görüntüler: `demo-telefon.png`, `demo-telefon-tam.png`.
- **İşletme teklifi:** `isletme-teklif.md`, iki mesajlık WhatsApp/DM taslağı ve 4.500 TL + 750 TL/ay önerisi.
- **R10:** `r10_scan.py` çalıştı, 62 uygun ilan çıktı. Hepsi `ops/r10_seen.json` dosyasına yazıldı, tekrar gelmeyecekler. 3 teklif `r10-teklifler.md` dosyasında:
  1. WordPress SEO + scraper: https://www.r10.net/is-verenler/4949366-wordpress-tema-scrapper-editleme-isi-verlcek.html (9.500 TL, 6-7 gün)
  2. İş ortağı, gelir paylaşımlı: https://www.r10.net/is-verenler/4920822-web-tasarimci-gelistirici-is-ortagi-araniyor-gelir-paylasimli-duzenli-is.html (%50 pay)
  3. İslami ilim arşivi tasarımı: https://www.r10.net/ui-ux-tasarim/4910788-hayir-isi-dusuk-butce-islami-ilim-arsivi-sitesi-icin-web-tasarimci-araniyor.html (3.500 TL, 6 gün)
  - Elenenler: dolmuş ilanlar (4905304, 4887927), eski restoran ilanı (4886258), belirsiz ilanlar, SMM/e-pin, satış konuları.
- **Instagram:** `instagram-gorsel.png` (1080×1350, "Müşteri seni buldu. Sonra?"), `instagram-taslak.md` (açıklama ve hashtag'ler). Paylaşım bağlantısı olmadığı için yalnızca taslak.

## Harcanan birim
4 birim: 2 alt ajan (işletme araştırması, R10 teklifleri), demo ve Instagram görseli. Haftalık tahmini kullanım bu çalışmayla yaklaşık %6. Son bilinen haftalık kullanım %25, ajan sınırı %60, kesin durma %90; sınıra yaklaşılmadı. Durum: aktif, yarım kalan iş yok.

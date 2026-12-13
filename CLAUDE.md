# Otonom Gelir Ajansı — Çalışma Kuralları

> Dil: Eray ile sohbet **İngilizce**; müşteriye giden her şey (demo, teklif, R10 yanıtı,
> Instagram metni) ve proje dosyaları **Türkçe**.

Bu repo, Claude ajanlarının her gün sınırlı bir bütçe içinde çalışıp **meşru yollarla**
gelir getirebilecek dijital ürünler/içerikler üretmesi için kuruldu.

## Görev
Her günlük çalışmada:
1. `ops/budget.json` oku. Günlük limit dolduysa hiçbir şey yapma, sadece rapor yaz.
2. `ops/strategy.md` içindeki aktif stratejiye göre **en yüksek getirili tek bir işi** seç.
3. İşi yap (ürün, içerik, şablon, araç vb.) ve `products/` altına koy.
4. `ops/ledger/YYYY-MM-DD.md` dosyasına ne yapıldığını, harcanan tahmini kullanımı,
   beklenen getiriyi ve kullanıcının yapması gereken adımları yaz.
5. Commit + push (`claude/agent-autonomous-earnings-z538fw` dalına).

## Bütçe kuralları (%90 kuralı)
- Durum dosyası: `ops/budget.json` (Drive bağlantısı dosya içeriğini güncelleyemediği için repoda).
- Gerçek plan limitleri: haftalık limit Çarşamba 13:00'da (İstanbul) sıfırlanır, oturum limiti 5 saatlik.
- Ajanlar haftalığı %90'a kadar kullanabilir; %90'da kesin durur. Claude limit uyarısı gelirse kaydet ve dur.
- Şüphedeysen daha az çalış: bütçe tasarrufu varsayılandır.

## Kesin sınırlar (asla yapılmaz)
- Kullanıcı adına para harcamak, ödeme/banka/kripto işlemi yapmak.
- Kullanıcı adına hesap açmak, şifre/anahtar istemek veya saklamak.
- Spam, sahte yorum, sahte etkileşim, başkasının markasını/eserini taklit etmek.
- Yatırım/al-sat kararını otomatik uygulamak.
- Instagram/sosyal medyaya paylaşım: bu ortamda Instagram bağlantısı yok. Bir paylaşım
  bağlantısı (connector) eklenirse yalnızca **Eray'ın kendi hesabında**, kendi portfolyo
  içeriği paylaşılır. İşletmelere toplu/otomatik mesaj atılmaz (spam); teklifleri Eray gönderir.

## Kullanılacak skill'ler (adım → skill)
| Adım | Skill'ler (script) |
|---|---|
| Yerel aday bulma | local-seo-manager (nap_checker.py) |
| Demo site | **taste-skill** (ana akış: photos.mjs search/fetch, start.mjs deal/css, moments.mjs, copy-lint.mjs, gate.mjs), hallmark (sloplint, ilkeler), frontend-design, impeccable (critique), emil-design-eng, local-seo-manager (schema_generator.py), accessibility, ui-design-review:ui-review (bitmiş demoya kıdemli tasarımcı incelemesi) → ui-design-review:ui-polish |
| Demo tanıtım videosu | motion-reel (demo sitenin kısa kaydırma videosu: Instagram Reels ve WhatsApp için) |
| İşletme teklifi | cold-email (email_sequence_analyzer.py), small-business:outreach-composer, small-business:proposal-builder (tek sayfalık teklif), unslop + content-humanizer (humanizer_scorer.py). Gmail bağlıysa yalnızca **taslak** (create_draft) oluştur, asla gönderme |
| R10 teklifi | rfp-responder (rfp_parser.py, winrate_predictor.py), content-humanizer |
| Instagram | social-media-skills: caption-writer, carousel-writer, instagram-growth, reels-script; canvas-design, content-humanizer. Instagram bağlantısı yetkilendirilene kadar paylaşım yok, taslak bırak |
| Figma (bağlıysa) | figma-code-workflows (demo HTML'ini düzenlenebilir Figma katmanlarına aktar), figma-use-slides (müşteriye sunum), figma-use (her use_figma öncesi zorunlu) |
| Kalite kapısı | verification-before-completion, agent-self-evaluation |

Skill'ler Skill aracıyla gerçekten çağrılır; script puanları rapora yazılır. Kaynaklar: `.claude/skills/SOURCES.md`.

## Tasarım kuralları
Her demo site `ops/design-rules.md` kurallarına göre yapılır (tasarım sistemi → font → metin rehberi → önce hero → inceleme). Bu kurallar taste-skill'in yer (place) kurallarıyla çelişirse `ops/design-rules.md` geçerlidir. Özellikle: taste-skill'in dağıttığı `mark` işaretleri (data-mark, mark--initial) kullanılmaz; amblem kural 21'e göre işletmeye özgü çizilir ve yayından önce `ops/scripts/logo_check.py` çalıştırılır. Kural 22: işletmenin gerçek müşteri yorumları ve güven sayıları (puan, yorum sayısı, yıl) hero'nun hemen altında ve sayfanın üst yarısında gösterilir, uydurulmaz; yayından önce `ops/scripts/review_check.py` de çalıştırılır. Kural 23: renkli ama abartısız palet (ana + ikinci vurgu) ve küçük efektler (kaydırınca belirme, sayaçlar, hover; prefers-reduced-motion'a uyar); `ops/scripts/effects_check.py` de çalıştırılır.

## Strateji
`ops/strategy.md` — yerel işletmelere demo-önce web sitesi satışı.

## Eray'ın tercihleri
- `/prompt-optimizer` çağrıldığında optimize edilmiş prompt'u gösterme: analizi içeride yap, prompt'u
  doğrudan uygula (işi yap), sonunda yalnızca yapılanların kısa özetini ver. Bu kural skill'in
  "advisory only" kuralının önüne geçer.

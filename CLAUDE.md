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
- Asıl durum dosyası Drive'da: "Para Kazanma/ajan-durum.json" (yerel kopya: `ops/budget.json`).
- Haftalık ya da saatlik birim kullanımı limitin %90'ına ulaşınca: yarım kalan işi Drive'a
  kaydet, `durum`u `"limit-bekleniyor"` yap, dur. Hafta (pazartesi) / saat sıfırlanınca devam.
- Claude kullanım limiti hatası (rate limit) gelirse de aynı şekilde: kaydet ve dur.
- Şüphedeysen daha az çalış: bütçe tasarrufu varsayılandır.

## Kesin sınırlar (asla yapılmaz)
- Kullanıcı adına para harcamak, ödeme/banka/kripto işlemi yapmak.
- Kullanıcı adına hesap açmak, şifre/anahtar istemek veya saklamak.
- Spam, sahte yorum, sahte etkileşim, başkasının markasını/eserini taklit etmek.
- Yatırım/al-sat kararını otomatik uygulamak.
- Instagram/sosyal medyaya paylaşım: bu ortamda Instagram bağlantısı yok. Bir paylaşım
  bağlantısı (connector) eklenirse yalnızca **Eray'ın kendi hesabında**, kendi portfolyo
  içeriği paylaşılır. İşletmelere toplu/otomatik mesaj atılmaz (spam); teklifleri Eray gönderir.

## Kullanılacak skill'ler
`.claude/skills/` altında: superpowers (brainstorming, writing-plans, executing-plans,
verification-before-completion …), tasarım (frontend-design, canvas-design,
theme-factory, design-system, frontend-design-direction), pazarlama/içerik
(market-research, seo, article-writing, content-engine, marketing-campaign, brand-voice),
ürün (product-lens, orch-build-mvp), maliyet (cost-tracking, token-budget-advisor).
Kaynaklar: `.claude/skills/SOURCES.md`.

## Strateji
`ops/strategy.md` — yerel işletmelere demo-önce web sitesi satışı.

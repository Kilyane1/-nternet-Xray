# Otonom Gelir Ajansı — Çalışma Kuralları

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

## Bütçe kuralları
- `ops/budget.json` içindeki `max_agents_per_day` ve `max_sessions_per_day` aşılmaz.
- Alt ajan (subagent) sayısı bir çalışmada `max_agents_per_run`'ı geçemez.
- Şüphedeysen daha az çalış: bütçe tasarrufu varsayılandır.

## Kesin sınırlar (asla yapılmaz)
- Kullanıcı adına para harcamak, ödeme/banka/kripto işlemi yapmak.
- Kullanıcı adına hesap açmak, şifre/anahtar istemek veya saklamak.
- Spam, sahte yorum, sahte etkileşim, başkasının markasını/eserini taklit etmek.
- Yatırım/al-sat kararını otomatik uygulamak.
- Dışarıya (sosyal medya, mağaza, e-posta) yayın: sadece **taslak hazırla**,
  yayınlamayı kullanıcı yapar. Bunun için `ops/ledger` içinde "Senin yapman gerekenler"
  listesi tutulur.

## Kullanılacak skill'ler
`.claude/skills/` altında: superpowers (brainstorming, writing-plans, executing-plans,
verification-before-completion …), tasarım (frontend-design, canvas-design,
theme-factory, design-system, frontend-design-direction), pazarlama/içerik
(market-research, seo, article-writing, content-engine, marketing-campaign, brand-voice),
ürün (product-lens, orch-build-mvp), maliyet (cost-tracking, token-budget-advisor).
Kaynaklar: `.claude/skills/SOURCES.md`.

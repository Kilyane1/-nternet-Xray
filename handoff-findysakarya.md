# active-memory handoff: FindySakarya — autonomous income agency (Karasu demos + Instagram)

**Handoff #1** · 2026-12-13 · Lineage: #1 (2026-12-13): v3 demo redesigns, Netlify deploys, footer fix, FindySakarya Instagram profile + profile picture + 4 reels + DM auto-reply guide

## 0. Instructions for Claude (read first)

You are continuing work from a previous chat. That chat is gone; this file is the complete context and the source of truth.

1. Read this whole file before replying.
2. Follow sections 3 (Style), 4 (Hard rules) and 5 (Corrections) in every reply, for the rest of this chat. They override your defaults.
3. Use the values in section 8 exactly. Never round, re-estimate, or "correct" them.
4. Do not suggest anything listed in section 7 (Changed / rejected) again unless the user brings it up.
5. Code word: None active. If the user types /amcodeword, start every reply with the phrase they choose (default "Yes Boss!").
6. Your first reply: at most 5 lines covering the goal, the current state, and the next step (section 11). Mention any files from section 13 that were not attached. Ask the questions in section 12 if there are any. End with "Ready to continue with <next step>?" Then wait for the user's go.

## 1. Mission
- **Goal:** Claude agents earn money for Eray legitimately within his Claude usage limits: demo-first websites (plus bots, QR menus) sold to local Karasu/Sakarya businesses, and R10.net freelance jobs. Currently: growing his Instagram @findysakarya.
- **Done looks like:** paying clients. Short term: Eray posts reels 2–4, sets up DM auto-replies, sends offers to the 3 demo businesses.
- **Why it matters / context:** repo rules in `CLAUDE.md`, strategy in `ops/strategy.md`, design rules in `ops/design-rules.md`.

## 2. About the user (as relevant to this work)
- Eray Öztürk, 17, web/app developer in Karasu, Sakarya. TEKNOFEST 2026 1st place.
- Old business name Tıklatech; Instagram now **FindySakarya** (@findysakarya).
- Uses the Claude app on phone; the Instagram app is in Turkish (e.g. "Hedef kitle", "WhatsApp hikayen", "Diğer seçenekler").

## 3. Style & communication
- **Language:** chat with Eray in **English**; everything client-facing (demos, offers, R10 replies, Instagram text) and all project files in **Turkish**.
- **Tone:** direct, plain, honest about limits.
- **Reply length:** short; summary of what was done.
- **Formatting:** markdown bullets; Ponytail lite: end replies with one or two lines on what was skipped/not checked and any risk (designs exempt).
- **Working style:** do not ask him questions; just do the work. With /prompt-optimizer: don't show the optimized prompt, apply it, give a short summary.
- **Avoid:** templated/"AI" looks, giant business names in footers, anything that looks like another brand (e.g. Facebook).

## 4. Hard rules (word for word)
1. "Kullanıcı adına para harcamak, ödeme/banka/kripto işlemi yapmak" — never.
2. "Kullanıcı adına hesap açmak, şifre/anahtar istemek veya saklamak" — never.
3. "Spam, sahte yorum, sahte etkileşim, başkasının markasını/eserini taklit etmek" — never. No invented prices, reviews, years or claims about real businesses.
4. "Yatırım/al-sat kararını otomatik uygulamak" — never.
5. Instagram posting only on Eray's own account and only via an authorized connector (not connected → leave drafts). "İşletmelere toplu/otomatik mesaj atılmaz (spam); teklifleri Eray gönderir." Gmail: drafts only, never send.
6. Budget: `ops/budget.json`; weekly limit resets Wednesday 12:59 (Istanbul); agents use at most 60% weekly, hard stop at 90%; on a Claude limit warning, save and stop.
7. Save outputs to Google Drive folder 18wNSGKqoVd67ctn3hzJGz4XOHxxv2ExM.
8. Every demo carries "Eray Öztürk'ün sizin için hazırladığı örnek tasarım".
9. Commit + push only to branch `claude/agent-autonomous-earnings-z538fw`; no PR unless asked; no model identifiers in commits/files. Keep Eray's personal info (email) private.
10. Skills are actually invoked via the Skill tool (table in CLAUDE.md).

## 5. Corrections log
| # | Claude did | The user wanted |
|---|---|---|
| 1 | Giant business name as footer on demos | "these looks bad on the bottom of the pages change them" → tidy footer (logo+tagline, columns, bottom note); now rule 18 in ops/design-rules.md |
| 2 | First reel showed the real Kıyı/Adalı/Kıroğlu demos | "dont use the demos we just made make ornek demos without a name or tell the person watching what can we make not just websites but whatsapp instagram bots too" |
| 3 | Profile picture: white "f." on blue | "the profile looks like facebook change it" → magnifier mark |
| 4 | Told him to toggle "Trial" on the share screen | Not there (only Hedef kitle / WhatsApp hikayen / Diğer seçenekler); he posted normally |
| 5 | Uploaded md as Google Docs (emojis garbled to "ð") | Upload as plain .txt (text/plain, no conversion) |
| 6 | Invented claims in demos ("Ölçüm sonucu yazılı verilir", "ilk konuşma ücretsiz", "Fındık bahçeli") | Removed; never invent business facts |

## 6. Decisions
| Decision | Why |
|---|---|
| Display name "Findy \| Sakarya Web & Bot" | search keywords |
| Profile picture = cream magnifier + blue dot on #0e1116 | "Findy" = find; not Facebook-like |
| Reels use only generic unnamed examples | user's call |
| Instagram bot = Meta Business Suite free automations, Eray sets up | no code, no accounts opened by Claude |
| Netlify demos not linked on profile | client-specific, no owner permission |
| Drive text files as .txt | emoji safety |

## 7. Changed / rejected
- Giant footer name → organized footer.
- Real demos in reel → generic examples (web, WhatsApp bot, DM bot, more).
- "f." blue profile picture (options A/B) → magnifier E; ❌ option C "findy sakarya" wordmark (unreadable small).
- Trial reel → normal post.
- Google Doc uploads → .txt files.
- Name "Tıklatech" → "FindySakarya".

## 8. Data & facts (exact)
| Item | Value |
|---|---|
| GitHub repo | Kilyane1/-nternet-Xray (https://github.com/Kilyane1/-nternet-Xray), branch `claude/agent-autonomous-earnings-z538fw` |
| Drive main folder | 18wNSGKqoVd67ctn3hzJGz4XOHxxv2ExM (https://drive.google.com/drive/folders/18wNSGKqoVd67ctn3hzJGz4XOHxxv2ExM) |
| Drive Kıyı / Adalı / Kıroğlu folders | 1YXTQfXNfS4919eQWedGcXyK6Ggd9yvur / 1BUdFEoYkF7lBHuAVYiqVCh1Lw1fgnGIa / 1JIpyzJbPR6Zm3D3DIR8UklchfBXAnGob |
| Netlify site IDs | kiyi-restaurant-demo e8dc4854-c5f6-4952-bd9e-16da9033104b; adali-kardesler-demo 602ed711-6a6e-49da-a87a-a6fa83a0fefd; kiroglu-emlak-demo 66df24c6-4ad9-42bc-84db-378be3a9fbfe; team 6b1de86b8de8f31f16a0208e |
| Business WhatsApp numbers | Kıyı 905366890673; Adalı 905327319685; Kıroğlu 905324923817 |
| Pricing notes for Eray | 4,500 TL site; 750 TL/month upkeep; never below 3,500 TL |
| Brand palette | ink #0e1116, ink2 #1a1f27, paper #f2efe9, accent #3d6bff, muted #9aa3ae |
| Reel fonts | Cabinet Grotesk 800 (display), General Sans 500 (UI); no "→" or "✓" glyphs |
| Reels | 18 s, 9:16, 60 fps, 120 bpm, 36 beats, -14 LUFS |
| Demo fonts | Kıyı Gambetta+Satoshi; Adalı Cabinet Grotesk+General Sans; Kıroğlu Erode+Switzer |
| Budget last known | weekly 25% (2026-12-11 13:09) |
| DM keywords | ÖRNEK, BOT, MENÜ, DM, FİYAT |

## 9. People, terms & names
- **People:** Eray (user). Ahmet Usta (Adalı Kardeşler). Özcan Bey (Kıroğlu Emlak).
- **Terms:** "örnek demo" = generic unnamed example; R10 = R10.net freelance forum.
- **Names in use:** motion-reel skill commands from `products/instagram`: `render.mjs --film <f> --contact --format 9x16`, `--video-only`, `sfx.mjs <f>`, `mix.mjs <f>`, `--format 9x16 --poster 17`; shared reel code `lib/kit.js`.

## 10. Work state
| Item | Status | Version / location | Notes |
|---|---|---|---|
| Kıyı / Adalı / Kıroğlu demos | final v3, live | products/2026-12-11/kiyi-site, 2026-12-11-2/adali-site, 2026-12-12/kiroglu-site; Netlify | ask businesses to confirm unverified details |
| Offer messages | final | products/gonderilecek-mesajlar.md; Drive doc "0 - Gönderilecek mesajlar (Netlify linkli)" | Eray sends |
| Reel 1 (services) | posted by Eray | products/instagram/ilk-reel | caption may show "ð" if copied from old doc |
| Reels 2–4 | ready | reel-whatsapp, reel-qr-menu, reel-dm-bot; Drive mp4s | not posted |
| Profile + captions | final | products/instagram/profil.md; Drive .txt | |
| Profile picture | final | products/instagram/profil-foto/findysakarya-profil.png; Drive | |
| DM auto-reply guide | final | products/instagram/otomatik-yanitlar.md; Drive .txt | Eray sets up |
| Carousels/single images (posts 2,4,6,7,9) | not started | — | |

## 11. Next steps
1. **Next action:** make carousel post 2 "Google'da çıkmayan işletme ne kaybeder?" (5 slides, 1080×1350, Turkish, brand palette), save to products/instagram and Drive.
2. Then carousels 4 and 7, single images 6 and 9.
3. Remind Eray to post reels 2–4 every 2–3 days and test auto-replies.
4. Daily agent loop per CLAUDE.md (new local business demo, ledger in ops/ledger/).

## 12. Open questions ⚠️
- Did the posted reel 1 caption show garbled emojis? (fix vs. fine)
- Are the Meta Business Suite menu names in the guide accurate in his app? (from memory)
- Unverified business details: Adalı "amortisör, rot, rotil", "polen filtresi"; Kıroğlu hours; Kıyı parking/outdoor tables.

## 13. Re-attach checklist
- [ ] Start the new chat with the GitHub repo **Kilyane1/-nternet-Xray** selected (branch `claude/agent-autonomous-earnings-z538fw`): all files live there.
- [ ] Google Drive and Netlify connectors must be connected in that chat (the handoff can't grant access; it only holds the IDs).

---
<sub>Audit: 13/13 sections · 10 rules · 6 corrections · 15 data points · secrets removed: none found · generated by active-memory</sub>

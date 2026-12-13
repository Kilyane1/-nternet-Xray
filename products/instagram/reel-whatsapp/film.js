// FindySakarya reel 2: WhatsApp botu gece 02:00'de cevap veriyor. 36 beats @120 bpm = 18 s. Generic, unnamed example.
import * as M from './lib/motion.js';
import { C, DISPLAY, UI, s, FONTS, hook, label, PH, phone, chat, endCard, lines } from './lib/kit.js';
const { W, H, E, prog, lerp, springU, SPRING, font, text, fill, rrect } = M;

const HITS = [
  [0, 'hook 1', 'impact'], [1, 'hook 2', 'pop', { pitch: 'A5' }], [2, 'hook 3', 'pop', { pitch: 'D6' }],
  [6, 'phone up', 'whoosh', { len: 0.5 }], [7, 'notif 1', 'blip', { pitch: 'A5' }], [8.5, 'notif 2', 'blip', { pitch: 'D6' }],
  [10, 'open chat', 'whoosh', { len: 0.3, from: 600, to: 2400 }],
  [11, 'm1', 'blip', { pitch: 'A5' }], [12.5, 'b1', 'pop', { pitch: 'D6' }], [14, 'm2', 'blip', { pitch: 'A5' }],
  [15.5, 'b2', 'pop', { pitch: 'E6' }], [17, 'm3', 'blip', { pitch: 'A5' }], [18.5, 'b3', 'pop', { pitch: 'F6' }],
  [20, 'm4', 'blip', { pitch: 'A5' }], [21.5, 'b4', 'pop', { pitch: 'D6' }],
  [24, 'morning', 'whoosh', { len: 0.5 }], [25, 'r1', 'click'], [26, 'r2', 'click'], [27, 'r3', 'click'],
  [30, 'end', 'impact'], [31, 'handle', 'bell', { pitch: 'D6' }], [32, 'cta', 'tick'],
];

const MSGS = [
  { u: 11, t: 'Merhaba, yarın akşam 4 kişi gelebilir miyiz?', mine: true },
  { u: 12.5, t: 'Merhaba! Yarın 19:00, 20:00 ve 21:00 için yerimiz var. Hangisi uygun?', typing: [11.5, 12.5] },
  { u: 14, t: '20:00 olsun', mine: true },
  { u: 15.5, t: 'İsminizi yazar mısınız?', typing: [14.4, 15.5] },
  { u: 17, t: 'Ayşe', mine: true },
  { u: 18.5, t: 'Tamamdır Ayşe Hanım, yarın 20:00 için 4 kişilik masanız ayrıldı.', accent: true, typing: [17.4, 18.5] },
  { u: 20, t: 'Adresiniz neresi?', mine: true },
  { u: 21.5, t: 'Konum ve yol tarifi bu linkte. Görüşmek üzere!', typing: [20.4, 21.5] },
];

function lockScreen(ctx, u, P) {
  const { sx, sy, sw, sh } = P;
  const g = ctx.createLinearGradient(sx, sy, sx, sy + sh); g.addColorStop(0, '#141a2a'); g.addColorStop(1, '#05070a');
  ctx.fillStyle = g; ctx.fillRect(sx, sy, sw, sh);
  text(ctx, '02:00', sx + sw / 2, sy + 250, font(150, 800, DISPLAY), C.paper, 'center', -4);
  text(ctx, 'Gece', sx + sw / 2, sy + 310, font(30, 500, UI), C.muted, 'center');
  [[7, 'Yeni mesaj', 'Merhaba, yarın akşam 4 kişi gelebilir miyiz?'], [8.5, 'Otomatik yanıt', 'Bot müşteriye cevap verdi.']].forEach(([u0, t1, t2], i) => {
    const k = springU(u, u0, SPRING.bouncy);
    if (k <= 0) return;
    const y = sy + 380 + i * 150;
    ctx.save(); ctx.globalAlpha = Math.min(1, k); ctx.translate(0, (1 - k) * -60);
    rrect(ctx, sx + 24, y, sw - 48, 130, 30); ctx.fillStyle = i ? C.accent : 'rgba(242,239,233,.14)'; ctx.fill();
    text(ctx, t1, sx + 52, y + 52, font(28, 800, DISPLAY), '#fff');
    text(ctx, t2, sx + 52, y + 96, font(24, 500, UI), i ? '#fff' : '#c9ced6');
    ctx.restore();
  });
}

function scenePhone(ctx, u) {
  fill(ctx, C.ink);
  const lift = (1 - springU(u, 5.8, SPRING.gentle)) * (H - PH.y + 80);
  const a = E.outQuint(prog(u, 6, 6.6));
  label(ctx, u < 10 ? 'Sen uyurken' : 'WhatsApp botu', u < 10 ? 'Müşteri yazıyor' : 'Rezervasyonu kendisi alıyor', a);
  phone(ctx, { lift, bg: C.chat }, (P) => {
    const k = E.inOutCubic(prog(u, 9.6, 10.1)); // chat slides up over the lock screen
    if (k < 1) lockScreen(ctx, u, P);
    if (k > 0) { ctx.save(); ctx.translate(0, (1 - k) * P.sh); ctx.fillStyle = C.chat; ctx.fillRect(P.sx, P.sy, P.sw, P.sh); chat(ctx, u, P, MSGS, ['İşletmeniz', 'otomatik yanıt açık'], { maxBottom: 1000 }); ctx.restore(); }
  });
}

function sceneMorning(ctx, u) {
  fill(ctx, C.paper);
  text(ctx, '08:00', s.x + 18, 520, font(220, 800, DISPLAY), C.ink, 'left', -6);
  text(ctx, 'Sabah kalktığında:', s.x + 22, 620, font(52, 500, UI), C.ink);
  ['1 yeni rezervasyon', '4 soru cevaplanmış', 'Kaçan müşteri yok'].forEach((t, i) => {
    const k = springU(u, 25 + i, SPRING.bouncy);
    if (k <= 0) return;
    const y = 720 + i * 190;
    ctx.save(); ctx.translate(s.x + 18, y + 70); ctx.scale(k, k); ctx.translate(-(s.x + 18), -(y + 70));
    rrect(ctx, s.x + 18, y, s.w - 36, 140, 70); ctx.fillStyle = i === 0 ? C.accent : C.ink; ctx.fill();
    text(ctx, t, s.x + 70, y + 90, font(56, 800, DISPLAY), C.paper, 'left', -1);
    ctx.restore();
  });
}

function scene(ctx, u) {
  if (u < 23.6) return scenePhone(ctx, u);
  const k = E.inOutCubic(prog(u, 23.5, 24)); // whip: night slides left, morning comes in
  if (k < 1) { ctx.save(); ctx.translate(-k * W * 1.05, 0); scenePhone(ctx, u); ctx.restore(); }
  ctx.save(); ctx.translate((1 - k) * W * 1.05, 0); sceneMorning(ctx, u); ctx.restore();
}

const HOOK = [['Saat 02:00.', 0], ['Müşteri yazdı.', 1], ['Sen uyuyorsun.', 2]];
M.film({
  fonts: FONTS, hits: HITS,
  draw(ctx, u) {
    if (u < 5.8) return hook(ctx, u, HOOK, { accentRow: 2 });
    if (u < 29.55) {
      scene(ctx, u);
      if (u < 6.3) { const b = H * (1 - E.inOutCubic(prog(u, 5.8, 6.3))); ctx.save(); ctx.beginPath(); ctx.rect(0, 0, W, b); ctx.clip(); hook(ctx, u, HOOK, { accentRow: 2 }); ctx.restore(); }
      return;
    }
    endCard(ctx, u, 30, ['Sen uyurken', 'bot çalışsın.'], ['“BOT” yaz, işletmene', 'nasıl kurulur anlatayım.'], scene);
  },
});

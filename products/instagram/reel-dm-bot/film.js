// FindySakarya reel 4: Instagram DM botu, "Fiyat?" yazana anında cevap. 36 beats @120 bpm = 18 s. Generic example.
import * as M from './lib/motion.js';
import { C, DISPLAY, UI, s, FONTS, hook, label, PH, phone, chat, endCard } from './lib/kit.js';
const { W, H, E, prog, springU, SPRING, font, text, fill, rrect } = M;

const HITS = [
  [0, 'hook 1', 'impact'], [1, 'hook 2', 'pop', { pitch: 'A5' }], [2, 'hook 3', 'pop', { pitch: 'D6' }],
  [6, 'phone up', 'whoosh', { len: 0.5 }],
  [8, 'auto 1', 'blip', { pitch: 'A5' }], [8.5, 'auto 2', 'blip', { pitch: 'C6' }], [9, 'auto 3', 'blip', { pitch: 'D6' }], [9.5, 'auto 4', 'blip', { pitch: 'E6' }], [10, 'auto 5', 'blip', { pitch: 'F6' }],
  [11.5, 'open', 'whoosh', { len: 0.3, from: 600, to: 2400 }],
  [12, 'm1', 'blip', { pitch: 'A5' }], [13, 'b1', 'pop', { pitch: 'D6' }], [15, 'm2', 'blip', { pitch: 'A5' }],
  [16, 'b2', 'pop', { pitch: 'E6' }], [18, 'm3', 'blip', { pitch: 'A5' }], [19, 'b3', 'pop', { pitch: 'F6' }],
  [22.5, 'to keywords', 'whoosh', { len: 0.4 }], [24, 'k1', 'click'], [25, 'k2', 'click'], [26, 'k3', 'click'],
  [30, 'end', 'impact'], [31, 'handle', 'bell', { pitch: 'D6' }], [32, 'cta', 'tick'],
];

// hook backdrop: the unread count climbs while the same question repeats
function hookBadge(ctx, u) {
  const n = Math.min(47, Math.floor(47 * E.outCubic(prog(u, 0, 5))));
  if (n < 1) return;
  const k = springU(u, 0.2, SPRING.bouncy);
  ctx.save(); ctx.translate(W - s.x - 110, 330); ctx.scale(k, k);
  ctx.beginPath(); ctx.arc(0, 0, 100, 0, Math.PI * 2); ctx.fillStyle = C.accent; ctx.fill();
  text(ctx, String(n), 0, 30, font(84, 800, DISPLAY), '#fff', 'center', -2);
  ctx.restore();
  text(ctx, 'okunmamış mesaj', W - s.x - 110, 480, font(30, 500, UI), C.muted, 'center');
}

const PEOPLE = ['Müşteri 1', 'Müşteri 2', 'Müşteri 3', 'Müşteri 4', 'Müşteri 5'];
function inbox(ctx, u, P) {
  const { sx, sy, sw } = P, pad = 28;
  ctx.fillStyle = '#fff'; ctx.fillRect(sx, sy, sw, P.sh);
  text(ctx, 'Mesajlar', sx + pad, sy + 120, font(48, 800, DISPLAY), C.ink, 'left', -1);
  PEOPLE.forEach((p, i) => {
    const y = sy + 170 + i * 130, done = u >= 8 + i * 0.5;
    const k = done ? E.outQuint(prog(u, 8 + i * 0.5, 8.4 + i * 0.5)) : 0;
    ctx.beginPath(); ctx.arc(sx + pad + 44, y + 60, 44, 0, Math.PI * 2); ctx.fillStyle = ['#c9c2b4', '#26324a', '#9aa3ae', '#3a4150', '#d9d4ca'][i]; ctx.fill();
    text(ctx, p, sx + pad + 110, y + 50, font(28, 800, DISPLAY), C.ink);
    text(ctx, done ? 'Siz: Merhaba! Fiyat listemiz bu linkte.' : 'Fiyat?', sx + pad + 110, y + 90, font(24, 500, UI), done ? C.muted : C.ink);
    // unread dot turns into an accent "Cevaplandı" tag
    if (!done) { ctx.beginPath(); ctx.arc(sx + sw - pad - 14, y + 60, 12, 0, Math.PI * 2); ctx.fillStyle = C.accent; ctx.fill(); }
    else { ctx.save(); ctx.globalAlpha = k; rrect(ctx, sx + sw - pad - 150, y + 14, 150, 40, 20); ctx.fillStyle = C.accent; ctx.fill(); text(ctx, 'Cevaplandı', sx + sw - pad - 75, y + 42, font(20, 500, UI), '#fff', 'center'); ctx.restore(); }
  });
}

const MSGS = [
  { u: 12, t: 'Fiyat?', mine: true },
  { u: 13, t: 'Merhaba! Güncel fiyat listemiz bu linkte. Başka sorunuz olursa yazın.', accent: true, typing: [12.3, 13] },
  { u: 15, t: 'Adresiniz neresi?', mine: true },
  { u: 16, t: 'Konum ve yol tarifi burada. Her gün 09:00 – 22:00 açığız.', typing: [15.3, 16] },
  { u: 18, t: 'Teşekkürler', mine: true },
  { u: 19, t: 'Biz teşekkür ederiz, bekleriz!', typing: [18.3, 19] },
];

function scenePhone(ctx, u) {
  fill(ctx, C.ink);
  const lift = (1 - springU(u, 5.8, SPRING.gentle)) * (H - PH.y + 80);
  label(ctx, 'Instagram DM botu', u < 11.5 ? 'Hepsine aynı anda cevap' : 'Sorulara anında cevap', E.outQuint(prog(u, 6, 6.6)));
  phone(ctx, { lift, bg: '#fff' }, (P) => {
    const k = E.inOutCubic(prog(u, 11.2, 11.7));
    if (k < 1) { ctx.save(); ctx.translate(-k * P.sw * 0.3, 0); inbox(ctx, u, P); ctx.restore(); }
    if (k > 0) { ctx.save(); ctx.translate((1 - k) * P.sw, 0); ctx.fillStyle = C.chat; ctx.fillRect(P.sx, P.sy, P.sw, P.sh); chat(ctx, u, P, MSGS, ['@isletmeniz', 'otomatik yanıt açık']); ctx.restore(); }
  });
}

const KEYS = [['fiyat', 'fiyat listesi gider'], ['adres', 'konum linki gider'], ['randevu', 'randevu formu gider']];
function sceneKeys(ctx, u) {
  fill(ctx, C.ink);
  label(ctx, 'Nasıl çalışıyor?', 'Müşteri bu kelimeyi yazınca:');
  KEYS.forEach(([kw, out], i) => {
    const k = springU(u, 24 + i, SPRING.bouncy);
    if (k <= 0) return;
    const y = 560 + i * 280;
    ctx.save(); ctx.globalAlpha = Math.min(1, k); ctx.translate((1 - k) * -120, 0);
    const f = font(64, 800, DISPLAY); ctx.font = f; const w = ctx.measureText(kw).width + 90;
    rrect(ctx, s.x + 18, y, w, 120, 60); ctx.fillStyle = C.accent; ctx.fill();
    text(ctx, kw, s.x + 63, y + 84, f, '#fff', 'left', -1);
    text(ctx, out, s.x + 22, y + 200, font(48, 500, UI), C.paper);
    ctx.restore();
  });
}

function scene(ctx, u) {
  if (u < 22.6) return scenePhone(ctx, u);
  const k = E.inOutCubic(prog(u, 22.5, 23));
  if (k < 1) { ctx.save(); ctx.translate(-k * W * 1.05, 0); scenePhone(ctx, u); ctx.restore(); }
  ctx.save(); ctx.translate((1 - k) * W * 1.05, 0); sceneKeys(ctx, u); ctx.restore();
}

const HOOK = [['“Fiyat?”', 0], ['“Fiyat ne?”', 1], ['“Kaç TL?”', 2]];
function hookFull(ctx, u) { hook(ctx, u, HOOK, { accentRow: 2 }); hookBadge(ctx, u); }
M.film({
  fonts: FONTS, hits: HITS,
  draw(ctx, u) {
    if (u < 5.8) return hookFull(ctx, u);
    if (u < 29.55) {
      scene(ctx, u);
      if (u < 6.3) { const b = H * (1 - E.inOutCubic(prog(u, 5.8, 6.3))); ctx.save(); ctx.beginPath(); ctx.rect(0, 0, W, b); ctx.clip(); hookFull(ctx, u); ctx.restore(); }
      return;
    }
    endCard(ctx, u, 30, ['Sen işine bak,', 'DM’lere bot baksın.'], ['“DM” yaz, hesabına', 'nasıl kurulur göstereyim.'], scene);
  },
});

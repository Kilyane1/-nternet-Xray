// FindySakarya ilk reel: pure function of time. window.seek(t) paints frame t (see lib/motion.js).
// Timing in beats (u), 120 bpm, 36 beats = 18 s. Plan: docs/shotlist.md.
// İsimsiz, genel örnekler: gerçek işletme adı ya da başka markanın logosu yok.
import * as M from './lib/motion.js';

const { W, H, FORMAT, E, prog, lerp, springU, SPRING, font, layout, glyph, text, fill, rrect, fitSize, wobble } = M;

const C = { ink: '#0e1116', ink2: '#1a1f27', paper: '#f2efe9', accent: '#3d6bff', muted: '#9aa3ae', line: '#d9d4ca', bubble: '#e9e5dc' };
const DISPLAY = 'Display', UI = 'UI';
const s = FORMAT.safe;

const HITS = [
  [0, 'hook 1', 'impact'],
  [1, 'hook 2', 'pop', { pitch: 'A5' }],
  [2, 'hook 3', 'pop', { pitch: 'D6' }],
  [6, 'to web', 'whoosh', { len: 0.5 }],
  [6.5, 'phone lands', 'thud'],
  [8, 'web button', 'tick'],
  [11, 'to whatsapp', 'whoosh', { len: 0.4, from: 600, to: 2400 }],
  [12, 'msg 1', 'blip', { pitch: 'A5' }],
  [13.5, 'bot reply 1', 'pop', { pitch: 'D6' }],
  [15, 'msg 2', 'blip', { pitch: 'A5' }],
  [16, 'bot reply 2', 'pop', { pitch: 'F6' }],
  [17, 'to instagram', 'whoosh', { len: 0.4, from: 2400, to: 600 }],
  [18, 'dm 1', 'blip', { pitch: 'A5' }],
  [19, 'dm reply', 'pop', { pitch: 'D6' }],
  [20.5, 'dm 2', 'blip', { pitch: 'C6' }],
  [21.5, 'dm reply 2', 'pop', { pitch: 'E6' }],
  [23, 'to more', 'whoosh', { len: 0.4 }],
  [24, 'chip 1', 'click'], [24.5, 'chip 2', 'click'], [25, 'chip 3', 'click'], [25.5, 'chip 4', 'click'], [26, 'chip 5', 'click'],
  [30, 'end card', 'impact'],
  [31, 'handle', 'bell', { pitch: 'D6' }],
  [32, 'cta', 'tick'],
];

// ------------------------------------------------ kinetic lines
function lines(ctx, u, rows, { color, accentRow = -1, startY, size, exitAt = null }) {
  const f = font(size, 800, DISPLAY), lineH = size;
  rows.forEach(([str, u0], i) => {
    const L = layout(ctx, str, f, -0.03 * size);
    const base = startY + size * 0.82 + i * lineH;
    L.glyphs.forEach((g, j) => {
      const k = springU(u, u0 - 0.2 + j * 0.025, SPRING.bouncy);
      if (k <= 0) return;
      const ex = exitAt == null ? 0 : E.inBack(prog(u, exitAt + i * 0.06, exitAt + 0.45 + i * 0.06), 1.3);
      ctx.save();
      ctx.beginPath(); ctx.rect(0, base - size * 1.05, W, size * 1.32); ctx.clip();
      glyph(ctx, g.ch, s.x + g.cx, base + (1 - k) * size * 1.1 - ex * size * 1.4, f, i === accentRow ? C.accent : color);
      ctx.restore();
    });
  });
}

// ------------------------------------------------ S1 hook (u 0..6)
function sceneHook(ctx, u) {
  fill(ctx, C.ink);
  const rows = [["Karasu'da", 0], ['işletmen var,', 1], ['dijitalde yok mu?', 2]];
  const size = fitSize(ctx, 'dijitalde yok mu?', 800, DISPLAY, s.w, 200, -0.03);
  lines(ctx, u, rows, { color: C.paper, accentRow: 2, startY: (H - 3 * size) / 2 - 60, size });
}

// ------------------------------------------------ shared chrome: label + phone
function label(ctx, n, title, sub, dx = 0, a = 1) {
  ctx.save(); ctx.globalAlpha = a; ctx.translate(dx, 0);
  text(ctx, n, s.x + 18, 292, font(44, 800, DISPLAY), C.accent);
  text(ctx, title, s.x + 18, 372, font(80, 800, DISPLAY), C.paper, 'left', -2);
  text(ctx, sub, s.x + 18, 430, font(40, 500, UI), C.muted);
  ctx.restore();
}
const PH = { w: 620, x: (W - 620) / 2, y: 490, h: 1280, bez: 18, r: 72 };
function phoneShell(ctx, dx, lift, bg) {
  const x = PH.x + dx, y = PH.y + lift;
  ctx.save(); ctx.shadowColor = 'rgba(0,0,0,.45)'; ctx.shadowBlur = 60; ctx.shadowOffsetY = 30;
  rrect(ctx, x, y, PH.w, PH.h, PH.r); ctx.fillStyle = '#05070a'; ctx.fill(); ctx.restore();
  const sx = x + PH.bez, sy = y + PH.bez, sw = PH.w - 2 * PH.bez, sh = PH.h - 2 * PH.bez;
  ctx.save(); rrect(ctx, sx, sy, sw, sh, PH.r - PH.bez); ctx.clip();
  ctx.fillStyle = bg; ctx.fillRect(sx, sy, sw, sh);
  return { sx, sy, sw, sh, end: () => { ctx.restore(); rrect(ctx, x + PH.w / 2 - 60, y + PH.bez + 14, 120, 30, 15); ctx.fillStyle = '#05070a'; ctx.fill(); } };
}

function wrap(ctx, str, f, maxW) {
  ctx.font = f; const words = str.split(' '); const out = []; let cur = '';
  for (const w of words) { const t = cur ? cur + ' ' + w : w; if (ctx.measureText(t).width > maxW && cur) { out.push(cur); cur = w; } else cur = t; }
  if (cur) out.push(cur); return out;
}
function bubbleSize(ctx, str, maxW) {
  const f = font(30, 500, UI); const L = wrap(ctx, str, f, maxW - 48);
  ctx.font = f; return { f, L, w: Math.min(maxW, Math.max(...L.map((l) => ctx.measureText(l).width)) + 48), h: L.length * 40 + 32 };
}
function bubble(ctx, u, u0, str, x, y, maxW, mine, accentBg) {
  const k = springU(u, u0, SPRING.bouncy);
  const { f, L, w, h } = bubbleSize(ctx, str, maxW);
  if (k <= 0) return;
  const bx = mine ? x + maxW - w : x;
  ctx.save();
  const ox = mine ? bx + w : bx, oy = y + h;
  ctx.translate(ox, oy); ctx.scale(k, k); ctx.translate(-ox, -oy);
  rrect(ctx, bx, y, w, h, 26);
  ctx.fillStyle = accentBg ? C.accent : (mine ? '#ffffff' : C.bubble); ctx.fill();
  L.forEach((l, i) => text(ctx, l, bx + 24, y + 46 + i * 40, f, accentBg ? '#fff' : C.ink));
  ctx.restore();
}
function typing(ctx, u, a, b, x, y) {
  if (u < a || u >= b) return;
  rrect(ctx, x, y, 120, 60, 26); ctx.fillStyle = C.bubble; ctx.fill();
  for (let i = 0; i < 3; i++) {
    const ph = Math.sin((u - a) * Math.PI * 2 - i * 0.9) * 0.5 + 0.5;
    ctx.beginPath(); ctx.arc(x + 34 + i * 26, y + 30 - ph * 6, 7, 0, Math.PI * 2); ctx.fillStyle = M.mix(C.muted, C.ink, ph); ctx.fill();
  }
}

// ------------------------------------------------ web sitesi: a generic site drawn as blocks
function screenWeb(ctx, u, P) {
  const { sx, sy, sw } = P, pad = 34;
  text(ctx, 'İşletmenizin adı', sx + pad, sy + 110, font(34, 800, DISPLAY), C.ink);
  rrect(ctx, sx + sw - pad - 120, sy + 74, 120, 54, 27); ctx.fillStyle = C.accent; ctx.fill();
  text(ctx, 'Ara', sx + sw - pad - 60, sy + 110, font(28, 500, UI), '#fff', 'center');
  const hy = sy + 160, hh = 380;
  const g = ctx.createLinearGradient(sx, hy, sx + sw, hy + hh); g.addColorStop(0, '#26324a'); g.addColorStop(1, '#3d6bff');
  ctx.fillStyle = g; ctx.fillRect(sx, hy, sw, hh);
  text(ctx, 'Karasu’da', sx + pad, hy + hh - 120, font(52, 800, DISPLAY), '#fff');
  text(ctx, 'sizi bulsunlar.', sx + pad, hy + hh - 62, font(52, 800, DISPLAY), '#fff');
  const press = u >= 8 ? 1 - 0.07 * Math.abs(wobble(M.TS(u) - M.TS(8), 3, 6)) : 1;
  const by = hy + hh + 40;
  ctx.save(); const cx = sx + pad + 220, cy = by + 40; ctx.translate(cx, cy); ctx.scale(press, press); ctx.translate(-cx, -cy);
  rrect(ctx, sx + pad, by, 440, 80, 40); ctx.fillStyle = C.ink; ctx.fill();
  text(ctx, 'WhatsApp’tan yazın', sx + pad + 220, by + 52, font(30, 500, UI), '#fff', 'center');
  ctx.restore();
  ['Adres ve yol tarifi', 'Çalışma saatleri', 'Menü ve hizmetler', 'Fotoğraflar'].forEach((r, i) => {
    const y = by + 140 + i * 96;
    const k = E.outQuint(prog(u, 7 + i * 0.25, 7.6 + i * 0.25));
    if (k <= 0) return;
    ctx.save(); ctx.globalAlpha = k; ctx.translate((1 - k) * 60, 0);
    ctx.beginPath(); ctx.arc(sx + pad + 22, y + 22, 22, 0, Math.PI * 2); ctx.fillStyle = C.accent; ctx.fill();
    text(ctx, r, sx + pad + 66, y + 34, font(32, 500, UI), C.ink);
    ctx.fillStyle = C.line; ctx.fillRect(sx + pad, y + 68, sw - 2 * pad, 2);
    ctx.restore();
  });
}

// ------------------------------------------------ chat screen (bot demos)
function screenChat(ctx, u, P, msgs, head) {
  const { sx, sy, sw } = P, pad = 28;
  ctx.fillStyle = C.ink2; ctx.fillRect(sx, sy, sw, 150);
  ctx.beginPath(); ctx.arc(sx + pad + 34, sy + 96, 34, 0, Math.PI * 2); ctx.fillStyle = C.accent; ctx.fill();
  text(ctx, head[0], sx + pad + 84, sy + 92, font(32, 800, DISPLAY), '#fff');
  text(ctx, head[1], sx + pad + 84, sy + 128, font(24, 500, UI), C.muted);
  let y = sy + 190;
  const maxW = sw * 0.8;
  for (const m of msgs) {
    if (m.typing) typing(ctx, u, m.typing[0], m.typing[1], sx + pad, y);
    if (u < m.u - 0.05) break;
    const { h } = bubbleSize(ctx, m.t, maxW);
    bubble(ctx, u, m.u, m.t, m.mine ? sx + sw - pad - maxW : sx + pad, y, maxW, m.mine, m.accent);
    y += h + 22;
  }
}

// ------------------------------------------------ more services
const MORE = ['Google İşletme profili', 'QR kodlu dijital menü', 'Online randevu sistemi', 'Instagram gönderi tasarımı', 'Logo ve kartvizit'];
function sceneMore(ctx, u, dx) {
  ctx.save(); ctx.translate(dx, 0);
  label(ctx, '4/4', 'Ve daha fazlası', 'İşletmene ne lazımsa');
  MORE.forEach((m, i) => {
    const k = springU(u, 24 + i * 0.5, SPRING.bouncy);
    if (k <= 0) return;
    const y = 560 + i * 196;
    const f = font(56, 800, DISPLAY);
    ctx.font = f; const w = Math.min(s.w, ctx.measureText(m).width + 140);
    ctx.save(); ctx.translate(s.x + 18, y + 60); ctx.scale(k, k); ctx.rotate((1 - k) * -0.15); ctx.translate(-(s.x + 18), -(y + 60));
    rrect(ctx, s.x + 18, y, w, 140, 70); ctx.fillStyle = i % 2 ? C.ink2 : C.paper; ctx.fill();
    ctx.beginPath(); ctx.arc(s.x + 78, y + 70, 16, 0, Math.PI * 2); ctx.fillStyle = C.accent; ctx.fill();
    text(ctx, m, s.x + 112, y + 90, f, i % 2 ? C.paper : C.ink, 'left', -1);
    ctx.restore();
  });
  ctx.restore();
}

const SEGS = [
  { u0: 6, n: '1/4', title: 'Web sitesi', sub: 'Telefonda hızlı, Google’da görünür', bg: '#ffffff', draw: screenWeb },
  { u0: 11, n: '2/4', title: 'WhatsApp botu', sub: 'Gece 2’de bile müşteriye cevap', bg: '#f4f1ea',
    draw: (ctx, u, P) => screenChat(ctx, u, P, [
      { u: 12, t: 'Merhaba, yarın açık mısınız?', mine: true },
      { u: 13.5, t: 'Merhaba! Yarın 09:00 – 22:00 açığız. Masa ayırtmak ister misiniz?', typing: [12.5, 13.5] },
      { u: 15, t: 'Evet, 4 kişi 20:00', mine: true },
      { u: 16, t: 'Tamam, yarın 20:00 için 4 kişilik masanız ayrıldı.', accent: true, typing: [15.3, 16] },
    ], ['İşletmeniz', 'otomatik yanıt açık']) },
  { u0: 17, n: '3/4', title: 'Instagram DM botu', sub: '“Fiyat?” yazana anında cevap', bg: '#f4f1ea',
    draw: (ctx, u, P) => screenChat(ctx, u, P, [
      { u: 18, t: 'Fiyat?', mine: true },
      { u: 19, t: 'Merhaba! Güncel fiyat listemiz ve menümüz bu linkte.', accent: true, typing: [18.3, 19] },
      { u: 20.5, t: 'Kaçta kapanıyorsunuz?', mine: true },
      { u: 21.5, t: 'Her gün 22:00’ye kadar açığız, bekleriz!', typing: [20.8, 21.5] },
    ], ['@isletmeniz', 'mesajlar']) },
  { u0: 23, more: true },
];
function sceneServices(ctx, u) {
  fill(ctx, C.ink);
  const whip = (u0) => E.inOutCubic(prog(u, u0 - 0.5, u0));
  for (let i = 0; i < SEGS.length; i++) {
    const d = SEGS[i];
    const inW = i === 0 ? 1 : whip(d.u0);
    const outW = i === SEGS.length - 1 ? 0 : whip(SEGS[i + 1].u0);
    if (inW <= 0 || outW >= 1) continue;
    const dx = (1 - inW) * W * 1.05 - outW * W * 1.05;
    if (d.more) { sceneMore(ctx, u, dx); continue; }
    const lift = i === 0 ? (1 - springU(u, 5.8, SPRING.gentle)) * (H - PH.y + 80) : 0;
    label(ctx, d.n, d.title, d.sub, dx, i === 0 ? E.outQuint(prog(u, 6, 6.6)) : 1);
    ctx.save(); // phone drawn at 620 wide, scaled up so the screen reads on a phone; its empty bottom runs off-frame
    const ox = W / 2 + dx, oy = PH.y + lift; ctx.translate(ox, oy); ctx.scale(1.32, 1.32); ctx.translate(-ox, -oy);
    const P = phoneShell(ctx, dx, lift, d.bg);
    d.draw(ctx, u, P);
    P.end();
    ctx.restore();
  }
}

// ------------------------------------------------ end card (u 30..36)
function sceneEnd(ctx, u) {
  const k = E.outQuint(prog(u, 29.55, 30.02));
  if (u < 30.02) sceneServices(ctx, u);
  const top = lerp(H, 0, k);
  ctx.save(); ctx.beginPath(); ctx.rect(0, top, W, H - top); ctx.clip();
  ctx.fillStyle = C.paper; ctx.fillRect(0, top, W, H - top);
  ctx.translate(0, top);
  const size = fitSize(ctx, 'Senin işletmen', 800, DISPLAY, s.w, 170, -0.03);
  const top0 = s.y + (s.h - (2 * size + 320)) / 2;
  lines(ctx, u, [['Senin işletmen', 30], ['sıradaki.', 30.5]], { color: C.ink, accentRow: 1, startY: top0, size });
  const hp = springU(u, 31, SPRING.bouncy);
  if (hp > 0) {
    const y = top0 + size * 2 + 130;
    ctx.save(); ctx.translate(0, (1 - hp) * 50); ctx.globalAlpha = Math.min(1, hp);
    rrect(ctx, s.x + 10, y - 70, 640, 104, 52); ctx.fillStyle = C.ink; ctx.fill();
    text(ctx, '@findysakarya', s.x + 50, y, font(58, 800, DISPLAY), C.paper, 'left', -1);
    ctx.restore();
  }
  const cp = E.outQuint(prog(u, 32, 32.6));
  if (cp > 0) {
    const y = top0 + size * 2 + 250;
    ctx.save(); ctx.globalAlpha = cp; ctx.translate(0, (1 - cp) * 30);
    text(ctx, 'Ücretsiz örnek tasarım için', s.x + 14, y, font(48, 500, UI), C.ink);
    text(ctx, 'DM at, işletmene özel hazırlayayım.', s.x + 14, y + 64, font(48, 500, UI), C.ink);
    ctx.restore();
  }
  ctx.restore();
}

M.film({
  fonts: [font(100, 800, DISPLAY), font(40, 500, UI)],
  hits: HITS,
  draw(ctx, u) {
    if (u < 5.8) sceneHook(ctx, u);
    else if (u < 29.55) {
      sceneServices(ctx, u);
      if (u < 6.3) { // hook panel lifts away as the phone rises
        const bottom = H * (1 - E.inOutCubic(prog(u, 5.8, 6.3)));
        ctx.save(); ctx.beginPath(); ctx.rect(0, 0, W, bottom); ctx.clip(); sceneHook(ctx, u); ctx.restore();
      }
    } else sceneEnd(ctx, u);
  },
});

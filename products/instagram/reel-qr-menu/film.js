// FindySakarya reel 3: QR kodlu dijital menü. 36 beats @120 bpm = 18 s. Generic, unnamed example.
import * as M from './lib/motion.js';
import { C, DISPLAY, UI, s, FONTS, hook, label, PH, phone, endCard } from './lib/kit.js';
const { W, H, E, prog, lerp, springU, SPRING, font, text, fill, rrect } = M;

const HITS = [
  [0, 'hook 1', 'impact'], [1, 'hook 2', 'pop', { pitch: 'A5' }], [2, 'hook 3', 'pop', { pitch: 'D6' }],
  [6, 'card in', 'whoosh', { len: 0.5 }], [8, 'phone up', 'whoosh', { len: 0.4, from: 600, to: 2400 }],
  [9.5, 'scan', 'tick'], [10, 'menu opens', 'pop', { pitch: 'F6' }],
  [13, 'tab 2', 'click'], [16, 'tab 3', 'click'], [19, 'price edit', 'blip', { pitch: 'A5' }], [20, 'price set', 'pop', { pitch: 'D6' }],
  [23, 'to chips', 'whoosh', { len: 0.4 }], [24, 'c1', 'click'], [25, 'c2', 'click'], [26, 'c3', 'click'], [27, 'c4', 'click'],
  [30, 'end', 'impact'], [31, 'handle', 'bell', { pitch: 'D6' }], [32, 'cta', 'tick'],
];

// deterministic stand-in QR pattern (not a scannable code): 21x21 modules, three finder squares
function qr(ctx, x, y, size, fg = C.ink) {
  const n = 21, m = size / n;
  const finder = (i, j) => (i < 7 && j < 7) || (i < 7 && j >= n - 7) || (i >= n - 7 && j < 7);
  ctx.fillStyle = fg;
  for (let i = 0; i < n; i++) for (let j = 0; j < n; j++) {
    if (finder(i, j)) continue;
    const h = Math.sin(i * 12.9898 + j * 78.233) * 43758.5453;
    if (h - Math.floor(h) > 0.52) ctx.fillRect(x + j * m, y + i * m, m + 0.5, m + 0.5);
  }
  for (const [fi, fj] of [[0, 0], [0, n - 7], [n - 7, 0]]) {
    ctx.fillRect(x + fj * m, y + fi * m, 7 * m, 7 * m);
    ctx.fillStyle = '#fff'; ctx.fillRect(x + (fj + 1) * m, y + (fi + 1) * m, 5 * m, 5 * m);
    ctx.fillStyle = fg; ctx.fillRect(x + (fj + 2) * m, y + (fi + 2) * m, 3 * m, 3 * m);
  }
}

function tableCard(ctx, u) {
  const k = springU(u, 6, SPRING.bouncy);
  const w = 640, h = 860, x = (W - w) / 2, y = 560 + (1 - k) * 900;
  ctx.save(); ctx.shadowColor = 'rgba(0,0,0,.5)'; ctx.shadowBlur = 50; ctx.shadowOffsetY = 24;
  rrect(ctx, x, y, w, h, 36); ctx.fillStyle = '#fff'; ctx.fill(); ctx.restore();
  text(ctx, 'Menü için', x + w / 2, y + 120, font(60, 800, DISPLAY), C.ink, 'center', -1);
  text(ctx, 'okutun', x + w / 2, y + 190, font(60, 800, DISPLAY), C.accent, 'center', -1);
  qr(ctx, x + 120, y + 260, 400);
  text(ctx, 'Masa 4', x + w / 2, y + 780, font(34, 500, UI), C.muted, 'center');
}

const TABS = ['Kahvaltı', 'Ana yemek', 'Tatlı', 'İçecek'];
const ITEMS = [
  [['Serpme kahvaltı', '2 kişilik'], ['Menemen', 'Tereyağlı'], ['Gözleme', 'Peynirli']],
  [['Köfte', 'Pilav ve salata ile'], ['Tavuk şiş', 'Közlenmiş biber'], ['Mantı', 'Yoğurtlu']],
  [['Sütlaç', 'Fırında'], ['Künefe', 'Sıcak servis'], ['Kazandibi', 'Günlük']],
];
function menuScreen(ctx, u, P) {
  const { sx, sy, sw } = P, pad = 30;
  ctx.fillStyle = '#fff'; ctx.fillRect(sx, sy, sw, P.sh);
  text(ctx, 'Menü', sx + pad, sy + 120, font(54, 800, DISPLAY), C.ink, 'left', -1);
  text(ctx, 'İşletmenizin adı', sx + pad, sy + 164, font(26, 500, UI), C.muted);
  const tab = u < 13 ? 0 : u < 16 ? 1 : 2;
  let tx = sx + pad;
  ctx.font = font(26, 500, UI);
  TABS.forEach((t, i) => {
    const w = ctx.measureText(t).width + 40;
    rrect(ctx, tx, sy + 200, w, 56, 28); ctx.fillStyle = i === tab ? C.ink : C.bubble; ctx.fill();
    text(ctx, t, tx + 20, sy + 237, font(26, 500, UI), i === tab ? '#fff' : C.ink);
    tx += w + 12;
  });
  const t0 = [10, 13, 16][tab];
  ITEMS[tab].forEach(([name, desc], i) => {
    const k = E.outQuint(prog(u, t0 + 0.1 + i * 0.12, t0 + 0.6 + i * 0.12));
    const y = sy + 300 + i * 150;
    ctx.save(); ctx.globalAlpha = k; ctx.translate((1 - k) * 50, 0);
    rrect(ctx, sx + pad, y, 110, 110, 22); ctx.fillStyle = [C.accent, '#26324a', '#c9c2b4'][i]; ctx.fill();
    text(ctx, name, sx + pad + 136, y + 44, font(32, 800, DISPLAY), C.ink, 'left', -0.5);
    text(ctx, desc, sx + pad + 136, y + 86, font(24, 500, UI), C.muted);
    ctx.fillStyle = C.line; ctx.fillRect(sx + pad, y + 132, sw - 2 * pad, 2);
    if (tab === 2) { // sample prices; the first one changes when the owner edits it
      const ch = i === 0 && u >= 19.6, hi = i === 0 ? Math.max(0, 1 - Math.abs(u - 19.8) / 1.2) : 0;
      if (hi > 0) { rrect(ctx, sx + sw - pad - 150, y + 12, 150, 48, 24); ctx.fillStyle = `rgba(61,107,255,${0.18 * hi})`; ctx.fill(); }
      text(ctx, ch ? '100 TL' : ['90 TL', '140 TL', '95 TL'][i], sx + sw - pad - 14, y + 46, font(30, 800, DISPLAY), ch ? C.accent : C.ink, 'right');
    }
    ctx.restore();
  });
  // price update toast
  const tp = springU(u, 19, SPRING.bouncy);
  if (tp > 0 && u < 23) {
    const y = sy + 790;
    ctx.save(); ctx.globalAlpha = Math.min(1, tp); ctx.translate(0, (1 - tp) * 60);
    rrect(ctx, sx + pad, y, sw - 2 * pad, 170, 28); ctx.fillStyle = C.ink; ctx.fill();
    text(ctx, 'Fiyat güncellendi', sx + pad + 30, y + 60, font(32, 800, DISPLAY), '#fff');
    text(ctx, 'Tüm masalarda anında yeni fiyat', sx + pad + 30, y + 110, font(24, 500, UI), C.muted);
    ctx.restore();
  }
}

function cameraScreen(ctx, u, P) {
  const { sx, sy, sw, sh } = P;
  ctx.fillStyle = '#1d1f22'; ctx.fillRect(sx, sy, sw, sh);
  const q = 340, qx = sx + (sw - q) / 2, qy = sy + 280;
  ctx.fillStyle = '#fff'; ctx.fillRect(qx - 30, qy - 30, q + 60, q + 60);
  qr(ctx, qx, qy, q);
  ctx.strokeStyle = C.accent; ctx.lineWidth = 10; ctx.lineCap = 'round';
  const c = 70, o = 50;
  for (const [ax, ay, dx, dy] of [[qx - o, qy - o, 1, 1], [qx + q + o, qy - o, -1, 1], [qx - o, qy + q + o, 1, -1], [qx + q + o, qy + q + o, -1, -1]]) {
    ctx.beginPath(); ctx.moveTo(ax, ay + dy * c); ctx.lineTo(ax, ay); ctx.lineTo(ax + dx * c, ay); ctx.stroke();
  }
  const ly = qy - o + (q + 2 * o) * E.inOutSine(prog(u, 8.6, 9.6));
  ctx.fillStyle = 'rgba(61,107,255,.8)'; ctx.fillRect(qx - o, ly, q + 2 * o, 6);
  text(ctx, 'Kamerayı QR koda tut', sx + sw / 2, sy + 820, font(28, 500, UI), '#fff', 'center');
}

function scenePhone(ctx, u) {
  fill(ctx, C.ink);
  const a = E.outQuint(prog(u, 6, 6.6));
  label(ctx, 'QR menü', u < 18.5 ? 'Masada kâğıt yok, menü telefonda' : 'Fiyat değişti mi? Telefondan güncelle', a);
  const cardOut = E.inOutCubic(prog(u, 7.6, 8.3));
  if (cardOut < 1) { ctx.save(); ctx.translate(0, -cardOut * 200); ctx.globalAlpha = 1 - cardOut; tableCard(ctx, u); ctx.restore(); }
  if (u < 7.6) return;
  const lift = (1 - springU(u, 7.6, SPRING.gentle)) * (H - PH.y + 80);
  phone(ctx, { lift, bg: '#fff' }, (P) => {
    if (u < 10) cameraScreen(ctx, u, P);
    else { const k = E.outQuint(prog(u, 10, 10.4)); ctx.save(); ctx.globalAlpha = k; menuScreen(ctx, u, P); ctx.restore(); if (k < 1) { ctx.save(); ctx.globalAlpha = 1 - k; cameraScreen(ctx, u, P); ctx.restore(); } }
  });
}

const CHIPS = ['Baskı masrafı yok', 'Fotoğraflı ürünler', 'Türkçe ve İngilizce', 'Her telefonda açılır'];
function sceneChips(ctx, u) {
  fill(ctx, C.ink);
  label(ctx, 'Neden QR menü?', 'Kâğıt menüye göre');
  CHIPS.forEach((m, i) => {
    const k = springU(u, 24 + i, SPRING.bouncy);
    if (k <= 0) return;
    const y = 560 + i * 196, f = font(56, 800, DISPLAY);
    ctx.font = f; const w = Math.min(s.w, ctx.measureText(m).width + 140);
    ctx.save(); ctx.translate(s.x + 18, y + 70); ctx.scale(k, k); ctx.rotate((1 - k) * -0.15); ctx.translate(-(s.x + 18), -(y + 70));
    rrect(ctx, s.x + 18, y, w, 140, 70); ctx.fillStyle = i % 2 ? C.ink2 : C.paper; ctx.fill();
    ctx.beginPath(); ctx.arc(s.x + 78, y + 70, 16, 0, Math.PI * 2); ctx.fillStyle = C.accent; ctx.fill();
    text(ctx, m, s.x + 112, y + 90, f, i % 2 ? C.paper : C.ink, 'left', -1);
    ctx.restore();
  });
}

function scene(ctx, u) {
  if (u < 22.6) return scenePhone(ctx, u);
  const k = E.inOutCubic(prog(u, 22.5, 23));
  if (k < 1) { ctx.save(); ctx.translate(-k * W * 1.05, 0); scenePhone(ctx, u); ctx.restore(); }
  ctx.save(); ctx.translate((1 - k) * W * 1.05, 0); sceneChips(ctx, u); ctx.restore();
}

const HOOK = [['Menü yıprandı,', 0], ['fiyat değişti,', 1], ['yine mi bastıracaksın?', 2]];
M.film({
  fonts: FONTS, hits: HITS,
  draw(ctx, u) {
    if (u < 5.8) return hook(ctx, u, HOOK, { accentRow: 2 });
    if (u < 29.55) {
      scene(ctx, u);
      if (u < 6.3) { const b = H * (1 - E.inOutCubic(prog(u, 5.8, 6.3))); ctx.save(); ctx.beginPath(); ctx.rect(0, 0, W, b); ctx.clip(); hook(ctx, u, HOOK, { accentRow: 2 }); ctx.restore(); }
      return;
    }
    endCard(ctx, u, 30, ['Menün', 'telefonda olsun.'], ['“MENÜ” yaz, işletmene', 'örnek hazırlayayım.'], scene);
  },
});

// FindySakarya reel kit: shared pieces for the series (palette, kinetic lines, phone, chat bubbles, end card).
import * as M from './motion.js';
const { W, H, FORMAT, E, prog, lerp, springU, SPRING, font, layout, glyph, text, fill, rrect, fitSize } = M;

export const C = { ink: '#0e1116', ink2: '#1a1f27', paper: '#f2efe9', accent: '#3d6bff', muted: '#9aa3ae', line: '#d9d4ca', bubble: '#e9e5dc', chat: '#f4f1ea' };
export const DISPLAY = 'Display', UI = 'UI';
export const s = FORMAT.safe;
export const FONTS = [font(100, 800, DISPLAY), font(40, 500, UI)];

// per-glyph spring-up lines. rows: [[str, beat], ...]
export function lines(ctx, u, rows, { color, accentRow = -1, startY, size, exitAt = null, x = s.x }) {
  const f = font(size, 800, DISPLAY);
  rows.forEach(([str, u0], i) => {
    const L = layout(ctx, str, f, -0.03 * size);
    const base = startY + size * 0.82 + i * size;
    L.glyphs.forEach((g, j) => {
      const k = springU(u, u0 - 0.2 + j * 0.025, SPRING.bouncy);
      if (k <= 0) return;
      const ex = exitAt == null ? 0 : E.inBack(prog(u, exitAt + i * 0.06, exitAt + 0.45 + i * 0.06), 1.3);
      ctx.save();
      ctx.beginPath(); ctx.rect(0, base - size * 1.05, W, size * 1.32); ctx.clip();
      glyph(ctx, g.ch, x + g.cx, base + (1 - k) * size * 1.1 - ex * size * 1.4, f, i === accentRow ? C.accent : color);
      ctx.restore();
    });
  });
}

// full-screen hook: rows centred vertically, sized to the longest row
export function hook(ctx, u, rows, { bg = C.ink, color = C.paper, accentRow = -1, max = 200 } = {}) {
  fill(ctx, bg);
  const longest = rows.reduce((a, r) => (r[0].length > a.length ? r[0] : a), '');
  const size = fitSize(ctx, longest, 800, DISPLAY, s.w, max, -0.03);
  lines(ctx, u, rows, { color, accentRow, startY: (H - rows.length * size) / 2 - 60, size });
}

export function label(ctx, title, sub, a = 1) {
  ctx.save(); ctx.globalAlpha = a;
  text(ctx, title, s.x + 18, 360, font(80, 800, DISPLAY), C.paper, 'left', -2);
  text(ctx, sub, s.x + 18, 420, font(40, 500, UI), C.muted);
  ctx.restore();
}

// phone drawn 620 wide at PH.y, scaled 1.32 about its top centre; bottom runs off-frame
export const PH = { w: 620, x: (W - 620) / 2, y: 490, h: 1280, bez: 18, r: 72, k: 1.32 };
export function phone(ctx, { dx = 0, lift = 0, bg = '#fff', y = PH.y }, draw) {
  ctx.save();
  const ox = W / 2 + dx, oy = y + lift; ctx.translate(ox, oy); ctx.scale(PH.k, PH.k); ctx.translate(-ox, -oy);
  const x = PH.x + dx, yy = y + lift;
  ctx.save(); ctx.shadowColor = 'rgba(0,0,0,.45)'; ctx.shadowBlur = 60; ctx.shadowOffsetY = 30;
  rrect(ctx, x, yy, PH.w, PH.h, PH.r); ctx.fillStyle = '#05070a'; ctx.fill(); ctx.restore();
  const P = { sx: x + PH.bez, sy: yy + PH.bez, sw: PH.w - 2 * PH.bez, sh: PH.h - 2 * PH.bez };
  ctx.save(); rrect(ctx, P.sx, P.sy, P.sw, P.sh, PH.r - PH.bez); ctx.clip();
  ctx.fillStyle = bg; ctx.fillRect(P.sx, P.sy, P.sw, P.sh);
  draw(P);
  ctx.restore();
  rrect(ctx, x + PH.w / 2 - 60, yy + PH.bez + 14, 120, 30, 15); ctx.fillStyle = '#05070a'; ctx.fill();
  ctx.restore();
}

export function wrap(ctx, str, f, maxW) {
  ctx.font = f; const words = str.split(' '); const out = []; let cur = '';
  for (const w of words) { const t = cur ? cur + ' ' + w : w; if (ctx.measureText(t).width > maxW && cur) { out.push(cur); cur = w; } else cur = t; }
  if (cur) out.push(cur); return out;
}
export function bubbleSize(ctx, str, maxW) {
  const f = font(30, 500, UI); const L = wrap(ctx, str, f, maxW - 48);
  ctx.font = f; return { f, L, w: Math.min(maxW, Math.max(...L.map((l) => ctx.measureText(l).width)) + 48), h: L.length * 40 + 32 };
}
export function bubble(ctx, u, u0, str, x, y, maxW, mine, accentBg) {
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
export function typing(ctx, u, a, b, x, y) {
  if (u < a || u >= b) return;
  rrect(ctx, x, y, 120, 60, 26); ctx.fillStyle = C.bubble; ctx.fill();
  for (let i = 0; i < 3; i++) {
    const ph = Math.sin((u - a) * Math.PI * 2 - i * 0.9) * 0.5 + 0.5;
    ctx.beginPath(); ctx.arc(x + 34 + i * 26, y + 30 - ph * 6, 7, 0, Math.PI * 2); ctx.fillStyle = M.mix(C.muted, C.ink, ph); ctx.fill();
  }
}
// chat screen; msgs: {u, t, mine, accent, typing:[a,b]}. Scrolls up so the newest bubble stays in view.
export function chat(ctx, u, P, msgs, head, { maxBottom = 1000 } = {}) {
  const { sx, sy, sw } = P, pad = 28, maxW = sw * 0.8;
  let total = 0;
  for (const m of msgs) { if (u < m.u - 0.05) break; total += bubbleSize(ctx, m.t, maxW).h + 22; }
  const scroll = Math.max(0, sy + 190 + total - (sy + maxBottom));
  let y = sy + 190 - scroll;
  for (const m of msgs) {
    if (m.typing) typing(ctx, u, m.typing[0], m.typing[1], sx + pad, y);
    if (u < m.u - 0.05) break;
    const { h } = bubbleSize(ctx, m.t, maxW);
    bubble(ctx, u, m.u, m.t, m.mine ? sx + sw - pad - maxW : sx + pad, y, maxW, m.mine, m.accent);
    y += h + 22;
  }
  ctx.fillStyle = C.ink2; ctx.fillRect(sx, sy, sw, 150);
  ctx.beginPath(); ctx.arc(sx + pad + 34, sy + 96, 34, 0, Math.PI * 2); ctx.fillStyle = C.accent; ctx.fill();
  text(ctx, head[0], sx + pad + 84, sy + 92, font(32, 800, DISPLAY), '#fff');
  text(ctx, head[1], sx + pad + 84, sy + 128, font(24, 500, UI), C.muted);
}

// paper wipe-up end card. from = beat the wipe lands. under(ctx,u) draws the outgoing scene.
export function endCard(ctx, u, from, rows, cta, under) {
  const k = E.outQuint(prog(u, from - 0.45, from + 0.02));
  if (u < from + 0.02) under(ctx, u);
  const top = lerp(H, 0, k);
  ctx.save(); ctx.beginPath(); ctx.rect(0, top, W, H - top); ctx.clip();
  ctx.fillStyle = C.paper; ctx.fillRect(0, top, W, H - top);
  ctx.translate(0, top);
  const longest = rows.reduce((a, r) => (r.length > a.length ? r : a), '');
  const size = fitSize(ctx, longest, 800, DISPLAY, s.w, 170, -0.03);
  const top0 = s.y + (s.h - (rows.length * size + 320)) / 2;
  lines(ctx, u, rows.map((r, i) => [r, from + i * 0.5]), { color: C.ink, accentRow: rows.length - 1, startY: top0, size });
  const yb = top0 + size * rows.length;
  const hp = springU(u, from + 1, SPRING.bouncy);
  if (hp > 0) {
    ctx.save(); ctx.translate(0, (1 - hp) * 50); ctx.globalAlpha = Math.min(1, hp);
    rrect(ctx, s.x + 10, yb + 60, 640, 104, 52); ctx.fillStyle = C.ink; ctx.fill();
    text(ctx, '@findysakarya', s.x + 50, yb + 130, font(58, 800, DISPLAY), C.paper, 'left', -1);
    ctx.restore();
  }
  const cp = E.outQuint(prog(u, from + 2, from + 2.6));
  if (cp > 0) {
    ctx.save(); ctx.globalAlpha = cp; ctx.translate(0, (1 - cp) * 30);
    cta.forEach((c, i) => text(ctx, c, s.x + 14, yb + 250 + i * 64, font(48, 500, UI), C.ink));
    ctx.restore();
  }
  ctx.restore();
}

// =====================================================================
// NEXUS ARENA · NXPX — placeholders de pixel art (avatares 32×32 y mascotas 24×24)
// Mientras no existan los sprites reales, cada jugador/mascota obtiene uno generado
// a partir de una semilla (su id). Cuando lleguen los dibujos, solo se cambia
// NXPX.sheet(...) por el sprite sheet real: la API para la app no cambia.
//
// Uso:
//   NXPX.avatar(contenedor, { seed:'mwhg9zxxvpv', size:96 })   → avatar animado
//   NXPX.pet(contenedor,    { seed:'renito', size:64 })        → mascota animada
//   NXPX.png('avatar', seed) / NXPX.png('pet', seed)           → imagen fija (listas, chips)
// =====================================================================
(function (G) {
  const rng = s => { let h = 2166136261; for (const c of String(s)) h = Math.imul(h ^ c.charCodeAt(0), 16777619); return () => ((h = Math.imul(h ^ (h >>> 15), 2246822507) ^ Math.imul(h ^ (h >>> 13), 3266489909)) >>> 0) / 4294967296; };
  const pick = (r, a) => a[Math.floor(r() * a.length)];
  const SKIN = ['#f6d2b0', '#e8b48c', '#c98d62', '#9a6440', '#6e4329', '#ffd9c4'];
  const HAIR = ['#2b1d16', '#5a3a22', '#a8642d', '#e8c060', '#d9d9e0', '#ff7772', '#73dbe4', '#b98cff', '#4fd6b8', '#1d2440'];
  const CLOTH = ['#ffc266', '#73dbe4', '#ff7772', '#4fd6b8', '#b98cff', '#5aa9ff', '#e8e8e8', '#343c43', '#ff9ad5'];
  const OUT = '#0b0d10';

  // ---- dibujar en una matriz ----
  function grid(w, h) { return Array.from({ length: h }, () => Array(w).fill(null)); }
  function rect(g, x, y, w, h, c) { for (let j = y; j < y + h; j++) for (let i = x; i < x + w; i++) if (g[j] && i >= 0 && i < g[0].length) g[j][i] = c; }
  function px(g, x, y, c) { if (g[y] && x >= 0 && x < g[0].length) g[y][x] = c; }
  function outline(g) {
    const H = g.length, W = g[0].length, o = grid(W, H);
    for (let y = 0; y < H; y++) for (let x = 0; x < W; x++) {
      if (g[y][x]) { o[y][x] = g[y][x]; continue; }
      if ([[1, 0], [-1, 0], [0, 1], [0, -1]].some(([a, b]) => g[y + b] && g[y + b][x + a] && g[y + b][x + a] !== OUT)) o[y][x] = OUT;
    }
    return o;
  }
  function shade(c, k) { const n = parseInt(c.slice(1), 16), f = v => Math.max(0, Math.min(255, Math.round(v * k))); return '#' + [n >> 16, n >> 8 & 255, n & 255].map(f).map(v => v.toString(16).padStart(2, '0')).join(''); }

  // ---- avatar 32×32: capas cuerpo · cabeza · pelo · ojos · accesorio ----
  function avatarSpec(seed) {
    const r = rng(seed);
    return { skin: pick(r, SKIN), hair: pick(r, HAIR), cloth: pick(r, CLOTH), cloth2: pick(r, CLOTH), style: Math.floor(r() * 4), acc: Math.floor(r() * 5), eye: r() < .2 ? '#73dbe4' : OUT };
  }
  function avatarFrame(s, f) { // f: 0 normal · 1 respira (cabeza baja 1px) · 2 parpadeo
    const g = grid(32, 32), dy = f === 1 ? 1 : 0;
    // cuerpo
    rect(g, 8, 24, 16, 8, s.cloth); rect(g, 6, 26, 2, 6, s.cloth); rect(g, 24, 26, 2, 6, s.cloth);
    rect(g, 13, 24, 6, 2, shade(s.cloth, .8)); rect(g, 15, 26, 2, 6, s.cloth2);
    rect(g, 13, 21 + dy, 6, 3, shade(s.skin, .85)); // cuello
    // cabeza
    rect(g, 9, 7 + dy, 14, 14, s.skin); rect(g, 8, 9 + dy, 1, 10, s.skin); rect(g, 23, 9 + dy, 1, 10, s.skin);
    rect(g, 10, 19 + dy, 12, 1, shade(s.skin, .88));
    // ojos y boca
    if (f === 2) { rect(g, 12, 14 + dy, 3, 1, OUT); rect(g, 18, 14 + dy, 3, 1, OUT); }
    else { rect(g, 12, 13 + dy, 2, 3, s.eye); rect(g, 18, 13 + dy, 2, 3, s.eye); px(g, 12, 13 + dy, '#ffffff'); px(g, 18, 13 + dy, '#ffffff'); }
    rect(g, 15, 18 + dy, 2, 1, shade(s.skin, .6));
    px(g, 11, 16 + dy, shade(s.skin, .92)); px(g, 21, 16 + dy, shade(s.skin, .92));
    // pelo (4 estilos)
    const H = s.hair, h2 = shade(H, 1.25);
    rect(g, 9, 5 + dy, 14, 4, H); rect(g, 8, 7 + dy, 16, 2, H);
    if (s.style === 0) { rect(g, 8, 9 + dy, 2, 5, H); rect(g, 22, 9 + dy, 2, 5, H); }
    if (s.style === 1) { rect(g, 7, 7 + dy, 3, 12, H); rect(g, 22, 7 + dy, 3, 12, H); }
    if (s.style === 2) { for (let i = 0; i < 5; i++) rect(g, 9 + i * 3, 3 + dy - (i % 2), 2, 3, H); }
    if (s.style === 3) { rect(g, 9, 9 + dy, 6, 2, H); rect(g, 12, 3 + dy, 8, 2, H); }
    rect(g, 11, 6 + dy, 5, 1, h2);
    // accesorio
    if (s.acc === 1) { rect(g, 8, 8 + dy, 16, 2, '#ff7772'); }                                         // cinta
    if (s.acc === 2) { rect(g, 8, 4 + dy, 16, 4, s.cloth2); rect(g, 16, 7 + dy, 9, 2, shade(s.cloth2, .8)); } // gorra
    if (s.acc === 3) { rect(g, 11, 13 + dy, 10, 1, OUT); rect(g, 11, 13 + dy, 4, 3, '#1c2228'); rect(g, 17, 13 + dy, 4, 3, '#1c2228'); px(g, 12, 13 + dy, '#73dbe4'); px(g, 18, 13 + dy, '#73dbe4'); } // lentes
    if (s.acc === 4) { rect(g, 7, 11 + dy, 2, 6, '#343c43'); rect(g, 23, 11 + dy, 2, 6, '#343c43'); rect(g, 9, 4 + dy, 14, 1, '#343c43'); } // audífonos
    return outline(g);
  }

  // ---- mascota 24×24: cuerpo redondo · orejas · patas ----
  function petSpec(seed) {
    const r = rng('pet:' + seed);
    return { c: pick(r, ['#ffc266', '#73dbe4', '#ff7772', '#4fd6b8', '#b98cff', '#ff9ad5', '#e8e8e8', '#a5663a', '#5aa9ff']), ear: Math.floor(r() * 5), belly: r() < .6, tail: r() < .5 };
  }
  function petFrame(s, f) { // f: 0 normal · 1 agachado · 2 salto · 3 parpadeo
    const g = grid(24, 24), dy = f === 2 ? -2 : f === 1 ? 1 : 0, sq = f === 1 ? 1 : 0, C = s.c, D = shade(C, .78), L = shade(C, 1.2);
    const top = 9 + dy + sq, bot = 20 + dy;
    for (let y = top; y <= bot; y++) { const t = (y - top) / (bot - top), w = Math.round(6 + 3 * Math.sin(Math.PI * Math.min(1, t * 1.15))); rect(g, 12 - w - sq, y, 2 * (w + sq), 1, C); }
    if (s.belly) for (let y = 15 + dy; y <= bot - 1; y++) rect(g, 9, y, 6, 1, L);
    rect(g, 7, bot + 1, 3, 1, D); rect(g, 14, bot + 1, 3, 1, D);                              // patas
    if (s.ear === 1) { rect(g, 6, top - 3, 3, 3, C); rect(g, 15, top - 3, 3, 3, C); px(g, 7, top - 2, L); px(g, 16, top - 2, L); }   // gato
    if (s.ear === 2) { rect(g, 7, top - 6, 2, 6, C); rect(g, 15, top - 6, 2, 6, C); }                                                 // conejo
    if (s.ear === 3) { rect(g, 6, top - 2, 2, 2, '#efe7d6'); rect(g, 16, top - 2, 2, 2, '#efe7d6'); px(g, 5, top - 3, '#efe7d6'); px(g, 18, top - 3, '#efe7d6'); } // cuernos
    if (s.ear === 4) { rect(g, 11, top - 3, 2, 3, '#73dbe4'); px(g, 11, top - 4, '#ffffff'); }                                        // antena
    if (s.tail) { rect(g, 20, bot - 4, 2, 2, C); px(g, 22, bot - 5, C); }
    const ey = top + 4;
    if (f === 3) { rect(g, 8, ey + 1, 2, 1, OUT); rect(g, 14, ey + 1, 2, 1, OUT); }
    else { rect(g, 8, ey, 2, 2, OUT); rect(g, 14, ey, 2, 2, OUT); px(g, 8, ey, '#ffffff'); px(g, 14, ey, '#ffffff'); }
    px(g, 7, ey + 3, '#ff9ab0'); px(g, 16, ey + 3, '#ff9ab0');
    return outline(g);
  }

  // ---- render ----
  function paint(cv, g) { const x = cv.getContext('2d'); x.clearRect(0, 0, cv.width, cv.height); g.forEach((row, y) => row.forEach((c, i) => { if (c) { x.fillStyle = c; x.fillRect(i, y, 1, 1); } })); }
  function canvas(w, h, size) { const cv = document.createElement('canvas'); cv.width = w; cv.height = h; cv.style.cssText = `width:${size}px;height:${size * h / w}px;image-rendering:pixelated;display:block`; return cv; }
  const LIVE = new Set(); let raf = 0;
  function loop(t) {
    LIVE.forEach(o => { if (!o.cv.isConnected) { LIVE.delete(o); return; } const f = o.seq(t + o.off); if (f !== o.last) { o.last = f; paint(o.cv, o.frames[f]); } });
    raf = LIVE.size ? requestAnimationFrame(loop) : 0;
  }
  function animate(o) { LIVE.add(o); if (!raf) raf = requestAnimationFrame(loop); }
  const off = s => Math.floor(rng('o' + s)() * 4000);

  const NXPX = {
    placeholder: true,                 // cuando haya sprites reales, se pone en false
    avatar(el, o = {}) {
      const s = avatarSpec(o.seed || 'x'), cv = canvas(32, 32, o.size || 64), frames = [0, 1, 2].map(f => avatarFrame(s, f));
      // respira cada ~0.6 s, parpadea de vez en cuando
      const seq = t => { const b = Math.floor(t / 600) % 2, k = t % 4200; return k < 140 ? 2 : b; };
      paint(cv, frames[0]); el && el.appendChild(cv); if (o.anim !== false) animate({ cv, frames, seq, off: off(o.seed), last: 0 }); return cv;
    },
    pet(el, o = {}) {
      const s = petSpec(o.seed || 'x'), cv = canvas(24, 24, o.size || 48), frames = [0, 1, 2, 3].map(f => petFrame(s, f));
      // saltito cada ~2.4 s: agacha → salta → cae, y parpadea
      const seq = t => { const k = t % 2400; return k < 120 ? 1 : k < 360 ? 2 : k < 480 ? 1 : (t % 3700 < 130 ? 3 : 0); };
      paint(cv, frames[0]); el && el.appendChild(cv); if (o.anim !== false) animate({ cv, frames, seq, off: off(o.seed), last: 0 }); return cv;
    },
    html(kind, seed) { return '<img src="' + this.png(kind, seed) + '" alt="" style="width:100%;height:100%;object-fit:contain;image-rendering:pixelated;display:block">'; },
    png(kind, seed) { const cv = kind === 'pet' ? canvas(24, 24, 24) : canvas(32, 32, 32); paint(cv, kind === 'pet' ? petFrame(petSpec(seed), 0) : avatarFrame(avatarSpec(seed), 0)); return cv.toDataURL(); }
  };
  G.NXPX = NXPX;
})(typeof window !== 'undefined' ? window : globalThis);

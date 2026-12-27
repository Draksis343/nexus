// =====================================================================
// NEXUS ARENA · NXPX — pixel art animado (avatares 32×32 y mascotas 24×24)
// Avatares: necesita nx/avatar-piezas.js. Mascotas: todavía provisionales, generadas a partir de su id.
//
// Uso:
//   NXPX.avatar(contenedor, { seed:'mwhg9zxxvpv', size:96 })   → avatar animado
//   NXPX.pet(contenedor,    { seed:'renito', size:64 })        → mascota animada
//   NXPX.png('avatar', seed) / NXPX.png('pet', seed)           → imagen fija (listas, chips)
// =====================================================================
(function (G) {
  const rng = s => { let h = 2166136261; for (const c of String(s)) h = Math.imul(h ^ c.charCodeAt(0), 16777619); return () => ((h = Math.imul(h ^ (h >>> 15), 2246822507) ^ Math.imul(h ^ (h >>> 13), 3266489909)) >>> 0) / 4294967296; };
  const pick = (r, a) => a[Math.floor(r() * a.length)];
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

  // ---- avatar 32×32: personaje, accesorios y disfraces están en nx/avatar-piezas.js ----
  // Qué trae puesto cada quien lo dice window.NXPXF(idJugador) (lo define nx/datos.js); sin eso, sale el personaje blanco.
  const espec = o => G.NXAV2.limpia(o.spec || (G.NXPXF && G.NXPXF(o.seed)) || {}, true);
  const FIJAS = new Map();
  function fija(s) { const k = JSON.stringify(s); let u = FIJAS.get(k); if (!u) { const cv = canvas(32, 32, 32); paint(cv, G.NXAV2.cuadro(s, 0, 0, 0)); u = cv.toDataURL(); if (FIJAS.size > 400) FIJAS.clear(); FIJAS.set(k, u); } return u; }
  const QUIETO = () => { try { return matchMedia('(prefers-reduced-motion:reduce)').matches; } catch (e) { return false; } };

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
    avatar(el, o = {}) {
      const s = espec(o), cv = canvas(32, 32, o.size || 64), frames = {}, luces = s.b === 'luces';
      // respira cada ~0.8 s, parpadea cada ~4 s y las luces cambian; los cuadros se dibujan solo cuando hacen falta
      const seq = t => { const r = Math.floor(t / 800) % 2, b = t % 4100, p = b < 130 || (b > 260 && b < 350 && t % 12300 < 4100) ? 1 : 0, l = luces ? Math.floor(t / 450) % 4 : 0, k = r + 2 * p + 4 * l; if (!frames[k]) frames[k] = G.NXAV2.cuadro(s, r, p, l); return k; };
      frames[0] = G.NXAV2.cuadro(s, 0, 0, 0); paint(cv, frames[0]); el && el.appendChild(cv); if (o.anim !== false && !QUIETO()) animate({ cv, frames, seq, off: off(o.seed || 'x'), last: 0 }); return cv;
    },
    pet(el, o = {}) {
      const s = petSpec(o.seed || 'x'), cv = canvas(24, 24, o.size || 48), frames = [0, 1, 2, 3].map(f => petFrame(s, f));
      // saltito cada ~2.4 s: agacha → salta → cae, y parpadea
      const seq = t => { const k = t % 2400; return k < 120 ? 1 : k < 360 ? 2 : k < 480 ? 1 : (t % 3700 < 130 ? 3 : 0); };
      paint(cv, frames[0]); el && el.appendChild(cv); if (o.anim !== false) animate({ cv, frames, seq, off: off(o.seed), last: 0 }); return cv;
    },
    html(kind, seed) { return '<img src="' + this.png(kind, seed) + '" alt="" style="width:100%;height:100%;object-fit:contain;image-rendering:pixelated;display:block">'; },
    png(kind, seed) { if (kind !== 'pet') return fija(espec({ seed })); const cv = canvas(24, 24, 24); paint(cv, petFrame(petSpec(seed), 0)); return cv.toDataURL(); },
    spec(s) { return fija(G.NXAV2.limpia(s, true)); }
  };
  G.NXPX = NXPX;
})(typeof window !== 'undefined' ? window : globalThis);

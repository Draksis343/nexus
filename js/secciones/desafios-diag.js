// NEXUS ARENA · Sección: desafíos en franjas diagonales
// Reemplaza la lista de desafíos: franjas inclinadas (Nexus primero), detalle a pantalla completa,
// Atemporales, Logros y Emuladores en capas que tapan todo menos el menú, y sonidos «arcanos».
// Se carga después de desafios.js y logros.js; reutiliza sus funciones (detail, partblock, lcards…).

// ================= SONIDOS (sintetizados, sin archivos) =================
const DZS = (() => {
    let ctx, master, verb;
    const ok = () => { try { return FXON() && !matchMedia('(prefers-reduced-motion:reduce)').matches } catch (e) { return false } };
    function init() {
        if (ctx) return; ctx = new (window.AudioContext || window.webkitAudioContext)(); master = ctx.createGain(); master.gain.value = .5;
        // reverberación larga tipo «salón arcano»
        const len = ctx.sampleRate * 3.2, ir = ctx.createBuffer(2, len, ctx.sampleRate);
        for (let c = 0; c < 2; c++) { const d = ir.getChannelData(c); for (let i = 0; i < len; i++) d[i] = (Math.random() * 2 - 1) * Math.pow(1 - i / len, 2.6) }
        verb = ctx.createConvolver(); verb.buffer = ir; const wet = ctx.createGain(); wet.gain.value = .55; verb.connect(wet).connect(master); master.connect(ctx.destination);
    }
    const now = () => ctx.currentTime;
    function out(dry) { const g = ctx.createGain(), d = ctx.createGain(); d.gain.value = dry; g.connect(d).connect(master); g.connect(verb); return g }
    function tone(f, t, dur, vol, type, dest) { const o = ctx.createOscillator(), g = ctx.createGain(); o.type = type || 'sine'; o.frequency.setValueAtTime(f, t); g.gain.setValueAtTime(0, t); g.gain.linearRampToValueAtTime(vol, t + .012); g.gain.exponentialRampToValueAtTime(.0001, t + dur); o.connect(g).connect(dest); o.start(t); o.stop(t + dur + .05) }
    function noise(t, dur, vol, f0, f1, q, dest) { const b = ctx.createBuffer(1, Math.ceil(ctx.sampleRate * dur), ctx.sampleRate), d = b.getChannelData(0); for (let i = 0; i < d.length; i++) d[i] = Math.random() * 2 - 1; const s = ctx.createBufferSource(); s.buffer = b; const bp = ctx.createBiquadFilter(); bp.type = 'bandpass'; bp.Q.value = q; bp.frequency.setValueAtTime(f0, t); bp.frequency.exponentialRampToValueAtTime(f1, t + dur); const g = ctx.createGain(); g.gain.setValueAtTime(0, t); g.gain.linearRampToValueAtTime(vol, t + dur * .35); g.gain.exponentialRampToValueAtTime(.0001, t + dur); s.connect(bp).connect(g).connect(dest); s.start(t) }
    const SC = [293.66, 329.63, 349.23, 440, 466.16, 554.37, 587.33, 659.25, 698.46, 880]; // re menor armónica
    const live = () => ok() && ctx && ctx.state === 'running';
    return {
        unlock() { try { init(); if (ctx.state === 'suspended') ctx.resume() } catch (e) { } },
        // sonido personalizado (subido en Panel → Sonidos) o el de por defecto
        play(kind, i) { if (!ok()) return; const cu = D.sfx && D.sfx[kind]; if (cu && /^snd\//.test(cu)) { playFile(cu); return } this.def(kind, i) },
        def(kind, i) { if (kind === 'dzhover') this.hover(i); else if (kind === 'dzhoverat') this.hoverAt(i); else if (kind === 'dzopennx') this.openNx(); else if (kind === 'dzopenat') this.openAt(); else this.open() },
        // Atemporal al pasar el cursor: aire con armónicos largos (más etéreo)
        hoverAt(i) { if (!ok()) return; this.unlock(); if (!ctx || ctx.state !== 'running') return; const t = now(), o = out(.25), f = [392, 440, 523.25, 587.33][(i || 0) % 4];
            [1, 1.5, 2, 3].forEach((m, k) => tone(f * m, t + k * .05, 2.4 - k * .3, .05 / (k + 1), 'sine', o)); noise(t, .8, .04, 800, 3000, 6, o) },
        // Nexus al abrir: campanas doradas + golpe grave profundo + acorde mayor
        openNx() { if (!ok()) return; this.unlock(); if (!ctx) return; const t = now() + .02, o = out(.5);
            const b = ctx.createOscillator(), bg = ctx.createGain(); b.type = 'sine'; b.frequency.setValueAtTime(90, t); b.frequency.exponentialRampToValueAtTime(32, t + 1.3); bg.gain.setValueAtTime(.65, t); bg.gain.exponentialRampToValueAtTime(.0001, t + 1.6); b.connect(bg).connect(o); b.start(t); b.stop(t + 1.7);
            const lp = ctx.createBiquadFilter(); lp.type = 'lowpass'; lp.frequency.setValueAtTime(400, t); lp.frequency.exponentialRampToValueAtTime(4000, t + 1.1); lp.connect(o);
            [146.83, 220, 293.66, 369.99, 440, 587.33].forEach(f => [-7, 7].forEach(dt => { const x = ctx.createOscillator(), g = ctx.createGain(); x.type = 'sawtooth'; x.frequency.value = f; x.detune.value = dt; g.gain.setValueAtTime(0, t); g.gain.linearRampToValueAtTime(.03, t + .5); g.gain.exponentialRampToValueAtTime(.0001, t + 3); x.connect(g).connect(lp); x.start(t); x.stop(t + 3.1) }));
            [1174.66, 1479.98, 1760, 2349.32].forEach((f, k) => { tone(f, t + .25 + k * .09, 2, .05, 'sine', o); tone(f * 2.76, t + .25 + k * .09, .9, .012, 'sine', o) });
            noise(t, 1.2, .1, 300, 8000, 1, o) },
        // Atemporal al abrir: barrido que sube lento, como reloj que se detiene
        openAt() { if (!ok()) return; this.unlock(); if (!ctx) return; const t = now() + .02, o = out(.35);
            noise(t, 1.6, .08, 200, 5000, 2, o);
            [261.63, 392, 523.25, 783.99, 1046.5].forEach((f, k) => tone(f, t + .3 + k * .14, 2.6, .045, 'sine', o));
            [0, .35, .7].forEach(d => tone(1568, t + d, .09, .03, 'triangle', o)) },
        hover(i) { if (!live()) return; const t = now(), o = out(.35), f = SC[(i || 0) % SC.length] * 2; tone(f, t, 1.6, .10, 'sine', o); tone(f * 2.01, t + .01, 1.1, .035, 'sine', o); tone(f * 3, t + .02, .7, .018, 'triangle', o); noise(t, .35, .05, 2500, 9000, 4, o) },
        open() {
            if (!ok()) return; this.unlock(); if (!ctx) return; const t = now() + .02, o = out(.5);
            const b = ctx.createOscillator(), bg = ctx.createGain(); b.type = 'sine'; b.frequency.setValueAtTime(110, t); b.frequency.exponentialRampToValueAtTime(42, t + .9); bg.gain.setValueAtTime(.5, t); bg.gain.exponentialRampToValueAtTime(.0001, t + 1.2); b.connect(bg).connect(o); b.start(t); b.stop(t + 1.3);
            const lp = ctx.createBiquadFilter(); lp.type = 'lowpass'; lp.frequency.setValueAtTime(300, t); lp.frequency.exponentialRampToValueAtTime(2600, t + .9); lp.connect(o);
            [146.83, 220, 293.66, 349.23, 440].forEach(f => [-6, 6].forEach(dt => { const x = ctx.createOscillator(), g = ctx.createGain(); x.type = 'sawtooth'; x.frequency.value = f; x.detune.value = dt; g.gain.setValueAtTime(0, t); g.gain.linearRampToValueAtTime(.035, t + .35); g.gain.exponentialRampToValueAtTime(.0001, t + 2.4); x.connect(g).connect(lp); x.start(t); x.stop(t + 2.5) }));
            [587.33, 880, 1174.66, 1396.91, 1760].forEach((f, k) => tone(f, t + .12 + k * .07, 1.2, .05, 'sine', o));
            noise(t, .9, .09, 400, 6000, 1.2, o)
        },
        close() { if (!live()) return; const t = now(), o = out(.5); noise(t, .6, .07, 5000, 300, 1.5, o); tone(880, t, .5, .04, 'sine', o); tone(587.33, t + .08, .7, .04, 'sine', o) },
        chime() { if (!ok()) return; this.unlock(); if (!ctx) return; const t = now() + .02, o = out(.4); [880, 1108.73, 1318.51, 1760].forEach((f, k) => tone(f, t + k * .06, 1.8, .06, 'sine', o)); tone(220, t, 1.4, .12, 'triangle', o) },
        tick() { if (!live()) return; const t = now(), o = out(.7); tone(1760, t, .12, .03, 'triangle', o) }
    };
})();
addEventListener('pointerdown', () => DZS.unlock(), { once: true });
addEventListener('keydown', () => DZS.unlock(), { once: true });
// sonido al pasar el cursor por franjas, gemas y botones
document.addEventListener('mouseover', e => {
    const t = e.target.closest && e.target.closest('.dzs,.dzg,.dzb'); if (!t) return;
    const r = e.relatedTarget; if (r && r.closest && r.closest('.dzs,.dzg,.dzb') === t) return;
    if (t.classList.contains('dzb')) DZS.tick(); else if (t.classList.contains('dzs')) DZS.play(t.dataset.r === 'Atemporal' ? 'dzhoverat' : 'dzhover', +t.dataset.i || 0); else DZS.hover(+t.dataset.i || 0);
});

// ================= DATOS =================
const dzRar = c => !c.rarity || c.rarity === 'Normal' ? 'Común' : c.rarity;
const dzCol = c => rc(dzRar(c));
const DZST = { Activo: 0, Disponible: 1, 'Próximamente': 2, 'Por validar': 3, Finalizado: 4 };
const DZRO = { Nexus: 0, Reliquia: 1, 'Épica': 2, Rara: 3, 'Común': 4 };
const dzList = () => D.challenges.filter(c => c.rarity !== 'Atemporal').sort((a, b) => (b.rarity === 'Nexus') - (a.rarity === 'Nexus') || (DZST[a.status] ?? 9) - (DZST[b.status] ?? 9) || (DZRO[dzRar(a)] ?? 9) - (DZRO[dzRar(b)] ?? 9));
const dzAt = () => D.challenges.filter(c => c.rarity === 'Atemporal');

function dzStrip(c, i) {
    const im = cimg(c), me = U && U.pid, inn = me && partIds(c).includes(me);
    return `<button class="dzs${c.rarity === 'Nexus' ? ' nx' : ''}${c.status === 'Finalizado' ? ' fin' : ''}" style="--c:${dzCol(c)}" data-a="openc" data-id="${c.id}" data-i="${i}" data-r="${esc(c.rarity || '')}" aria-label="${esc(c.title)}">
 ${im ? `<div class="bg" style="background-image:url('${esc(im)}')"></div>` : `<div class="ph"><span>${esc(c.game || c.title)}</span></div>`}<div class="tint"></div><div class="edge"></div>
 <div class="lbl"><div class="num">${String(i + 1).padStart(2, '0')}</div><div class="tt">${esc(c.title)}</div><div class="gm">${esc(c.game || '')}</div><div class="st">${esc(c.status || '')}${c.rarity === 'Atemporal' ? ' · ∞' : c.end ? ' · ' + fmt(c.end) : ''}${inn ? ' · ✔ Participas' : ''}</div><span class="rb">${esc(dzRar(c))}${c.rarity === 'Nexus' ? ' · +' + (+c.bonus || 0) + ' PL' : ''}</span></div></button>`;
}
const dzStrips = L => `<div class="dzst${L.length > 8 ? ' many' : ''}">${L.map(dzStrip).join('')}</div>`;

// ================= PÁGINA =================
function challenges() {
    const L = dzList(), at = dzAt(), e = D.emu;
    return `<div class="dz dzfs"><div class="dzhead"><span class="eyebrow">${esc(D.season)}</span><h1 class="mono">Desafíos</h1></div><div class="dzbar"><button class="dzb lg" data-a="logm"><span class="n">🏅</span><span class="t"><b>Logros</b><small>${logCount()}</small></span></button>${e || A ? `<button class="dzb em" data-a="dzemu"><span class="n">🎮</span><span class="t"><b>${esc((e && e.name) || 'Emuladores')}</b><small>Cómo jugar</small></span></button>` : ''}
 ${adm(`<span class="dzadm mg"><button class="btn small" data-a="newc">+ Nuevo desafío</button>${penBtns().replace(/class="btn secondary"/g, 'class="btn small secondary"')}<button class="btn small ghost" data-a="emuedit">⚙ Ventana de emuladores</button></span>`)}</div>
 ${L.length ? dzStrips(L) : `<div class="dzempty">${empty('Aún no hay desafíos.')}</div>`}
 ${at.length || A ? `<button class="dzb at" data-a="dzat"><span class="n">∞</span><span class="t"><b>Atemporales</b><small>${at.length} desafío${at.length === 1 ? '' : 's'}</small></span></button>` : ''}</div>${dzOv()}`;
}

// ================= CAPAS A PANTALLA COMPLETA =================
const dzX = a => `<button class="dzx" data-a="${a}" aria-label="Cerrar">✕</button>`;
function dzOv() {
    let h = '';
    if (S.dov === 'at') { const L = dzAt(); h += `<section class="dzov" id="dzo-at" style="--k:${rc('Atemporal')}">${dzX('dzclose')}<div class="dzoh"><span class="eyebrow" style="color:var(--k)">Sin fecha límite · Medalla Atemporal</span><h2 class="mono">∞ Atemporales</h2></div><div class="dz dzin">${L.length ? dzStrips(L) : `<div class="dzempty">${empty('No hay desafíos atemporales.')}</div>`}</div></section>` }
    if (S.dov === 'log') h += dzLog();
    if (S.dov === 'emu') h += dzEmu();
    const c = S.page === 'desafios' && S.sel && C(S.sel); if (c) h += dzDet(c);
    return h;
}
function dzDet(c) {
    const at = c.rarity === 'Atemporal', im = cimg(c), k = dzCol(c);
    const meds = `<div class="mg mb mt">${at ? `<span class="badge" style="color:#4fd6b8">∞ Medalla Atemporal</span>${c.rtitle ? `<span>🎁 ${ttag({ name: c.rtitle, rar: c.rtrar || 'Atemporal' }, 1)}</span>` : ''}<span class="badge muted">No da PL</span>` : (raOn(c) ? raRoles(c) : OBM).map(m => `<span class="badge" style="color:${MED[m].c}">${MED[m].n} ${MED[m].pl} PL</span>`).join('')}${c.rarity === 'Nexus' ? `<span class="badge amber">Nexus: +${+c.bonus || 0} PL al completar</span>` : ''}${rqChip(c, 1)}${relicNote(c)}</div>`;
    const mis = `${c.desc ? `<h3>Misión</h3><div class="rt">${sani(c.desc)}</div>` : ''}${objHTML(c, 1) ? `<h3>Objetivos</h3>${objHTML(c, 1)}` : ''}${c.rules ? `<h3>${objHTML(c, 1) ? 'Notas' : 'Objetivos'}</h3><div class="rt muted">${sani(c.rules)}</div>` : ''}<h3>Recompensas</h3>${meds}`;
    const side = `${raPanel(c)}${raOn(c) ? '' : evid(c) + partblock(c) + resblock(c)}${at || raOn(c) ? '' : goalsHTML(c)}`;
    return `<section class="dzov dzdet" id="dzo-det" style="--k:${k}">${dzX('dzx')}
 <div class="dzhero">${im ? `<div class="bg" style="background-image:url('${esc(im)}')"></div>` : `<div class="bg" style="background:radial-gradient(circle at 70% 40%,color-mix(in srgb,${k} 40%,transparent),transparent 60%),var(--p2)"></div>`}
  <div class="in"><div class="mg">${crar(c)}${c.mode ? badge(c.mode, 'cyan') : ''}${c.round ? badge(c.round, 'muted') : ''}${badge(c.status, SC[c.status])}</div>
  <h2 class="mono">${esc(c.title)}</h2><p class="muted">${cinfo(c)} · Límite: ${lim(c)}${c.cs ? ` · Creado en: ${esc(c.cs)}` : ''}</p>
  <div class="mg">${joinBtn(c)}${c.link && /^https?:\/\//i.test(c.link) ? `<a class="btn secondary" href="${esc(c.link)}" target="_blank" rel="noopener noreferrer">🔗 Abrir enlace</a>` : ''}${adm(`<button class="btn small secondary" data-a="editc" data-id="${c.id}">Editar</button><button class="btn small danger" data-a="delc" data-id="${c.id}">Eliminar</button>`)}</div></div></div>
 <div id="cdet" class="dzbody"><section class="panel pad">${mis}</section>${side.trim() ? `<section class="panel pad">${side}</section>` : ''}</div></section>`;
}
function dzEmu() {
    const e = D.emu || { name: 'Emuladores', imgs: [] }, im = e.imgs || [], i = Math.min(S.emi || 0, Math.max(0, im.length - 1));
    return `<section class="dzov" id="dzo-emu" style="--k:var(--cyan)">${dzX('dzclose')}<div class="dzemu">
 <div class="pic"${im.length ? ` style="background-image:url('${esc(im[i])}')"` : ''}>${im.length > 1 ? `<div class="dzcar"><button class="btn small secondary" data-a="dzemi" data-d="-1">‹</button><span>${i + 1} / ${im.length}</span><button class="btn small secondary" data-a="dzemi" data-d="1">›</button></div>` : ''}</div>
 <div class="txt"><span class="eyebrow" style="color:var(--cyan)">Antes de jugar</span><h2 class="mono">🎮 ${esc(e.name || 'Emuladores')}</h2>${e.body ? `<div class="rich">${sani(e.body)}</div>` : '<p class="muted">Aún no hay información.</p>'}
 <div class="mg">${e.link ? `<a class="btn" href="${esc(nurl(e.link))}" target="_blank" rel="noopener noreferrer">${esc(e.linkText || 'Abrir enlace')}</a>` : ''}${adm('<button class="btn small ghost" data-a="emuedit">⚙ Editar ventana</button>')}</div></div></div></section>`;
}

// ---- Logros en gemas ----
function dzLog() {
    const me = myP(), ms = me && stats(me), all = allAch(), tabs = ['Todos', ...Object.keys(RAR).filter(r => all.some(a => (RAR[a.rar] ? a.rar : 'Común') === r))], tab = tabs.includes(S.ltab) ? S.ltab : 'Todos';
    const got = a => !!(me && has(me, a, ms)), L = all.filter(a => tab === 'Todos' || (RAR[a.rar] ? a.rar : 'Común') === tab), n = me ? all.filter(got).length : 0, pc = Math.round(100 * n / Math.max(1, all.length));
    const gem = (a, big) => { const g = got(a), sc = aSec(a), ic = !sc && a.icon && /^img\//.test(a.icon); return `<div class="gem${big ? ' big' : ''}"><span>${sc ? '❔' : ic ? `<img src="${esc(a.icon)}" alt="">` : g ? esc(String(a.name || '?').trim().charAt(0).toUpperCase()) : '🔒'}</span></div>` };
    let pop = '';
    const a = S.dach && all.find(x => x.id === S.dach);
    if (a) { lfilt.only = a.id; const card = lcards(); lfilt.only = null; pop = `<div class="dzad"><div class="bk" data-a="dzachx"></div><div class="in${got(a) ? '' : ' lk'}" style="--c:${rc(a.rar)}">${gem(a, 1)}<span class="badge" style="color:${rc(a.rar)}">${esc(a.rar || 'Común')}</span>${got(a) ? '<span class="badge" style="color:#7fe08a">✔ Obtenido</span>' : me ? '<span class="badge muted">🔒 Aún no lo tienes</span>' : ''}<div class="dzac">${card}</div><button class="btn secondary" data-a="dzachx">Cerrar</button></div></div>` }
    return `<section class="dzov" id="dzo-log" style="--k:var(--amber)">${dzX('dzclose')}<div class="dzlg">
 <div class="dzlt"><div><span class="eyebrow">${me ? 'Tu colección' : 'Colección'} · ${esc(D.season)}</span><h2 class="mono">🏅 Logros</h2></div>
  <div class="dzlp"><div class="r"><span>${me ? 'Tu progreso' : 'Logros disponibles'}</span><b>${me ? n + ' / ' + all.length : all.length}</b></div>${me ? `<div class="dzlbar"><i style="width:${pc}%"></i></div>` : ''}</div></div>
 ${adm(`<div class="mg mb"><button class="btn small" data-a="newa">+ Nuevo logro</button><button class="btn small secondary" data-a="amp">⚙️ Logros predefinidos</button>${D.achs.length ? '<button class="btn small secondary" data-a="clra">Archivar y limpiar logros personalizados</button>' : ''}</div>`)}
 <div class="dztabs">${tabs.map(r => `<button class="${r === tab ? 'on' : ''}" data-a="dzltab" data-k="${r}" style="--k2:${RAR[r] ? rc(r) : 'var(--amber)'}">${r}</button>`).join('')}</div>
 <div class="dzgrid">${L.map((a, i) => { const g = got(a), sc = aSec(a); return `<button class="dzg${g ? '' : ' lk'}" style="--c:${rc(a.rar)}" data-a="dzach" data-id="${a.id}" data-i="${i + 2}">${g ? '<span class="ok">✔ OBTENIDO</span>' : ''}${gem(a)}<b>${sc ? 'Logro secreto' : esc(a.name)}</b><span class="rr">${esc(RAR[a.rar] ? a.rar : 'Común')}${a.auto || a.am ? ' · Automático' : ''}</span></button>` }).join('') || '<p class="muted">No hay logros de esta rareza.</p>'}</div></div>${pop}</section>`;
}

// mantiene el scroll de las capas al volver a dibujar y bloquea el fondo
const DZY = {};
function dzAfter() {
    const open = S.page === 'desafios' && document.querySelector('.dzov');
    document.body.classList.toggle('dzlock', !!open);
    document.body.classList.toggle('dzfull', S.page === 'desafios');
    if (open && innerWidth <= 900) { const mb = document.querySelector('.mobile-bar'); if (!dzAfter.was) scrollTo(0, 0); document.documentElement.style.setProperty('--dzmb', (mb ? mb.offsetHeight : 64) + 'px') }
    dzAfter.was = !!open;
    document.querySelectorAll('.dzov').forEach(o => { if (DZY[o.id]) o.scrollTop = DZY[o.id]; o.onscroll = () => { DZY[o.id] = o.scrollTop } });
}
const dzClear = id => { delete DZY[id] };

// ================= ACCIONES =================
function openLog() { S.page = 'desafios'; S.dov = 'log'; S.dach = null; S.sel = null; dzClear('dzo-log'); render(); DZS.open() }
function logRefresh() { }
{
    Object.assign(act, {
        logm() { openLog() },
        openc(e) { S.page = 'desafios'; S.sel = e.id; dzClear('dzo-det'); render(); const c = C(e.id); DZS.play(c && c.rarity === 'Nexus' ? 'dzopennx' : c && c.rarity === 'Atemporal' ? 'dzopenat' : 'dzopen') },
        gochal(e) { act.openc(e) },
        dzx() { S.sel = null; render(); DZS.close() },
        dzclose() { S.dov = null; S.dach = null; render(); DZS.close() },
        dzat() { S.dov = 'at'; dzClear('dzo-at'); render(); DZS.open() },
        dzemu() { S.dov = 'emu'; S.emi = 0; render(); DZS.open() },
        emuopen() { act.dzemu() },
        dzemi(e) { const n = ((D.emu && D.emu.imgs) || []).length; if (n) { S.emi = ((S.emi || 0) + (+e.d || 1) + n) % n; render() } },
        dzltab(e) { S.ltab = e.k; render(); DZS.tick() },
        dzach(e) { S.dach = e.id; render(); DZS.chime() },
        dzachx() { S.dach = null; render(); DZS.close() },
    });
}
document.addEventListener('keydown', e => {
    if (e.key !== 'Escape' || S.page !== 'desafios') return; const m = $('#modal'); if (m && !m.classList.contains('hidden')) return;
    if (S.dach) act.dzachx(); else if (S.sel) act.dzx(); else if (S.dov) act.dzclose();
});

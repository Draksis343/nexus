// =====================================================================
//  TORNEOS · eliminación directa (por rondas o en vivo), vista de jugador,
//  controles de admin y vista para OBS (?obs=<id>&v=llave|vs).
//  Datos: D.trn = {on, L:[torneo]}. Inscripción = participación en el
//  servidor con id 't:<torneo>' (misma acción 'join' de los desafíos).
// =====================================================================
const TRN = () => { D.trn = D.trn || { on: false, L: [] }; D.trn.L = D.trn.L || []; return D.trn };
const trnVis = () => !!(A || (D.trn && D.trn.on));
const TPZ = { c: { n: 'Campeón', ic: '🥇', pl: 120, xp: 600, rq: 5 }, s: { n: 'Subcampeón', ic: '🥈', pl: 70, xp: 400, rq: 3 }, t: { n: 'Semifinal', ic: '🥉', pl: 40, xp: 250, rq: 2 }, win: { n: 'Cada victoria', ic: '⚔️', pl: 15, xp: 50, rq: 0 }, part: { n: 'Participar', ic: '🎟️', pl: 10, xp: 100, rq: 0 } };
const tPz = (t, k) => Object.assign({}, TPZ[k], (t.pz || {})[k] || {});
const tById = id => TRN().L.find(x => x.id === id);
const tKey = t => 't:' + t.id;
const tRN = (t, r) => { const n = (t.R || []).length, k = n - r; return k === 1 ? 'Gran final' : k === 2 ? 'Semifinal' : k === 3 ? 'Cuartos de final' : k === 4 ? 'Octavos de final' : 'Ronda ' + (r + 1) };
const tBo = (t, r) => r === (t.R || []).length - 1 ? (+t.boF || +t.bo || 3) : (+t.bo || 3);
const tNeed = (t, r) => Math.ceil(tBo(t, r) / 2);
const tP = id => D.players.find(p => p.id === id);
const tOpen = t => t.status === 'Inscripción' && (!t.regEnd || Date.now() < +t.regEnd);
// --- equipos -----------------------------------------------------------
const tIsT = t => !!t && t.fmt === 'equipos';
const tTM = id => { for (const t of TRN().L) { const x = (t.TM || []).find(m => m.id === id); if (x) return x } return null };
const tMem = x => (x && x.P || []).filter(id => tP(id));
const tWho = (t, id) => tIsT(t) ? tMem(tTM(id)) : (id ? [id] : []);
const TCOL = ['#ff5a5a', '#4da3ff', '#3ddc84', '#ffc233', '#b86bff', '#ff8a3d', '#35d6d6', '#ff6bc6'];
// jugadores inscritos (en individual también son los competidores)
function tPl(t) {
    if (t.R && t.R.length) return tIsT(t) ? [...new Set((t.TM || []).flatMap(tMem))] : (t.P || []).filter(id => tP(id));
    const L = PARTS.filter(x => String(x.c) === tKey(t)).map(x => x.p).concat(t.add || []);
    return [...new Set(L)].filter(id => tP(id) && !(t.rem || []).includes(id));
}
// competidores: jugadores, o equipos con al menos un integrante
function tIns(t) {
    if (!tIsT(t)) return tPl(t);
    if (t.R && t.R.length) return (t.P || []).filter(id => tTM(id));
    const pl = tPl(t); return (t.TM || []).filter(x => (x.P || []).some(id => pl.includes(id))).map(x => x.id);
}
// --- llaves -----------------------------------------------------------
function tSeedOrder(n) { let L = [1, 2]; while (L.length < n) { const m = L.length * 2 + 1; L = L.flatMap(x => [x, m - x]) } return L }
function tBuild(t) {
    let ids = tIns(t).slice(0, +t.cap || 16);
    if (tIsT(t)) ids = tIns(t);
    if (ids.length < 2) return toast(tIsT(t) ? 'Se necesitan al menos 2 equipos con integrantes.' : 'Se necesitan al menos 2 inscritos.');
    if (t.seed === 'azar') ids.sort(() => Math.random() - .5);
    else { const pw = id => tWho(t, id).reduce((n, p) => n + stats(tP(p)).pl, 0); ids.sort((a, b) => pw(b) - pw(a)) }
    let size = 2; while (size < ids.length) size *= 2;
    const ord = tSeedOrder(size), slot = ord.map(s => ids[s - 1] || null), R = [];
    for (let s = size / 2; s >= 1; s /= 2) R.push(Array.from({ length: s }, () => ({ a: null, b: null, sa: null, sb: null, w: null })));
    R[0].forEach((m, i) => { m.a = slot[i * 2]; m.b = slot[i * 2 + 1] });
    t.P = ids; t.seeds = ids.slice(); t.R = R; t.live = null; t.Rat = Date.now();
    R[0].forEach((m, i) => { if (m.a && !m.b) tWin(t, 0, i, m.a, true); else if (m.b && !m.a) tWin(t, 0, i, m.b, true) });
    tDeadlines(t);
}
function tDeadlines(t) { if (t.mode === 'vivo' || !t.start) return; const d = Math.max(1, +t.days || 3) * 864e5; (t.R || []).forEach((R, r) => R.forEach(m => { if (!m.dl) m.dl = +t.start + d * (r + 1) })) }
function tWin(t, r, i, w, bye) {
    const m = t.R[r][i]; m.w = w; if (bye) m.bye = 1; m.at = m.at || Date.now();
    if (r + 1 < t.R.length) { const nx = t.R[r + 1][i >> 1]; if (i % 2 === 0) nx.a = w; else nx.b = w }
    else { t.status = 'Finalizado'; t.ended = Date.now(); t.live = null }
}
function tClearDown(t, r, i) { // borra lo que dependía de este resultado
    if (r + 1 >= t.R.length) { if (t.status === 'Finalizado') { t.status = 'En curso'; t.ended = 0 } return }
    const j = i >> 1, nx = t.R[r + 1][j]; if (i % 2 === 0) nx.a = null; else nx.b = null;
    if (nx.w) { nx.w = null; nx.sa = nx.sb = null; delete nx.at; delete nx.v; tClearDown(t, r + 1, j) }
}
const tLoser = m => m.w ? (m.w === m.a ? m.b : m.a) : null;
function tPlace(t) { // posiciones finales
    if (!t.R || !t.R.length) return {}; const n = t.R.length, f = t.R[n - 1][0], o = {};
    if (f.w) { o.c = [f.w]; o.s = [tLoser(f)].filter(Boolean) }
    if (n >= 2) o.t = t.R[n - 2].map(tLoser).filter(Boolean);
    return o;
}
// --- premios (PL, XP de pase, Reliquias) -------------------------------
function tFeed() {
    const L = []; (D.trn && D.trn.L || []).forEach(t => {
        if (!t.R || !t.R.length || t.status === 'Inscripción') return;
        const s = t.season || D.season, nm = 'Torneo «' + t.title + '»';
        const W = id => tWho(t, id);
        (tIsT(t) ? tPl(t) : (t.P || [])).forEach(p => { const z = tPz(t, 'part'); L.push({ p, pl: +z.pl || 0, xp: +z.xp || 0, rq: +z.rq || 0, at: t.start || 0, s, t: nm + ': participación' }) });
        t.R.forEach((R, r) => R.forEach(m => { if (m.w && !m.bye) { const z = tPz(t, 'win'); W(m.w).forEach(p => L.push({ p, pl: +z.pl || 0, xp: +z.xp || 0, rq: +z.rq || 0, at: m.at || 0, s, t: nm + ': victoria en ' + tRN(t, r) })) } }));
        if (t.status === 'Finalizado') { const pl = tPlace(t);['c', 's', 't'].forEach(k => (pl[k] || []).flatMap(W).forEach(p => { const z = tPz(t, k); L.push({ p, pl: +z.pl || 0, xp: +z.xp || 0, rq: +z.rq || 0, at: t.ended || 0, s, t: nm + ': ' + z.n, tr: z.ic + ' ' + z.n + ' · ' + t.title }) })) }
    }); return L;
}
// --- vista ------------------------------------------------------------
const tIni = n => [...String(n || '?').trim()].filter(ch => /\S/.test(ch)).slice(0, 2).join('').toUpperCase();
const tAv = (id, c = '') => { const x = id && tTM(id); if (x) return `<div class="avatar tteam ${c}${x.logo && /^img\//.test(x.logo) ? ' hasl' : ''}" style="--tmc:${esc(x.color || '#888')}">${x.logo && /^img\//.test(x.logo) ? `<img src="${esc(x.logo)}" alt="">` : esc(x.emo || tIni(x.name))}</div>`; const p = tP(id); return p ? av(p, c) : '<div class="avatar tbdav">?</div>' };
const tNm = id => { const x = id && tTM(id); if (x) return `<span class="ttn" style="--tmc:${esc(x.color || '#888')}">${esc(x.name)}</span>`; const p = tP(id); return p ? pnm(p) : '<span class="muted">Por definir</span>' };
const tNmT = id => { const x = id && tTM(id); if (x) return x.name; const p = tP(id); return p ? p.name : '?' };
const tDate = ms => ms ? new Date(+ms).toLocaleString('es-MX', { day: 'numeric', month: 'short', hour: '2-digit', minute: '2-digit' }) : '';
const tModeB = t => t.mode === 'vivo' ? '<span class="badge red">🔴 En vivo</span>' : '<span class="badge amber">🗓️ Por rondas</span>';
const tStB = t => `<span class="badge ${t.status === 'Finalizado' ? 'muted' : t.status === 'En curso' ? 'cyan' : 'amber'}">${esc(t.status || 'Inscripción')}</span>`;
function tMatch(t, r, i, o = {}) {
    const m = t.R[r][i], live = t.live && t.live[0] === r && t.live[1] === i, me = U && U.pid, mine = !m.w && me && (tWho(t, m.a).includes(me) || tWho(t, m.b).includes(me));
    const sl = (id, s) => `<div class="tsl ${m.w ? (m.w === id ? 'w' : 'l') : ''}">${id ? tAv(id, 'tav') : '<div class="avatar tbdav">?</div>'}<span>${m.bye && !id ? '<span class="muted">Pase directo</span>' : tNm(id)}</span><b>${s == null ? '' : s}</b></div>`;
    const ed = A && !o.obs && m.a && m.b ? ` data-a="tmatch" data-id="${t.id}" data-r="${r}" data-i="${i}" role="button" tabindex="0"` : '';
    return `<div class="tm${live ? ' live' : ''}${mine ? ' mine' : ''}${ed ? ' ed' : ''}"${ed}>${live ? '<span class="ttag">EN VIVO</span>' : ''}${sl(m.a, m.sa)}${sl(m.b, m.sb)}${m.v && !o.obs ? `<a class="tvid" href="${esc(m.v)}" target="_blank" rel="noopener" title="Ver video">▶</a>` : ''}${m.dl && !m.w && !o.obs ? `<small class="tdl">⏳ ${tDate(m.dl)}</small>` : ''}</div>`;
}
const tBracket = (t, o = {}) => !t.R || !t.R.length ? '' : `<div class="tbr">${t.R.map((R, r) => `<div class="trnd"><h4>${tRN(t, r)} <small>Bo${tBo(t, r)}</small></h4>${R.map((m, i) => tMatch(t, r, i, o)).join('')}</div>`).join('')}</div>`;
function tCard(t) {
    const n = tPl(t).length, ne = tIsT(t) ? (t.TM || []).length : 0, img = t.img && /^img\//.test(t.img) ? `style="--timg:url('${esc(t.img)}')"` : '';
    return `<button class="panel tcard${t.img ? ' hasimg' : ''}" ${img} data-a="topen" data-id="${t.id}"><div class="tcov">${t.img ? '' : esc(t.emo || '🏆')}</div><div class="tci"><div class="mg">${tModeB(t)}${tStB(t)}</div><h3>${esc(t.title)}</h3><div class="subtle">${esc(t.game || '')}${t.start ? ' · ' + tDate(t.start) : ''}</div><div class="subtle">${ne ? `🛡️ ${ne} equipos · ` : ''}👥 ${n}${t.cap ? ' / ' + t.cap : ''} inscritos</div></div></button>`;
}
// --- marcador por equipos (estilo «mezcla») -----------------------------
function tVS(t, r, i) {
    const m = t.R[r] && t.R[r][i]; if (!m || !m.a || !m.b) return '';
    const need = tNeed(t, r), hp = +t.nhp || 0, wk = m.w ? (m.w === m.a ? 'a' : 'b') : '', K = m.k || {};
    const T = k => tTM(k === 'a' ? m.a : m.b) || { name: '?', color: '#888' };
    const side = k => { const x = T(k), s = (k === 'a' ? m.sa : m.sb) || 0, left = Math.max(0, hp - ((k === 'a' ? m.ha : m.hb) || 0));
        return `<div class="tv-side ${k}${wk && wk !== k ? ' lost' : ''}" style="--c:${esc(x.color || '#888')}"><div class="tv-logo"><div class="em">${x.logo && /^img\//.test(x.logo) ? `<img src="${esc(x.logo)}" alt="">` : `<div class="ph"><span>${esc(x.emo || tIni(x.name))}</span></div>`}</div><div class="nm">${esc(x.name)}</div></div>
 <div class="tv-info"><div class="tv-row"><div class="tv-pips">${Array.from({ length: need }, (_, j) => `<u class="${need - 1 - j < s ? 'on' : ''}"></u>`).join('')}</div><div class="tv-score">${s}</div></div>
 ${hp ? `<div class="tv-hp${left ? '' : ' dead'}"><small>${left ? 'NEXUS ' + left + '/' + hp : 'NEXUS DESTRUIDO'}</small><div class="tv-bar${left === 1 ? ' low' : ''}" style="--n:${hp}">${Array.from({ length: hp }, (_, j) => `<i class="${j < left ? '' : 'off'}"></i>`).join('')}</div></div>` : ''}</div></div>` };
    const ros = k => { const x = T(k); return `<div class="tv-rl ${k}" style="--c:${esc(x.color || '#888')}">${tMem(x).map(id => `<span>${esc(tP(id).name)}${K[id] ? ` <em>⚔ ${K[id]}</em>` : ''}</span>`).join('')}</div>` };
    const w = wk ? T(wk) : null, sw = wk === 'a' ? [m.sa || 0, m.sb || 0] : [m.sb || 0, m.sa || 0];
    return `<div class="tv2${w ? ' won' : ''}" style="--a:${esc(T('a').color || '#888')};--b:${esc(T('b').color || '#888')};--win:${esc(w ? w.color || '#888' : '#fff')}">
 <div class="tv-ttl"><div class="eb">${esc(t.title)}</div><h2>${w ? 'VICTORIA' : 'EN JUEGO'}</h2><div class="sub">${w ? esc(w.name) + ' gana ' + sw[0] + '–' + sw[1] : tRN(t, r) + ' · Bo' + tBo(t, r)}</div></div>
 <div class="tv-band">${side('a')}<div class="tv-mid"><b>VS</b></div>${side('b')}</div>
 <div class="tv-roster">${ros('a')}<div></div>${ros('b')}</div></div>`;
}
const tVSpos = t => { if (t.live) return t.live; if (t.fin && t.R && t.R[t.fin[0]] && t.R[t.fin[0]][t.fin[1]]) return t.fin; return null };
function tStageT(t) {
    const p = tVSpos(t); if (!p) return ''; const [r, i] = p, m = t.R[r][i], live = !!t.live, hp = +t.nhp || 0, nx = tQueue(t)[0];
    const b = (a, l, k) => `<button class="btn small" data-a="${a}" data-id="${t.id}" data-s="${k}">${l}</button>`;
    return `<section class="panel pad tstage"><div class="row"><span class="tonair">${live ? 'EN VIVO' : 'RESULTADO'}</span><span class="badge">${tRN(t, r)} · Bo${tBo(t, r)}</span>${t.stream ? `<a class="btn small secondary" href="${esc(t.stream)}" target="_blank" rel="noopener">📺 Ver transmisión</a>` : ''}</div>${tVS(t, r, i)}
 ${A ? (live ? `<div class="row tv-adm">${b('tvpt', '🏆 +1 ronda ' + esc(tNmT(m.a)), 'a')}${hp ? b('tvhit', '💥 Golpe al Nexus de ' + esc(tNmT(m.a)), 'a') : ''}<button class="btn small ghost" data-a="tvundo" data-id="${t.id}">↶ Deshacer</button>${hp ? b('tvhit', '💥 Golpe al Nexus de ' + esc(tNmT(m.b)), 'b') : ''}${b('tvpt', '🏆 +1 ronda ' + esc(tNmT(m.b)), 'b')}</div><p class="subtle" style="text-align:center">${hp ? 'Al destruir un Nexus, el otro equipo gana la ronda y los dos Nexus se reparan. ' : ''}Publica para que los demás vean el marcador (tarda ~1 min). En OBS se actualiza al instante.</p>`
        : `<div class="row" style="justify-content:center">${nx && t.status !== 'Finalizado' ? `<button class="btn" data-a="tvnext" data-id="${t.id}">▶ Siguiente partida</button>` : ''}<button class="btn small ghost" data-a="tvclr" data-id="${t.id}">Quitar del escenario</button></div>`) : '<p class="subtle" style="text-align:center">El marcador se actualiza cada vez que el admin publica.</p>'}</section>`;
}
function tStage(t) { // escenario del modo en vivo
    if (tIsT(t)) return tStageT(t);
    if (!t.live) return ''; const [r, i] = t.live, m = t.R[r] && t.R[r][i]; if (!m || !m.a || !m.b) return '';
    const need = tNeed(t, r), pip = s => `<div class="tpips">${Array.from({ length: need }, (_, k) => `<u class="${k < (s || 0) ? 'on' : ''}"></u>`).join('')}</div>`;
    const btn = (s, l) => A ? `<button class="btn small" data-a="tpt" data-id="${t.id}" data-s="${s}">+1 ${l}</button>` : '';
    return `<section class="panel pad tstage"><div class="row"><span class="tonair">EN VIVO</span><span class="badge">${tRN(t, r)} · Bo${tBo(t, r)}</span>${t.stream ? `<a class="btn small secondary" href="${esc(t.stream)}" target="_blank" rel="noopener">📺 Ver transmisión</a>` : ''}</div>
 <div class="tvs"><div class="tf ${(m.sa || 0) > (m.sb || 0) ? 'lead' : ''}">${tAv(m.a, 'tbig')}<h3>${tNm(m.a)}</h3>${pip(m.sa)}</div><div class="tsc"><span>${m.sa || 0}</span><i>:</i><span>${m.sb || 0}</span></div><div class="tf ${(m.sb || 0) > (m.sa || 0) ? 'lead' : ''}">${tAv(m.b, 'tbig')}<h3>${tNm(m.b)}</h3>${pip(m.sb)}</div></div>
 ${A ? `<div class="row" style="justify-content:center">${btn('a', esc(tNmT(m.a)))}<button class="btn small ghost" data-a="tundo" data-id="${t.id}">↶ Deshacer</button>${btn('b', esc(tNmT(m.b)))}</div><p class="subtle" style="text-align:center">Publica para que los demás vean el marcador (tarda ~1 min). En OBS la vista se actualiza al instante.</p>` : '<p class="subtle" style="text-align:center">El marcador se actualiza cada vez que el admin publica.</p>'}</section>`;
}
function tQueue(t) { const L = []; (t.R || []).forEach((R, r) => R.forEach((m, i) => { if (!m.w && m.a && m.b && !(t.live && t.live[0] === r && t.live[1] === i)) L.push([r, i, m]) })); return L }
function tDetail(t) {
    const ins = tPl(t), me = U && U.pid, inn = me && ins.includes(me), pl = tPlace(t), q = tQueue(t);
    const join = t.status !== 'Inscripción' ? '' : !U ? `<button class="btn small" data-a="ulogin">Inicia sesión para inscribirte</button>` : !me ? '' : inn ? `<span class="badge cyan">✔ Inscrito</span>${tOpen(t) ? ` <button class="btn small ghost" data-a="tleave" data-id="${t.id}">Salir</button>` : ''}` : tOpen(t) ? `<button class="btn small tgoldb" data-a="tjoin" data-id="${t.id}">⚔ Inscribirme</button>` : '<span class="badge muted">Inscripción cerrada</span>';
    let mine = ''; if (me && t.R) t.R.forEach((R, r) => R.forEach((m, i) => { const ia = tWho(t, m.a).includes(me); if (!mine && !m.w && m.a && m.b && (ia || tWho(t, m.b).includes(me))) { const yo = ia ? m.a : m.b, rv = ia ? m.b : m.a; mine = `<section class="panel pad tmine"><h3>🎮 Tu partida · ${tRN(t, r)}</h3><div class="row">${tAv(yo, 'tav')}<b>${tIsT(t) ? tNm(yo) : 'Tú'}</b><span class="muted">vs</span>${tAv(rv, 'tav')}<b>${tNm(rv)}</b><span class="badge">Bo${tBo(t, r)}</span>${m.dl ? `<span class="badge amber">⏳ Antes del ${tDate(m.dl)}</span>` : ''}</div><p class="subtle">${t.mode === 'vivo' ? 'Espera tu turno en el escenario; el admin anota el marcador.' : 'Pónganse de acuerdo para jugar antes de la fecha límite y manden el resultado con su video al admin.'}</p></section>` } }));
    const adm = A ? `<div class="mg mb">${B2('tedit', '✏️ Editar', t.id)}${t.status === 'Inscripción' ? B2('tbuild', '🎲 Cerrar inscripción y armar llaves', t.id) + B2('tplayers', '👥 Inscritos', t.id) : ''}${tIsT(t) ? B2('tteam', '🛡️ Nuevo equipo', t.id) + ((t.TM || []).length ? B2('tauto', '🎲 Repartir sin equipo al azar', t.id) : '') : ''}${t.R && t.R.length ? B2('treset', '↺ Rehacer llaves', t.id) : ''}${t.R && t.R.length ? B2('tobs', '📺 Vista para OBS', t.id) : ''}${B2('tdel', '🗑 Borrar', t.id)}</div>` : '';
    const podium = t.status === 'Finalizado' && pl.c ? `<section class="panel pad tpod"><h3>🏆 Resultados</h3><div class="tpodr">${pl.s && pl.s[0] ? `<div class="tpd p2">${tAv(pl.s[0], 'tbig')}<b>${tNm(pl.s[0])}</b><small>🥈 Subcampeón</small></div>` : ''}<div class="tpd p1">${tAv(pl.c[0], 'tbig')}<b>${tNm(pl.c[0])}</b><small>🥇 Campeón</small></div>${(pl.t || []).length ? `<div class="tpd p3">${pl.t.map(x => tAv(x, 'tav')).join('')}<b>${pl.t.map(tNm).join(' y ')}</b><small>🥉 Semifinal</small></div>` : ''}</div></section>` : '';
    const prz = ['c', 's', 't', 'win', 'part'].map(k => { const z = tPz(t, k); return `<tr><td>${z.ic} ${z.n}</td><td>${+z.pl || 0}</td><td>${+z.xp || 0}</td><td>${+z.rq || 0}</td></tr>` }).join('');
    return `<div class="mg mb"><button class="btn small ghost" data-a="tback">← Torneos</button></div>
 <section class="panel pad thero${t.img ? ' hasimg' : ''}" ${t.img && /^img\//.test(t.img) ? `style="--timg:url('${esc(t.img)}')"` : ''}><div class="tcov big">${t.img ? '' : esc(t.emo || '🏆')}</div><div style="flex:1;min-width:220px"><div class="mg">${tModeB(t)}${tStB(t)}<span class="badge">Eliminación directa</span>${tIsT(t) ? `<span class="badge amber">🛡️ Por equipos · hasta ${+t.tmax || 1} por equipo</span>` : ''}${t.seed === 'azar' ? '<span class="badge">Sorteo al azar</span>' : '<span class="badge">Sembrado por ranking</span>'}</div><h2>${esc(t.title)}</h2><div class="subtle">${esc(t.game || '')}${t.start ? ' · Empieza ' + tDate(t.start) : ''}${t.regEnd && t.status === 'Inscripción' ? ' · Inscripción hasta ' + tDate(t.regEnd) : ''}</div><div class="mg mt">${join}${t.stream ? `<a class="btn small secondary" href="${esc(t.stream)}" target="_blank" rel="noopener">📺 Transmisión</a>` : ''}</div></div></section>
 ${adm}${podium}${t.mode === 'vivo' ? tStage(t) : ''}${mine}
 ${tIsT(t) ? tTeams(t, ins) : ''}
 ${t.R && t.R.length ? `<section class="panel pad"><h3>🧩 Llaves</h3>${tBracket(t)}${A ? '<p class="subtle">Toca una partida para anotar el resultado' + (t.mode === 'vivo' ? ' o mandarla al escenario' : '') + '.</p>' : ''}</section>` : tIsT(t) ? '' : `<section class="panel pad"><h3>👥 Inscritos (${ins.length}${t.cap ? ' / ' + t.cap : ''})</h3><div class="tins">${ins.map(id => `<div>${tAv(id, 'tav')}${tNm(id)}</div>`).join('') || '<p class="muted">Aún nadie se inscribe.</p>'}</div><p class="subtle">Las llaves se arman al cerrar la inscripción.</p></section>`}
 ${t.mode === 'vivo' && q.length ? `<section class="panel pad"><h3>⏭️ Siguen</h3>${q.slice(0, 4).map(([r, i, m]) => `<div class="tq">${tAv(m.a, 'tav')}${tNm(m.a)} <span class="muted">vs</span> ${tAv(m.b, 'tav')}${tNm(m.b)}<span class="badge" style="margin-left:auto">${tRN(t, r)}</span>${A ? `<button class="btn small" data-a="tlive" data-id="${t.id}" data-r="${r}" data-i="${i}">🔴 Al escenario</button>` : ''}</div>`).join('')}</section>` : ''}
 <div class="g2 mt"><section class="panel pad"><h3>📜 Reglas</h3><div class="rich">${t.desc || '<p class="muted">Sin reglas especiales.</p>'}</div></section><section class="panel pad"><h3>🏅 Premios</h3><table class="ttab"><tr><th></th><th>PL</th><th>XP pase</th><th>${RQI}</th></tr>${prz}</table></section></div>`;
}
function tTeams(t, ins) {
    const me = U && U.pid, mx = +t.tmax || 1, inT = new Set((t.TM || []).flatMap(x => x.P || [])), free = ins.filter(id => !inT.has(id));
    const card = x => { const L = (x.P || []).filter(id => tP(id) && (t.R && t.R.length || ins.includes(id))), full = L.length >= mx;
        return `<div class="tteamc${L.includes(me) ? ' mine' : ''}" style="--tmc:${esc(x.color || '#888')}"><div class="row">${tAv(x.id, 'tav')}<b class="ttn">${esc(x.name)}</b><span class="badge ${full ? 'cyan' : 'muted'}" style="margin-left:auto">${L.length} / ${mx}</span></div><div class="tins">${L.map(id => `<div>${tAv(id, 'tav')}${tNm(id)}</div>`).join('') || '<p class="muted">Sin integrantes todavía.</p>'}</div>${A ? `<div class="mg">${B3('tteam', '✏️ Editar', t.id, x.id)}${B3('tteamdel', '🗑', t.id, x.id)}</div>` : ''}</div>` };
    return `<section class="panel pad"><h3>🛡️ Equipos (${(t.TM || []).length})</h3><p class="subtle">Hasta <b>${mx}</b> ${mx === 1 ? 'jugador' : 'jugadores'} por equipo · ${ins.length}${t.cap ? ' / ' + t.cap : ''} inscritos. Inscríbete y el admin te acomoda en un equipo.</p>
 <div class="tteams">${(t.TM || []).map(card).join('') || '<p class="muted">El admin todavía no crea los equipos.</p>'}</div>
 ${!(t.R && t.R.length) && free.length ? `<h4 class="mt">⏳ Inscritos sin equipo (${free.length})</h4><div class="tins">${free.map(id => `<div>${tAv(id, 'tav')}${tNm(id)}</div>`).join('')}</div>` : ''}</section>`;
}
const B3 = (a, t, id, k) => `<button class="btn small secondary" data-a="${a}" data-id="${id}" data-k="${k}">${t}</button>`;
const B2 = (a, t, id) => `<button class="btn small secondary" data-a="${a}" data-id="${id}">${t}</button>`;
function torneos() {
    const T0 = TRN(), t = S.tid && tById(S.tid);
    if (t) return tDetail(t);
    const L = T0.L.filter(x => A || x.status !== 'Borrador').sort((a, b) => (a.status === 'Finalizado') - (b.status === 'Finalizado') || (+b.start || 0) - (+a.start || 0));
    const champs = L.filter(x => x.status === 'Finalizado').map(x => ({ t: x, c: (tPlace(x).c || [])[0] })).filter(x => x.c);
    return `${A ? `<div class="mg mb"><button class="btn small" data-a="tnew">＋ Nuevo torneo</button><span class="subtle">${T0.on ? '🟢 Visible para los jugadores' : '🔒 Oculto: solo tú lo ves'} · <a href="#" data-a="trnon">${T0.on ? 'Ocultar' : 'Mostrar'} sección</a></span></div>` : ''}
 <div class="tgrid">${L.map(tCard).join('') || '<section class="panel pad"><p class="muted">Aún no hay torneos.</p></section>'}</div>
 ${champs.length ? `<section class="panel pad mt"><h3>👑 Salón de campeones</h3>${champs.map(x => `<div class="tq">${tAv(x.c, 'tav')}<b>${tNm(x.c)}</b><span class="muted">${esc(x.t.title)}</span><span class="subtle" style="margin-left:auto">${tDate(x.t.ended)}</span></div>`).join('')}</section>` : ''}`;
}
// --- vista para OBS ---------------------------------------------------
const OBSQ = (() => { try { return new URLSearchParams(location.search).get('obs') || '' } catch (e) { return '' } })();
const OBSV = (() => { try { return new URLSearchParams(location.search).get('v') || 'llave' } catch (e) { return 'llave' } })();
function obsHTML() {
    const t = tById(OBSQ); if (!t) return '<div class="obs-empty">Torneo no encontrado</div>';
    const head = `<div class="obs-h"><span class="obs-t">${esc(t.title)}</span><span class="obs-g">${esc(t.game || '')}</span>${t.live ? '<span class="tonair">EN VIVO</span>' : ''}</div>`;
    if (OBSV === 'vs' && tIsT(t)) {
        let p = tVSpos(t); if (!p) { const q = tQueue(t)[0]; if (q) p = [q[0], q[1]] }
        if (p) return `<div class="obs-tv">${tVS(t, p[0], p[1])}</div>`;
        const pl = tPlace(t); return head + (pl.c ? `<div class="obs-champ">${tAv(pl.c[0], 'tbig')}<h1>${tNm(pl.c[0])}</h1><p>🏆 Equipo campeón</p></div>` : '');
    }
    if (OBSV === 'vs') {
        let r, i; if (t.live) [r, i] = t.live; else { const q = tQueue(t)[0]; if (q) [r, i] = q }
        const m = r != null && t.R[r][i]; if (!m) { const pl = tPlace(t); return head + (pl.c ? `<div class="obs-champ">${tAv(pl.c[0], 'tbig')}<h1>${tNm(pl.c[0])}</h1><p>🏆 Campeón</p></div>` : '') }
        return head + `<div class="obs-vs"><div class="tf">${tAv(m.a, 'tbig')}<h1>${tNm(m.a)}</h1></div><div class="obs-mid"><small>${tRN(t, r)} · Bo${tBo(t, r)}</small><div class="tsc"><span>${m.sa || 0}</span><i>:</i><span>${m.sb || 0}</span></div></div><div class="tf">${tAv(m.b, 'tbig')}<h1>${tNm(m.b)}</h1></div></div>`;
    }
    return head + tBracket(t, { obs: 1 });
}
function obsDraw() { let r = document.getElementById('obsroot'); if (!r) { r = document.createElement('div'); r.id = 'obsroot'; document.body.appendChild(r) } r.innerHTML = `<div class="obs">${obsHTML()}</div>` }
function obsBoot() {
    document.documentElement.classList.add('obsmode'); if (/[?&]bg=0/.test(location.search)) document.documentElement.classList.add('obsclear');
    const draw = obsDraw; draw();
    try { const bc = new BroadcastChannel('nx-obs'); bc.onmessage = e => { if (e.data && e.data.t && e.data.t.id === OBSQ) { const L = TRN().L, k = L.findIndex(x => x.id === OBSQ); if (k >= 0) L[k] = e.data.t; else L.push(e.data.t); draw() } } } catch (e) { }
    setInterval(async () => { try { const r = await fetch('data.json?_=' + Date.now()); const j = await r.json(); if (j && j.trn) { D.trn = j.trn; draw() } } catch (e) { } }, 15000);
}
const tvSnap = (t, m) => { (t._hs = t._hs || []).push({ sa: m.sa || 0, sb: m.sb || 0, ha: m.ha || 0, hb: m.hb || 0 }); if (t._hs.length > 40) t._hs.shift() };
function tvCheck(t, r, i) { const m = t.R[r][i], need = tNeed(t, r); if ((m.sa || 0) >= need || (m.sb || 0) >= need) { const w = m.sa > m.sb ? m.a : m.b; tWin(t, r, i, w); t.live = null; t.fin = [r, i]; delete t._hs; toast('🏁 Gana ' + tNmT(w) + ' ' + Math.max(m.sa, m.sb) + '–' + Math.min(m.sa, m.sb)); if (t.status === 'Finalizado') toast('🏆 ¡' + tNmT(w) + ' es el equipo campeón!') } }
let tBC = null; function tCast(t) { try { tBC = tBC || new BroadcastChannel('nx-obs'); tBC.postMessage({ t: JSON.parse(JSON.stringify(t)) }) } catch (e) { } }
// --- acciones -----------------------------------------------------------
function tForm(t) {
    const z = k => tPz(t || {}, k);
    return [['', '1 · Torneo', 'sec'], ['title', 'Nombre*'], ['game', 'Juego'], ['emo', 'Emoji de portada (si no subes imagen)'], ['img', 'Portada (opcional)', 'file', { max: 1200 }], ...(t && t.img ? [['rmimg', 'Portada actual', 'select', [['0', 'Conservar'], ['1', 'Quitar']]]] : []),
    ['fmt', 'Formato', 'seg', [['solo', '👤 Individual', 'Cada jugador compite por su cuenta'], ['equipos', '🛡️ Por equipos', 'Los inscritos se reparten en equipos con nombre y color']]], ['tmax', 'Jugadores por equipo (máximo, solo por equipos)', 'number', { min: 1 }], ['nhp', 'Vida del Nexus en golpes (solo por equipos; 0 = sin barra de vida)', 'number', { min: 0 }],
    ['mode', 'Modalidad', 'seg', [['rondas', '🗓️ Por rondas', 'Cada ronda tiene fecha límite; juegan cuando se pongan de acuerdo'], ['vivo', '🔴 En vivo', 'Todo en una sesión; el admin anota el marcador en el escenario']]],
    ['status', 'Estado', 'select', [['Borrador', 'Borrador (solo admin)'], ['Inscripción', 'Inscripción abierta'], ['En curso', 'En curso'], ['Finalizado', 'Finalizado']]],
    ['', '2 · Fechas y formato', 'sec'], ['start', 'Empieza', 'dt'], ['regEnd', 'Cierre de inscripción', 'dt'], ['days', 'Días por ronda (modo por rondas)', 'number'], ['cap', 'Cupo máximo de jugadores (2–32; por equipos hasta 200)', 'number'], ['seed', 'Llaves', 'select', [['rank', 'Sembrado por ranking (1.º vs último)'], ['azar', 'Sorteo al azar']]], ['bo', 'Partidas por enfrentamiento (Bo)', 'select', [['1', 'Bo1'], ['3', 'Bo3'], ['5', 'Bo5']]], ['boF', 'Gran final (Bo)', 'select', [['1', 'Bo1'], ['3', 'Bo3'], ['5', 'Bo5'], ['7', 'Bo7']]], ['stream', 'Enlace de transmisión (opcional)'],
    ['', '3 · Reglas', 'sec'], ['desc', 'Reglas y detalles', 'rich'],
    ['', '4 · Premios (PL · XP de pase · Reliquias)', 'sec'], ...['c', 's', 't', 'win', 'part'].flatMap(k => [['pz_' + k + '_pl', z(k).ic + ' ' + z(k).n + ' · PL', 'number'], ['pz_' + k + '_xp', 'XP de pase', 'number'], ['pz_' + k + '_rq', 'Reliquias', 'number']])];
}
function tVals(t) { const o = { title: '', game: '', emo: '🏆', fmt: 'solo', tmax: 5, nhp: 0, mode: 'rondas', status: 'Borrador', start: '', regEnd: '', days: 3, cap: 16, seed: 'rank', bo: '3', boF: '5', stream: '', desc: '', rmimg: '0', ...(t || {}) }; o.start = t && t.start ? toLocal(t.start) : ''; o.regEnd = t && t.regEnd ? toLocal(t.regEnd) : '';['c', 's', 't', 'win', 'part'].forEach(k => { const z = tPz(t || {}, k);['pl', 'xp', 'rq'].forEach(f => o['pz_' + k + '_' + f] = +z[f] || 0) }); o.bo = String(o.bo); o.boF = String(o.boF); return o }
async function tSave(t, o, isNew) {
    if (!(o.title || '').trim()) return toast('Ponle nombre al torneo.');
    try { const u = (o._ups || {}).img; if (u) { const path = 'img/trn-' + Date.now() + (u.gif ? '.gif' : u.png ? '.png' : '.jpg'); await repoPut(path, u.b64, 'Portada de torneo'); if (t.img) repoDel(t.img); t.img = path } else if (o.rmimg === '1' && t.img) { repoDel(t.img); t.img = '' } } catch (e) { toast('No se pudo subir la portada (' + e.message + ').') }
    const pz = {};['c', 's', 't', 'win', 'part'].forEach(k => pz[k] = { pl: Math.max(0, +o['pz_' + k + '_pl'] || 0), xp: Math.max(0, +o['pz_' + k + '_xp'] || 0), rq: Math.max(0, +o['pz_' + k + '_rq'] || 0) });
    Object.assign(t, { title: o.title.trim(), game: (o.game || '').trim(), emo: [...(o.emo || '🏆').trim()].slice(0, 2).join('') || '🏆', mode: o.mode === 'vivo' ? 'vivo' : 'rondas', status: o.status || 'Borrador', start: o.start ? new Date(o.start).getTime() : 0, regEnd: o.regEnd ? new Date(o.regEnd).getTime() : 0, days: Math.max(1, Math.min(30, +o.days || 3)), fmt: o.fmt === 'equipos' ? 'equipos' : 'solo', tmax: Math.max(1, Math.min(100, +o.tmax || 1)), nhp: Math.max(0, Math.min(20, Math.round(+o.nhp || 0))), cap: Math.max(2, Math.min(o.fmt === 'equipos' ? 200 : 32, +o.cap || 16)), seed: o.seed === 'azar' ? 'azar' : 'rank', bo: +o.bo || 3, boF: +o.boF || 5, stream: nurl(o.stream || ''), desc: o.desc || '', pz });
    if (t.R && t.R.length && (t.P || []).some(id => tIsT(t) ? !tTM(id) : !tP(id))) toast('Cambiaste el formato con las llaves ya armadas: usa ↺ Rehacer llaves.');
    if (isNew) TRN().L.push(t); pend = (isNew ? 'Creó' : 'Editó') + ' el torneo «' + t.title + '»'; touch(); closeM(); S.tid = t.id; render(); tCast(t);
}
Object.assign(act, {
    trnon(e) { if (e && e.preventDefault) e.preventDefault(); const T0 = TRN(); if (!T0.on && !confirm('¿Mostrar la sección Torneos? Los jugadores la verán en el menú en cuanto publiques.')) return; T0.on = !T0.on; pend = T0.on ? 'Mostró la sección Torneos' : 'Ocultó la sección Torneos'; touch(); toast(T0.on ? 'Torneos visibles. Publica para que los vean.' : 'Torneos ocultos.'); render() },
    topen(e) { S.tid = e.id; render(); window.scrollTo({ top: 0 }) },
    tback() { S.tid = null; render() },
    tnew() { openForm.wide = true; openForm('Nuevo torneo', tForm(), tVals(), o => tSave({ id: 't' + uid(), at: Date.now(), season: D.season, status: 'Borrador' }, o, 1)) },
    tedit(e) { const t = tById(e.id); if (!t) return; openForm.wide = true; openForm('Editar torneo', tForm(t), tVals(t), o => tSave(t, o)) },
    tdel(e) { const t = tById(e.id); if (!t || !confirm('¿Borrar el torneo «' + t.title + '»? Se quitan también sus premios.')) return; TRN().L = TRN().L.filter(x => x !== t); if (t.img) repoDel(t.img); S.tid = null; pend = 'Borró el torneo «' + t.title + '»'; touch(); render() },
    async tjoin(e) { const t = tById(e.id); if (!t || !U || !U.pid) return; if (t.cap && tIns(t).length >= t.cap) return toast('El torneo ya está lleno.'); const pid = U.pid; PEND++; PARTS.push({ c: tKey(t), p: pid }); render(); toast('¡Te inscribiste al torneo!'); const j = await api({ action: 'join', token: TOK(), chalId: tKey(t) }); PEND--; if (j.ok) softSync(); else { PARTS = PARTS.filter(x => !(x.c === tKey(t) && x.p === pid)); render(); apiErr(j, 4) } },
    async tleave(e) { const t = tById(e.id); if (!t || !U || !U.pid || !confirm('¿Salir del torneo?')) return; const pid = U.pid, old = PARTS.slice(); PEND++; PARTS = PARTS.filter(x => !(x.c === tKey(t) && x.p === pid)); render(); const j = await api({ action: 'leave', token: TOK(), chalId: tKey(t) }); PEND--; if (j.ok) softSync(); else { PARTS = old; render(); apiErr(j, 4) } },
    tplayers(e) { const t = tById(e.id); if (!t) return; const ins = tIns(t); openForm('Inscritos · ' + t.title, [['who', 'Marca quién juega (también puedes agregar a quien no se inscribió)', 'checks', D.players.filter(p => !p.paused).map(p => [p.id, p.name])]], { who: ins }, o => { const sel = [].concat(o.who || []), srv = PARTS.filter(x => x.c === tKey(t)).map(x => x.p); t.add = sel.filter(id => !srv.includes(id)); t.rem = srv.filter(id => !sel.includes(id)); pend = 'Editó los inscritos del torneo «' + t.title + '»'; touch(); closeM(); render() }) },
    tbuild(e) { const t = tById(e.id); if (!t) return; const n = tIns(t).length; if (n < 2) return toast(tIsT(t) ? 'Se necesitan al menos 2 equipos con integrantes.' : 'Se necesitan al menos 2 inscritos.'); if (tIsT(t)) { const pl = tPl(t), inT = new Set((t.TM || []).flatMap(x => x.P || [])), fr = pl.filter(id => !inT.has(id)); if (fr.length && !confirm(`⚠ ${fr.length} inscritos no tienen equipo y se quedarán fuera:\n${fr.map(id => tP(id).name).join(', ')}\n\n¿Armar las llaves de todos modos?`)) return; (t.TM || []).forEach(x => x.P = (x.P || []).filter(id => pl.includes(id))) } if (!confirm(`¿Cerrar la inscripción y armar las llaves con ${n} ${tIsT(t) ? 'equipos' : 'jugadores'} (${t.seed === 'azar' ? 'al azar' : 'sembrados por ranking'})?`)) return; if (!t.start) t.start = Date.now(); tBuild(t); if (!t.R) return; t.status = 'En curso'; pend = 'Armó las llaves del torneo «' + t.title + '»'; touch(); render(); tCast(t) },
    treset(e) { const t = tById(e.id); if (!t || !confirm('¿Rehacer las llaves? Se borran todos los resultados del torneo.')) return; t.add = (t.add || []).concat(tIsT(t) ? tPl(t) : (t.P || [])); delete t.R; delete t.P; t.live = null; t.status = 'Inscripción'; t.ended = 0; pend = 'Rehizo las llaves del torneo «' + t.title + '»'; touch(); render(); tCast(t) },
    tmatch(e) {
        const t = tById(e.id), r = +e.r, i = +e.i, m = t && t.R[r][i]; if (!m) return; const na = tNmT(m.a), nb = tNmT(m.b), need = tNeed(t, r);
        openForm(`${tRN(t, r)} · ${na} vs ${nb}`, [['note', `Bo${tBo(t, r)}: gana quien llegue a ${need}. Deja ambos en blanco para borrar el resultado.`, 'note'], ['sa', na, 'number'], ['sb', nb, 'number'], ['v', 'Video (opcional)'], ...(t.mode !== 'vivo' ? [['dl', 'Fecha límite', 'dt']] : [])], { sa: m.sa == null ? '' : m.sa, sb: m.sb == null ? '' : m.sb, v: m.v || '', dl: m.dl ? toLocal(m.dl) : '' }, o => {
            const had = !!m.w; if (o.dl) m.dl = new Date(o.dl).getTime(); m.v = nurl(o.v || '');
            if (o.sa === '' && o.sb === '') { if (had) tClearDown(t, r, i); m.w = null; m.sa = m.sb = null; delete m.at }
            else { const a = Math.max(0, +o.sa || 0), b = Math.max(0, +o.sb || 0); if (a === b) return toast('No puede haber empate.'); if (Math.max(a, b) < need && !confirm(`Nadie llegó a ${need} victorias. ¿Guardar de todos modos y dar el pase a ${a > b ? na : nb}?`)) return; const w = a > b ? m.a : m.b; if (had && m.w !== w) tClearDown(t, r, i); m.sa = a; m.sb = b; delete m.at; tWin(t, r, i, w); if (t.live && t.live[0] === r && t.live[1] === i) t.live = null; if (t.status === 'Finalizado') { sfx && sfx('nexus'); toast('🏆 ¡' + tNmT(w) + (tIsT(t) ? ' es el equipo campeón!' : ' es campeón!')) } }
            pend = 'Anotó resultado en el torneo «' + t.title + '»'; touch(); closeM(); render(); tCast(t)
        }); const f = $('#mform'); if (f && t.mode === 'vivo' && !m.w) { const b = document.createElement('button'); b.type = 'button'; b.className = 'btn small secondary'; b.textContent = '🔴 Mandar al escenario'; b.onclick = () => { closeM(); act.tlive({ id: t.id, r, i }) }; f.querySelector('.row.mt') && f.querySelector('.row.mt').prepend(b) }
    },
    tlive(e) { const t = tById(e.id); if (!t) return; const r = +e.r, i = +e.i, m = t.R[r][i]; t.live = [r, i]; t.fin = null; delete t._hs; m.sa = m.sa || 0; m.sb = m.sb || 0; pend = 'Puso en el escenario una partida del torneo «' + t.title + '»'; touch(); render(); tCast(t); window.scrollTo({ top: 0, behavior: 'smooth' }) },
    tpt(e) { const t = tById(e.id); if (!t || !t.live) return; const [r, i] = t.live, m = t.R[r][i], need = tNeed(t, r); if (e.s === 'a') m.sa = (m.sa || 0) + 1; else m.sb = (m.sb || 0) + 1; (t._hist = t._hist || []).push(e.s); if (m.sa >= need || m.sb >= need) { const w = m.sa > m.sb ? m.a : m.b; tWin(t, r, i, w); t.live = null; delete t._hist; toast('🏁 Gana ' + tNmT(w) + ' ' + Math.max(m.sa, m.sb) + '–' + Math.min(m.sa, m.sb)); const nx = tQueue(t)[0]; if (nx && t.status !== 'Finalizado') { t.live = [nx[0], nx[1]]; nx[2].sa = nx[2].sb = 0 } if (t.status === 'Finalizado') toast('🏆 ¡' + tNmT(w) + (tIsT(t) ? ' es el equipo campeón!' : ' es campeón!')) } pend = 'Marcador del torneo «' + t.title + '»'; touch(); render(); tCast(t) },
    tundo(e) { const t = tById(e.id); if (!t || !t.live) return; const [r, i] = t.live, m = t.R[r][i], h = t._hist || [], s = h.pop(); if (!s) return; if (s === 'a') m.sa = Math.max(0, m.sa - 1); else m.sb = Math.max(0, m.sb - 1); touch(); render(); tCast(t) },
    tteam(e) {
        const t = tById(e.id); if (!t) return; const x = e.k && (t.TM || []).find(m => m.id === e.k), mx = +t.tmax || 1;
        const pool = (t.R && t.R.length) ? D.players.filter(p => !p.paused).map(p => p.id) : tPl(t), taken = new Set((t.TM || []).filter(m => m !== x).flatMap(m => m.P || []));
        const opts = pool.filter(id => !taken.has(id) && tP(id)).map(id => [id, tP(id).name]);
        const used = (t.TM || []).map(m => m.color), col = x ? x.color : (TCOL.find(c => !used.includes(c)) || TCOL[(t.TM || []).length % TCOL.length]);
        openForm(x ? 'Editar equipo' : 'Nuevo equipo', [['name', 'Nombre del equipo*'], ['color', 'Color del equipo', 'color'], ['logo', 'Logo del equipo (PNG sin fondo de preferencia)', 'file', { max: 600 }], ...(x && x.logo ? [['rmlogo', 'Logo actual', 'select', [['0', 'Conservar'], ['1', 'Quitar']]]] : []), ['emo', 'Emoji o iniciales para su escudo (opcional)'], ['who', `Integrantes (máximo ${mx})${opts.length ? '' : ' · no hay inscritos libres'}`, 'checks', opts]], { name: x ? x.name : 'Equipo ' + ((t.TM || []).length + 1), color: col, emo: x ? x.emo || '' : '', who: x ? x.P || [] : [], rmlogo: '0' }, async o => {
            const nm = (o.name || '').trim(); if (!nm) return toast('Ponle nombre al equipo.'); const who = [].concat(o.who || []); if (who.length > mx) return toast(`Máximo ${mx} por equipo (marcaste ${who.length}).`);
            const c = /^#[0-9a-f]{6}$/i.test(o.color || '') ? o.color : col, em = [...(o.emo || '').trim()].slice(0, 3).join('');
            let lg = x ? x.logo || '' : ''; try { const u = (o._ups || {}).logo; if (u) { const path = 'img/team-' + Date.now() + (u.gif ? '.gif' : u.png ? '.png' : '.jpg'); await repoPut(path, u.b64, 'Logo de equipo'); if (lg) repoDel(lg); lg = path } else if (o.rmlogo === '1' && lg) { repoDel(lg); lg = '' } } catch (er) { toast('No se pudo subir el logo (' + er.message + ').') }
            if (x) Object.assign(x, { name: nm, color: c, emo: em, P: who, logo: lg }); else (t.TM = t.TM || []).push({ id: 'tm' + uid(), name: nm, color: c, emo: em, P: who, logo: lg });
            pend = (x ? 'Editó' : 'Creó') + ' el equipo «' + nm + '» del torneo «' + t.title + '»'; touch(); closeM(); render(); tCast(t)
        })
    },
    tteamdel(e) { const t = tById(e.id); if (!t) return; const x = (t.TM || []).find(m => m.id === e.k); if (!x) return; if (t.R && t.R.length && (t.P || []).includes(x.id)) return toast('Ese equipo ya está en las llaves. Usa ↺ Rehacer llaves primero.'); if (!confirm('¿Borrar el equipo «' + x.name + '»? Sus integrantes quedan sin equipo.')) return; t.TM = t.TM.filter(m => m !== x); pend = 'Borró un equipo del torneo «' + t.title + '»'; touch(); render(); tCast(t) },
    tauto(e) {
        const t = tById(e.id); if (!t || !(t.TM || []).length) return; const mx = +t.tmax || 1, inT = new Set(t.TM.flatMap(x => x.P || [])), fr = tPl(t).filter(id => !inT.has(id)).sort(() => Math.random() - .5);
        if (!fr.length) return toast('Todos los inscritos ya tienen equipo.'); if (!confirm(`¿Repartir al azar a ${fr.length} inscritos sin equipo? Primero se llenan los equipos con menos integrantes (máximo ${mx}).`)) return;
        let left = 0; fr.forEach(id => { const L = t.TM.filter(x => (x.P || []).length < mx).sort((a, b) => (a.P || []).length - (b.P || []).length); if (!L.length) { left++; return } (L[0].P = L[0].P || []).push(id) });
        pend = 'Repartió equipos del torneo «' + t.title + '»'; touch(); render(); tCast(t); toast(left ? `Quedaron ${left} sin lugar: crea otro equipo o sube el máximo por equipo.` : '¡Equipos repartidos!')
    },
    tvpt(e) { const t = tById(e.id); if (!t || !t.live) return; const [r, i] = t.live, m = t.R[r][i]; tvSnap(t, m); if (e.s === 'a') m.sa = (m.sa || 0) + 1; else m.sb = (m.sb || 0) + 1; tvCheck(t, r, i); pend = 'Marcador del torneo «' + t.title + '»'; touch(); render(); tCast(t) },
    tvhit(e) { const t = tById(e.id); if (!t || !t.live) return; const [r, i] = t.live, m = t.R[r][i], hp = +t.nhp || 0; if (!hp) return; tvSnap(t, m); const k = e.s === 'a' ? 'ha' : 'hb'; m[k] = (m[k] || 0) + 1; if (m[k] >= hp) { if (e.s === 'a') m.sb = (m.sb || 0) + 1; else m.sa = (m.sa || 0) + 1; toast('💥 ¡Nexus de ' + tNmT(e.s === 'a' ? m.a : m.b) + ' destruido!'); m.ha = 0; m.hb = 0; tvCheck(t, r, i) } pend = 'Marcador del torneo «' + t.title + '»'; touch(); render(); tCast(t) },
    tvundo(e) { const t = tById(e.id); if (!t || !t.live) return; const [r, i] = t.live, m = t.R[r][i], h = (t._hs || []).pop(); if (!h) return; Object.assign(m, h); touch(); render(); tCast(t) },
    tvnext(e) { const t = tById(e.id); if (!t) return; const nx = tQueue(t)[0]; t.fin = null; if (nx) { t.live = [nx[0], nx[1]]; nx[2].sa = nx[2].sa || 0; nx[2].sb = nx[2].sb || 0 } pend = 'Siguiente partida del torneo «' + t.title + '»'; touch(); render(); tCast(t) },
    // guarda lo que ya terminó en el servidor de Minecraft (las filas llegan de mc-torneo)
    tmc(e) { const t = tById(e.id); if (!t) return; let F = []; try { F = JSON.parse(e.filas || '[]') } catch (er) { } const n = NXMCT.guarda(t, F); if (!n) return toast('No hay resultados nuevos del servidor.'); pend = 'Guardó ' + n + (n === 1 ? ' resultado' : ' resultados') + ' de Minecraft en el torneo «' + t.title + '»'; touch(); render(); tCast(t); toast((t.status === 'Finalizado' ? '🏆 Torneo terminado. ' : '') + 'Guardado. Publica para repartir los premios.') },
    tvclr(e) { const t = tById(e.id); if (!t) return; t.fin = null; touch(); render(); tCast(t) },
    tobs(e) { const t = tById(e.id); if (!t) return; sheetOpen(`<h3>📺 Vista para OBS</h3><p>Dos pantallas listas para transmitir. Ábrelas y en OBS agrega <b>Captura de ventana</b> de esa ventana: se actualizan al instante con lo que anotes aquí (déjala abierta).</p><div class="mg"><button class="btn small" data-a="tobsw" data-id="${t.id}" data-v="llave">🧩 Llaves completas</button><button class="btn small" data-a="tobsw" data-id="${t.id}" data-v="vs">⚔️ Quién contra quién</button></div><p class="subtle mt">También puedes usar <b>Fuente de navegador</b> con estos enlaces (muestra lo publicado y se refresca cada 15 s). Agrega <code>&bg=0</code> para fondo transparente:</p><input class="field" readonly value="${location.origin + location.pathname}?obs=${t.id}&v=llave"><input class="field mt" readonly value="${location.origin + location.pathname}?obs=${t.id}&v=vs">`) },
    tobsw(e) { const w = window.open(location.pathname + '?obs=' + e.id + '&v=' + e.v, 'nxobs-' + e.v, 'width=1280,height=720'); setTimeout(() => tCast(tById(e.id)), 1500); if (!w) toast('Tu navegador bloqueó la ventana. Permite ventanas emergentes para este sitio.') }
});

// =====================================================================
//  TROFEOS DE TEMPORADA
//  El admin sube la imagen del trofeo de 1.º, 2.º y 3.er lugar (para la
//  temporada actual o una ya cerrada). Al cerrar la temporada, quien
//  quede en el podio lo recibe en su Vitrina y, la próxima vez que entre
//  al sitio, ve una animación de celebración (una sola vez).
//  Datos: D.sTr (temporada actual) y D.seasons[i].tr (cerradas).
// =====================================================================
const TRP = { 1: { n: '1.er lugar', ic: '🥇', c: '#ffc266' }, 2: { n: '2.º lugar', ic: '🥈', c: '#c6d2da' }, 3: { n: '3.er lugar', ic: '🥉', c: '#ca906c' } };
const stRows = sn => [...(sn.rows || [])].sort((a, b) => b.pl - a.pl || (b.medals || 0) - (a.medals || 0));
function stPlace(sn, p) { const R = stRows(sn); const i = R.findIndex(r => (r.pid && r.pid === p.id) || (!r.pid && r.name === p.name)); return i >= 0 && i < 3 ? i + 1 : 0 }
const stTrName = (sn, k) => ((sn.tr || {})[k] || {}).name || (k === 1 ? 'Campeón de ' : k === 2 ? 'Subcampeón de ' : 'Tercer lugar de ') + sn.name;
const stHas = (tr, k) => !!(tr && tr[k] && (tr[k].img || tr[k].name));
// trofeos que ya ganó un jugador (se suman a su colección / vitrina)
function seasonRw(p) {
    const L = []; (D.seasons || []).forEach(sn => { const k = stPlace(sn, p); if (!k || !stHas(sn.tr, k)) return; L.push({ id: 'st:' + sn.name + ':' + k, type: 'trofeo', name: stTrName(sn, k), img: sn.tr[k].img || '', desc: TRP[k].n + ' de la temporada', season: sn.name, at: sn.at, rar: k === 1 ? 'Reliquia' : k === 2 ? 'Nexus' : 'Épica', from: 'Temporada' }) });
    return L;
}
const stImg = (t, cls = '') => t && t.img && /^img\/([\w\-]+\/)?[\w.\-]+$/.test(t.img) ? `<img class="${cls}" src="${esc(t.img)}" alt="">` : `<span class="${cls} stemo">🏆</span>`;
// tarjeta para Rankings: trofeos en juego (temporada actual) o entregados (cerrada)
function stPanel(sn) {
    const cur = !sn, tr = cur ? D.sTr : sn.tr; if (![1, 2, 3].some(k => stHas(tr, k))) return A && cur ? `<section class="panel pad mt stp"><span class="eyebrow">TROFEOS DE TEMPORADA</span><p class="muted">Aún no hay trofeos para esta temporada. <a href="#" data-a="trcfg">Configurarlos</a></p></section>` : '';
    const R = sn ? stRows(sn) : null;
    return `<section class="panel pad mt stp"><div class="row" style="display:flex;align-items:center;gap:10px;flex-wrap:wrap"><span class="eyebrow">${cur ? '🏆 TROFEOS EN JUEGO' : '🏆 TROFEOS ENTREGADOS'}</span>${A ? '<button class="btn small ghost" data-a="trcfg" style="margin-left:auto">Editar trofeos</button>' : ''}</div>
 <div class="stl">${[2, 1, 3].filter(k => stHas(tr, k)).map(k => `<div class="trpt p${k}" style="--tc:${TRP[k].c}">${stImg(tr[k], 'sti')}<b>${esc(cur ? (tr[k].name || TRP[k].n) : stTrName(sn, k))}</b><small>${TRP[k].ic} ${TRP[k].n}${R && R[k - 1] ? ' · ' + esc(R[k - 1].name) : ''}</small></div>`).join('')}</div>
 ${cur ? '<p class="subtle" style="text-align:center;margin:8px 0 0">Al cerrar la temporada, el podio recibe su trofeo en la vitrina.</p>' : ''}</section>`;
}
// --- celebración (una vez por jugador y temporada) ---------------------
const stSeenK = (sn, pid) => 'nx_trs_' + sn.name + '_' + pid;
function stCheck() {
    if (!U || !U.pid || stCheck.on || OBSQ) return; const p = D.players.find(x => x.id === U.pid); if (!p) return;
    const sn = [...(D.seasons || [])].reverse().find(s => { const k = stPlace(s, p); if (!k || !stHas(s.tr, k)) return false; try { return !localStorage.getItem(stSeenK(s, p.id)) } catch (e) { return false } });
    if (sn) stCelebrate(sn, p, stPlace(sn, p));
}
function stCelebrate(sn, p, k, preview) {
    stCheck.on = 1; const t = sn.tr[k], ov = document.createElement('div'); ov.className = 'stcel'; ov.style.setProperty('--tc', TRP[k].c);
    const conf = Array.from({ length: k === 1 ? 46 : 26 }, (_, i) => `<i style="left:${(Math.random() * 100).toFixed(1)}%;animation-delay:${(Math.random() * 1.6).toFixed(2)}s;animation-duration:${(2.6 + Math.random() * 2).toFixed(2)}s;background:${['#ffc266', '#fff1b8', '#73dbe4', '#ff7772', '#b57bff'][i % 5]}"></i>`).join('');
    ov.innerHTML = `<div class="stc-rays"></div><div class="stc-conf">${conf}</div><div class="stc-box"><div class="stc-k">${k === 1 ? '¡CAMPEÓN DE LA TEMPORADA!' : k === 2 ? '¡SUBCAMPEÓN DE LA TEMPORADA!' : '¡TERCER LUGAR DE LA TEMPORADA!'}</div><div class="stc-tro">${stImg(t, 'stc-img')}</div><h2>${esc(stTrName(sn, k))}</h2><p>${TRP[k].ic} ${esc(p.name)} · ${esc(sn.name)}</p><p class="stc-sub">Tu trofeo ya está en tu vitrina.</p><div class="stc-b"><button class="btn" data-x="vit">🏆 Ver mi vitrina</button><button class="btn ghost" data-x="ok">Cerrar</button></div></div>`;
    document.body.appendChild(ov); requestAnimationFrame(() => ov.classList.add('on'));
    try { if (typeof sfx === 'function') sfx('nexus') } catch (e) { }
    const end = go => { if (!preview) try { localStorage.setItem(stSeenK(sn, p.id), '1') } catch (e) { } ov.classList.remove('on'); setTimeout(() => { ov.remove(); stCheck.on = 0; if (go) { S.page = 'jugadores'; S.psel = p.id; S.plist = false; S.ptab = 'Resumen'; render(); window.scrollTo({ top: 0 }); setTimeout(() => { const v = document.querySelector('.vit'); if (v) v.scrollIntoView({ behavior: 'smooth', block: 'center' }) }, 300) } }, 350) };
    ov.addEventListener('click', e => { const b = e.target.closest('[data-x]'); if (b) end(b.dataset.x === 'vit') });
}
// --- admin --------------------------------------------------------------
Object.assign(act, {
    trcfg(e) {
        if (e && e.preventDefault) e.preventDefault();
        const opts = [['', D.sPaused ? 'Próxima temporada (aún no empieza)' : D.season + ' (actual)'], ...[...(D.seasons || [])].reverse().map(s => [s.name, s.name + ' (cerrada)'])];
        const pick = (sname) => { const sn = sname ? (D.seasons || []).find(s => s.name === sname) : null, tr = sn ? (sn.tr || {}) : (D.sTr || {});
            openForm('Trofeos de temporada', [['sn', 'Temporada', 'select', opts], ['note', 'Sube una imagen PNG sin fondo para cada lugar (solo el 1.º es obligatorio). El nombre es opcional; si lo dejas vacío se llama «Campeón de …». ¿Lo diseñaste en la Forja? Ahí usa «Asignar a… → Trofeo de temporada» y aparecerá aquí como imagen actual.', 'note'], ...[1, 2, 3].flatMap(k => [['', TRP[k].ic + ' ' + TRP[k].n, 'sec'], ['n' + k, 'Nombre del trofeo'], ['i' + k, 'Imagen', 'file', { max: 700 }], ...(tr[k] && tr[k].img ? [['r' + k, 'Imagen actual', 'select', [['0', 'Conservar'], ['1', 'Quitar']]]] : [])])],
                { sn: sname || '', n1: (tr[1] || {}).name || '', n2: (tr[2] || {}).name || '', n3: (tr[3] || {}).name || '', r1: '0', r2: '0', r3: '0' }, async o => {
                    if ((o.sn || '') !== (sname || '')) { closeM(); return setTimeout(() => pick(o.sn), 60) }
                    const T = {}; for (const k of [1, 2, 3]) { const old = tr[k] || {}, u = (o._ups || {})['i' + k]; let img = old.img || ''; try { if (u) { const path = 'img/trofeo-' + Date.now() + '-' + k + (u.gif ? '.gif' : u.png ? '.png' : '.jpg'); await repoPut(path, u.b64, 'Trofeo de temporada'); img = path } else if (o['r' + k] === '1') img = '' } catch (x) { toast('No se pudo subir la imagen (' + x.message + ').') } const name = (o['n' + k] || '').trim(); if (img || name) T[k] = { img, name } }
                    if (sn) sn.tr = T; else D.sTr = T; pend = 'Configuró los trofeos de «' + (sn ? sn.name : D.season) + '»'; touch(); closeM(); render(); toast(sn ? 'Trofeos guardados. El podio los verá en su vitrina (y la animación al entrar) cuando publiques.' : 'Trofeos guardados. Se entregarán al cerrar la temporada.')
                });
            const f = $('#mform'), s = f && f.querySelector('[name=sn]'); if (s) s.addEventListener('change', () => { closeM(); setTimeout(() => pick(s.value), 60) });
            const sn2 = sname && (D.seasons || []).find(s => s.name === sname); if (sn2 && stHas(sn2.tr, 1)) { const b = document.createElement('button'); b.type = 'button'; b.className = 'btn small secondary'; b.textContent = '👁 Ver animación del campeón'; b.onclick = () => { const w = stRows(sn2)[0], p = w && D.players.find(x => (w.pid && x.id === w.pid) || x.name === w.name); if (p) { closeM(); stCelebrate(sn2, p, 1, true) } }; const r = f.querySelector('.row.mt'); r && r.prepend(b) }
        };
        pick((D.seasons || []).length && D.sPaused ? D.seasons[D.seasons.length - 1].name : '');
    }
});

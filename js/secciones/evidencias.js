// =====================================================================
//  EVIDENCIAS SIN REVISAR (solo admin)
//  Retos: el retado subió su video (servidor) y aún no se califica.
//  Desafíos: evidencia en el buzón sin resultado ni «Completó/No».
//  Muestra un aviso en el Command Center, números en el menú y
//  advierte antes de borrar o cerrar algo con evidencias pendientes.
// =====================================================================
function evPend() {
    const out = { d: [], c: [] }; if (!A) return out;
    (D.duels || []).forEach(d => { if (evList((DUR[d.id] || {}).u).length && !['Cumplido', 'No cumplido'].includes(dst(d))) out.d.push({ d, p: d.b }) });
    (FB.items || []).forEach(i => {
        if (i.tag !== 'Evidencia') return; const x = evParse(i.text || ''); if (!x.c || !x.p) return;
        const c = D.challenges.find(y => y.id === x.c);
        if (D.results.some(r => r.p === x.p && r.c === x.c)) return;
        if (c && ['ok', 'no'].includes((D.pst || {})[c.id + '|' + x.p])) return;
        if (out.c.some(y => y.c === x.c && y.p === x.p)) return;
        out.c.push({ c: x.c, p: x.p, t: c ? c.title : (i.title || 'Desafío borrado'), gone: !c, at: i.at });
    });
    return out;
}
const evPendN = () => { const e = evPend(); return e.d.length + e.c.length };
function evPendList(e, f) { // texto para confirmaciones
    const L = [...e.d.filter(x => !f || f(x, 'd')).map(x => '• ' + pname(x.p) + ' · reto contra ' + pname(x.d.a)), ...e.c.filter(x => !f || f(x, 'c')).map(x => '• ' + pname(x.p) + ' · desafío «' + x.t + '»')];
    return L;
}
function evBanner() {
    if (!A) return ''; const e = evPend(), n = e.d.length + e.c.length; if (!n) return '';
    return `<button class="panel evpend" data-a="evpend"><span class="evpend-i">📥</span><span><b>${n} ${n === 1 ? 'evidencia por revisar' : 'evidencias por revisar'}</b><small>${[e.d.length ? e.d.length + ' de retos' : '', e.c.length ? e.c.length + ' de desafíos' : ''].filter(Boolean).join(' · ')} · toca para verlas</small></span><span class="evpend-go">→</span></button>`;
}
function evBadges() { // números rojos en el menú
    if (!A) return; const e = evPend(), m = { retos: e.d.length, desafios: e.c.length, recomendaciones: e.c.length };
    document.querySelectorAll('#nav .nav').forEach(b => { const n = m[b.dataset.k] || 0; let s = b.querySelector('.evn'); if (!n) { if (s) s.remove(); return } if (!s) { s = document.createElement('span'); s.className = 'evn'; b.appendChild(s) } s.textContent = n });
}
Object.assign(act, {
    evpend() {
        const e = evPend();
        sheetOpen(`<h3>📥 Evidencias por revisar</h3>${!FBK() ? '<p class="subtle">Para ver también las de desafíos, guarda la clave del buzón en Recomendaciones → Configurar buzón.</p>' : ''}
 ${e.d.length ? `<h4>⚔️ Retos</h4><div class="sh-l">${e.d.map(x => `<div class="ac-row" style="cursor:default"><div><b>${esc(pname(x.p))}</b><div class="subtle">Reto de ${esc(pname(x.d.a))}${edf(x.d).game ? ' · ' + esc(edf(x.d).game) : ''}${x.d.s && x.d.s !== D.season ? ' · ' + esc(x.d.s) : ''}</div></div><button class="btn small" data-a="nav" data-k="retos" onclick="closeM()">Calificar</button></div>`).join('')}</div>` : ''}
 ${e.c.length ? `<h4 class="mt">🎯 Desafíos</h4><div class="sh-l">${e.c.map(x => `<div class="ac-row" style="cursor:default"><div><b>${esc(pname(x.p))}</b><div class="subtle">${esc(x.t)}${x.gone ? ' · <span class="red">el desafío ya se borró</span>' : ''}</div></div><button class="btn small" data-a="nav" data-k="recomendaciones" onclick="closeM()">Ver evidencia</button></div>`).join('')}</div>` : ''}
 ${!e.d.length && !e.c.length ? '<p class="muted">¡Todo al día! No hay evidencias pendientes.</p>' : ''}<div class="row mt"><button class="btn ghost" data-a="close">Cerrar</button></div>`)
    }
});

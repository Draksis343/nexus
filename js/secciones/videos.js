// =====================================================================
//  VIDEOS · un "canal" por jugador, estilo YouTube.
//  Usa D.videos ({id,p,s,url,title,src}). Sin canal elegido: canales +
//  videos recientes. Con canal (S.vch): portada, avatar y su lista.
// =====================================================================
const vidThumb = (v, q = 'mqdefault') => { const y = ytId(v.url); return y ? `https://img.youtube.com/vi/${y}/${q}.jpg` : '' };
const vidOf = pid => (D.videos || []).filter(v => v && v.url && v.p === pid);
const vidAt = v => +(v.at || 0) || (() => { const d = (D.duels || []).find(x => 'd:' + x.id === v.src); return d ? +(d.at || 0) : 0 })();
function vidSort(L) { const idx = new Map((D.videos || []).map((v, i) => [v, i])); return L.slice().sort((a, b) => (vidAt(b) - vidAt(a)) || (idx.get(b) - idx.get(a))) }
const vidSeason = v => esc(String(v.s || '').replace(/\s*-.*$/, ''));
function vidCard(v, showCh) {
    const t = vidThumb(v), p = D.players.find(x => x.id === v.p), at = vidAt(v);
    return `<button class="vcard" data-a="vplay" data-id="${esc(v.id || '')}" data-u="${esc(v.url)}"><span class="vth">${t ? `<img src="${t}" alt="" loading="lazy" onerror="this.remove()">` : ''}<span class="vfb">🎬</span><i aria-hidden="true">▶</i></span><span class="vmeta">${showCh && p ? av(p, 'vav') : ''}<span><b>${esc(v.title || 'Video')}</b><small>${showCh && p ? pnm(p) + ' · ' : ''}${vidSeason(v)}${at ? ' · ' + new Date(at).toLocaleDateString('es-MX', { day: 'numeric', month: 'short' }) : ''}</small></span></span></button>`;
}
function videos() {
    const P = D.players.filter(p => !p.paused || vidOf(p.id).length);
    if (S.vch) {
        const p = D.players.find(x => x.id === S.vch); if (!p) { S.vch = null; return videos() }
        const seasons = [...new Set(vidOf(p.id).map(v => v.s).filter(Boolean))];
        let L = vidSort(vidOf(p.id)); if (S.vss) L = L.filter(v => v.s === S.vss);
        const fb = pfondo(p), k = pfondoK(p), ef = cos(p, 'efecto');
        return `<div class="mg mb"><button class="btn small ghost" data-a="vch" data-id="">← Todos los canales</button></div>
 <section class="panel vchan"><div class="vban${k ? ' bg-' + k : ''}"${fb ? ` style="background:linear-gradient(180deg,transparent 40%,color-mix(in srgb,var(--p2) 85%,transparent)),url(${fb}) center/cover"` : ''}>${ef ? pfxCv(ef.v, ef.c, 'full') : ''}</div>
 <div class="vchead">${av(p, 'vbig')}<div><h2>${pnm(p)}</h2><div class="subtle">@${esc(p.name.replace(/\s+/g, ''))} · ${vidOf(p.id).length} ${vidOf(p.id).length === 1 ? 'video' : 'videos'}${eqt(p) ? ' · ' + esc(eqt(p).name) : ''}</div></div><div class="vchbtn"><button class="btn small secondary" data-a="openp" data-id="${p.id}">Ver perfil</button></div></div>
 <div class="vtabs"><button class="${!S.vss ? 'on' : ''}" data-a="vss" data-s="">Todos</button>${seasons.map(s => `<button class="${S.vss === s ? 'on' : ''}" data-a="vss" data-s="${esc(s)}">${esc(String(s).replace(/\s*-.*$/, ''))}</button>`).join('')}</div></section>
 ${L.length ? `<div class="vgrid mt">${L.map(v => vidCard(v)).join('')}</div>` : '<section class="panel pad mt"><p class="muted">Este canal aún no tiene videos. Aparecen aquí cuando se publica la evidencia de un reto o desafío.</p></section>'}`;
    }
    const ch = P.map(p => ({ p, L: vidSort(vidOf(p.id)) })).sort((a, b) => b.L.length - a.L.length || (vidAt(b.L[0] || {}) - vidAt(a.L[0] || {})));
    const rec = vidSort((D.videos || []).filter(v => v && v.url)).slice(0, 8);
    return `<section class="panel pad"><h2 class="section-title">📺 Canales</h2><div class="vchs">${ch.map(({ p, L }) => {
        const t = L[0] && vidThumb(L[0]); return `<button class="vchc" data-a="vch" data-id="${p.id}"><span class="vchc-b">${t ? `<img src="${t}" alt="" loading="lazy" onerror="this.remove()">` : ''}</span>${av(p, 'vmid')}<b>${pnm(p)}</b><small>${L.length} ${L.length === 1 ? 'video' : 'videos'}</small></button>`
    }).join('')}</div></section>
 <section class="panel pad mt"><h2 class="section-title">🆕 Subidos recientemente</h2>${rec.length ? `<div class="vgrid">${rec.map(v => vidCard(v, 1)).join('')}</div>` : '<p class="muted">Aún no hay videos.</p>'}</section>`;
}
Object.assign(act, {
    vnew() {
        if (!U || !U.pid) return toast('Inicia sesión para compartir un video.');
        openForm.dk = 'vnew';
        openForm('🎬 Compartir video', [['url', 'Enlace de YouTube*'], ['title', 'Título (vacío = el de YouTube)']], {}, async o => {
            if (!ytId(o.url)) return toast('Pega un enlace de YouTube válido.');
            toast('Subiendo video…');
            const j = await api({ action: 'vadd', token: TOK(), url: o.url.trim(), title: (o.title || '').trim(), s: D.season });
            if (!j.ok) return apiErr(j, 6);
            toast('¡Video compartido!'); await syncAll(); vidInj(); render();
            try { window.parent.NXDONE() } catch (e) { }
        });
    },
    async vrm(e) {
        if (!confirm('¿Quitar este video?')) return;
        const j = await api(A ? { action: 'vdel', key: FBK(), id: e.id } : { action: 'vdel', token: TOK(), id: e.id });
        if (!j.ok) return apiErr(j, 6);
        VLIB = VLIB.filter(v => v.id !== e.id); vidInj(); render(); toast('Video quitado.');
        try { window.parent.NXDONE() } catch (x) { }
    },
    vch(e) { S.page = 'videos'; S.vch = e.id || null; S.vss = ''; render(); window.scrollTo({ top: 0 }) },
    vss(e) { S.vss = e.s || ''; render() },
    vplay(e) {
        const y = ytId(e.u), v = (D.videos || []).find(x => x.id === e.id) || { url: e.u, title: 'Video' }, p = D.players.find(x => x.id === v.p);
        if (!y) { window.open(e.u, '_blank', 'noopener'); return }
        sheetOpen(`<div class="vplay"><div class="vfr"><iframe src="https://www.youtube-nocookie.com/embed/${y}?autoplay=1&rel=0" title="${esc(v.title || 'Video')}" allow="autoplay; encrypted-media; picture-in-picture; fullscreen" allowfullscreen></iframe></div><h3>${esc(v.title || 'Video')}</h3><div class="row">${p ? `<button class="btn small ghost" data-a="vch" data-id="${p.id}" onclick="closeM()">${av(p, 'vav')} ${pnm(p)}</button>` : ''}<a class="btn small secondary" href="${esc(v.url)}" target="_blank" rel="noopener noreferrer">Abrir en YouTube ↗</a><button class="btn small ghost" data-a="close">Cerrar</button></div></div>`);
        $('#mform').classList.add('logwide');
    }
});

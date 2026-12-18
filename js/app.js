/* Tiresia — applicazione */
{
  const M = window.Motore, T = window.Testi, R = window.Ricamo, P = window.Piastrelle;
  const $ = id => document.getElementById(id);
  const esc = s => String(s ?? '').replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
  const cap = s => s ? s[0].toUpperCase() + s.slice(1) : s;
  const ROM = ['I', 'II', 'III', 'IV', 'V', 'VI', 'VII', 'VIII', 'IX', 'X', 'XI', 'XII'];
  const FEM = new Set(['luna', 'venere', 'fortuna']);
  const nome = k => T.PIANETI[k].n;
  const il = k => ({ sole: 'il ', luna: 'la ', asc: "l'", mc: 'il ', nodo: 'il ', fortuna: 'la ' })[k] || '';
  const tuo = k => (FEM.has(k) ? 'la tua ' : 'il tuo ') + nome(k);
  const altuo = k => (FEM.has(k) ? 'alla tua ' : 'al tuo ') + nome(k);
  const segno = i => T.SEGNI[i];
  const gm = x => { const g = Math.floor(x), m = Math.floor((x - g) * 60); return `${g}°${String(m).padStart(2, '0')}′`; };
  const posTxt = p => `${gm(p.grado)} ${segno(p.segno).n}`;
  const g = (k, cls) => R.glifo(k, cls);
  const hash = s => { let h = 2166136261; for (let i = 0; i < s.length; i++) { h ^= s.charCodeAt(i); h = Math.imul(h, 16777619); } return h >>> 0; };
  const scegli = (arr, seme, n = 1) => { const a = [...arr], out = []; let h = seme; while (out.length < n && a.length) { h = Math.imul(h ^ (h >>> 13), 1274126177) >>> 0; out.push(a.splice(h % a.length, 1)[0]); } return out; };
  const fmtData = (d, o) => new Intl.DateTimeFormat('it-IT', o).format(d);
  const oraLoc = d => fmtData(d, { hour: '2-digit', minute: '2-digit' });
  const ASPN = { cong: 'congiunzione', sest: 'sestile', quad: 'quadratura', trig: 'trigono', opp: 'opposizione', quin: 'quinconce' };
  const tonoAsp = (asp, p) => {
    if (asp === 'cong') return ['venere', 'giove', 'sole', 'luna', 'mercurio'].includes(p) ? 0.6 : p === 'nettuno' ? -0.2 : -0.6;
    return { sest: .8, trig: 1, quad: -1, opp: -.8, quin: -.4 }[asp];
  };
  const fraseAsp = (a, b, asp) => {
    const prep = asp === 'cong' ? (FEM.has(a) ? 'congiunta ' : 'congiunto ') : `in ${ASPN[asp]} `;
    return `${cap(il(a))}${nome(a)} ${prep}${altuo(b)}`;
  };

  const ESEMPIO = { nome: 'Esempio', data: '1997-03-14', ora: '07:20', luogo: 'Venezia, Veneto', lat: 45.44, lon: 12.33, tz: 'Europe/Rome' };
  const ESEMPIO_AMICO = { id: 'esempio', nome: 'Esempio B', data: '1995-08-02', ora: '18:45', luogo: 'Napoli, Campania', lat: 40.85, lon: 14.27, tz: 'Europe/Rome', esempio: true };

  const S = { profilo: null, esempio: true, tema: null, giorno: null, amici: [], sel: null, sporchi: new Set(), citta: null };

  /* ---------------- archivio: spazio privato + browser ---------------- */
  const L = {
    get(k) { try { return JSON.parse(localStorage.getItem(k)); } catch (e) { return null; } },
    set(k, v) { try { v == null ? localStorage.removeItem(k) : localStorage.setItem(k, JSON.stringify(v)); } catch (e) { } }
  };
  const Arch = {
    db: null, uid: null,
    async avvia() {
      try {
        const c = window.claude; if (!c?.use) return;
        const [db, u] = await Promise.all([c.use('db'), c.use('user')]);
        if (!db || !u) return;
        this.uid = await u.id(); this.db = db;
        const timer = new Promise(r => setTimeout(() => r('t'), 10000));
        const snap = await Promise.race([db.doc(`data/users/${this.uid}/io`).get(), timer]);
        if (snap !== 't' && snap?.exists) {
          const p = { ...snap.data() };
          if (p.data && JSON.stringify(p) !== JSON.stringify(S.profilo)) { L.set('cr.profilo', p); impostaProfilo(p, false); }
        }
        const col = await Promise.race([db.collection(`data/users/${this.uid}/lists/amici`).get(), timer]);
        if (col !== 't' && col?.docs) {
          const lista = col.docs.map(d => ({ ...d.data() })).filter(a => a && a.data);
          if (lista.length || !col.metadata?.fromCache) { S.amici = lista; L.set('cr.amici', lista); segnaTutto(); }
        }
      } catch (e) { /* resta il salvataggio nel browser */ }
    },
    async salvaProfilo(p) { L.set('cr.profilo', p); if (this.db) try { await this.db.doc(`data/users/${this.uid}/io`).set(p); } catch (e) { } },
    async cancellaProfilo() { L.set('cr.profilo', null); if (this.db) try { await this.db.doc(`data/users/${this.uid}/io`).delete(); } catch (e) { } },
    async salvaAmico(a) { L.set('cr.amici', S.amici); if (this.db) try { await this.db.doc(`data/users/${this.uid}/lists/amici/${a.id}`).set(a); } catch (e) { } },
    async cancellaAmico(id) { L.set('cr.amici', S.amici); if (this.db) try { await this.db.doc(`data/users/${this.uid}/lists/amici/${id}`).delete(); } catch (e) { } }
  };

  /* ---------------- stato ---------------- */
  function impostaProfilo(p, salva) {
    S.profilo = p; S.esempio = !p || p === ESEMPIO;
    S.tema = M.tema(p || ESEMPIO);
    $('avviso-esempio').hidden = !S.esempio;
    if (salva) Arch.salvaProfilo(p);
    compilaProfilo();
    segnaTutto();
  }
  function segnaTutto() { S.sporchi = new Set(['oggi', 'tema', 'affinita', 'cielo', 'profilo']); mostra(); }
  const pr = () => S.profilo || ESEMPIO;

  /* ---------------- instradamento ---------------- */
  const VISTE = ['oggi', 'tema', 'affinita', 'cielo', 'profilo'];
  function vistaCorrente() { const h = location.hash.slice(1); return VISTE.includes(h) ? h : 'oggi'; }
  function mostra() {
    const v = vistaCorrente();
    for (const x of VISTE) $('v-' + x).hidden = x !== v;
    document.querySelectorAll('.schede a').forEach(a => a.dataset.v === v ? a.setAttribute('aria-current', 'page') : a.removeAttribute('aria-current'));
    if (S.sporchi.has(v)) { S.sporchi.delete(v); try { RENDER[v](); } catch (e) { console.error(e); } }
  }
  addEventListener('hashchange', () => { mostra(); scrollTo({ top: 0 }); });

  /* ================= OGGI ================= */
  function letturaGiorno(giorno) {
    const mezzodi = new Date(giorno.getFullYear(), giorno.getMonth(), giorno.getDate(), 12);
    const tr = M.transiti(S.tema, mezzodi);
    const fase = M.fase(mezzodi);
    const luna = tr.cielo[1];
    let tono = 0;
    for (const x of tr.lista.slice(0, 6)) tono += tonoAsp(x.asp, x.t) * x.peso;
    return { mezzodi, tr, fase, luna, tono };
  }

  function renderOggi() {
    const oggi = new Date(); oggi.setHours(12, 0, 0, 0);
    const giorno = S.giorno || oggi;
    const { mezzodi, tr, fase, luna, tono } = letturaGiorno(giorno);
    const p = pr(), seme = hash(p.data + p.ora + giorno.toDateString());
    const ilGiorno = giorno.toDateString() === oggi.toDateString();
    $('g-oggi').hidden = ilGiorno;
    $('oggi-arco').innerHTML = R.finestraLuna(fase.el);
    $('oggi-data').textContent = cap(fmtData(giorno, { weekday: 'long', day: 'numeric', month: 'long', year: 'numeric' }));
    const sole = S.tema.pianeti[0];
    $('oggi-per').textContent = `${ilGiorno ? 'Oggi' : 'Quel giorno'} per ${p.nome} · Sole in ${segno(sole.segno).n}${S.tema.case ? ' · Ascendente ' + segno(S.tema.case.asc / 30 | 0).n : ''}`;
    const pool = tono > 1.2 ? T.AFORISMI.a : tono < -1.2 ? T.AFORISMI.t : T.AFORISMI.n;
    $('oggi-aforisma').textContent = scegli(pool, seme)[0];
    const f = T.FASI[fase.indice];
    const retro = tr.cielo.filter(x => x.retro);
    $('oggi-sigilli').innerHTML = [
      `<li>${g('luna')}Luna in ${segno(luna.segno).n}</li>`,
      `<li>${g('sole')}${esc(f.n)} · ${Math.round(fase.frazione * 100)}%</li>`,
      ...retro.map(x => `<li class="r">${g(x.k)}${nome(x.k)} retrogrado</li>`)
    ].join('');

    // testo del giorno
    const parti = [T.LUNA_OGGI[luna.segno]];
    const cl = tr.caseOggi.find(c => c.k === 'luna');
    if (cl) parti.push(`Per te la Luna attraversa la Casa ${ROM[cl.casa - 1]}, ${T.CASE[cl.casa - 1].t.toLowerCase()}: l'umore oggi si gioca ${T.CASE[cl.casa - 1].dove}.`);
    const top = tr.lista.find(x => x.t !== 'luna') || tr.lista[0];
    if (top) {
      const P = T.PIANETI[top.t], N = T.PIANETI[top.n];
      const tt = tonoAsp(top.asp, top.t) >= 0 ? 'a' : 't';
      parti.push(`${cap(il(top.t))}${P.n} ${T.VERBI_TR[top.asp]} ${N.tocca}: ${P.porta}. ${cap(P.durata)}${top.applicativo ? ', in crescita' : ', già in calo'}. ${T.CONSIGLI[top.t][tt]}`);
    }
    parti.push(`${f.n} · ${f.v}. ${f.t}`);
    $('oggi-testo').innerHTML = parti.map(x => `<p>${esc(x)}</p>`).join('');

    const el = segno(luna.segno).el, tk = tono >= 0 ? 'a' : 't';
    const si = [...scegli(T.SI[el], seme, 3), ...scegli(T.SI_TONO[tk], seme >> 3, 1)];
    const no = [...scegli(T.NO[el], seme >> 5, 3), ...scegli(T.NO_TONO[tk], seme >> 7, 1)];
    $('oggi-si').innerHTML = si.map(x => `<li>${esc(cap(x))}</li>`).join('');
    $('oggi-no').innerHTML = no.map(x => `<li>${esc(cap(x))}</li>`).join('');
    if (!$('oggi-fiore').firstChild) $('oggi-fiore').innerHTML = R.fiore();

    // stanze
    $('oggi-aree').innerHTML = T.AREE.map(a => {
      let s = 50, migliore = null;
      for (const x of tr.lista) {
        const nat = a.nat.includes(x.n), trn = a.tr.includes(x.t);
        if (!nat && !trn) continue;
        const d = tonoAsp(x.asp, x.t) * x.peso * 4.5 * (nat ? 1 : .5);
        s += d; if (!migliore || Math.abs(d) > Math.abs(migliore.d)) migliore = { x, d };
      }
      if (cl && a.case.includes(cl.casa)) s += 6;
      s = Math.round(Math.max(6, Math.min(96, s)));
      const parola = s >= 64 ? 'favore' : s <= 38 ? 'attrito' : 'quiete';
      const sotto = migliore ? fraseAsp(migliore.x.t, migliore.x.n, migliore.x.asp) : 'Nessun transito diretto: una stanza tranquilla.';
      const chiaro = a.k === 'mente' || a.k === 'amore' || a.k === 'lavoro';
      return campione(a.n, a.col, s, parola, sotto, chiaro);
    }).join('');

    // transiti
    const lista = tr.lista.slice(0, 8);
    $('oggi-transiti').innerHTML = lista.length ? lista.map(x => {
      const P = T.PIANETI[x.t], N = T.PIANETI[x.n];
      const tt = tonoAsp(x.asp, x.t);
      const cp = coppia(x.t, x.n, x.asp);
      const testo = `${cap(il(x.t))}${P.n} ${T.VERBI_TR[x.asp]} ${N.tocca}: ${P.porta}.${cp ? ' ' + cp : ''}`;
      return `<li><div class="tr-glifi">${g(x.t)}${g(x.asp, 'gl asp' + (tt < 0 ? ' t' : ''))}${g(x.n, 'gl n')}</div>
        <h3 class="tr-titolo">${esc(fraseAsp(x.t, x.n, x.asp))} natale</h3>
        <p class="tr-meta">orbita ${gm(x.orb)} · ${x.applicativo ? 'applicativo' : 'separativo'}${x.retro ? ' · ' + nome(x.t) + ' retrogrado' : ''} · ${P.durata}</p>
        <p class="tr-testo">${esc(testo)}</p><p class="tr-consiglio">${esc(T.CONSIGLI[x.t][tt >= 0 ? 'a' : 't'])}</p></li>`;
    }).join('') : '<li><p class="vuoto">Oggi nessun pianeta forma aspetti stretti con il tuo tema: una giornata da vivere a modo tuo.</p></li>';
    $('oggi-parete').innerHTML = P.parete({ sole: segno(sole.segno).k, luna: segno(luna.segno).k, asc: S.tema.case ? segno(S.tema.case.asc / 30 | 0).k : null, pianeta: top ? top.t : 'giove', seme });
  }

  function campione(nomeC, col, v, parola, sotto, chiaro) {
    return `<div class="campione-col"><div class="campione${chiaro ? ' chiaro-c' : ''}" style="--c:${col};--h:${v}%"><div class="vano"><div class="riemp"></div><span class="targa"><b>${v}</b><i>${esc(parola)}</i></span></div><span class="etich">${esc(nomeC)}</span></div><p class="campione-sotto">${esc(sotto)}</p></div>`;
  }
  function coppia(a, b, asp) {
    const c = T.COPPIE[[a, b].join('|')] || T.COPPIE[[b, a].join('|')];
    if (!c) return '';
    const k = asp === 'cong' ? 'c' : (asp === 'trig' || asp === 'sest') ? 'a' : 't';
    return c[k] || '';
  }

  $('g-prima').addEventListener('click', () => spostaGiorno(-1));
  $('g-dopo').addEventListener('click', () => spostaGiorno(1));
  $('g-oggi').addEventListener('click', () => { S.giorno = null; renderOggi(); });
  function spostaGiorno(n) { const b = S.giorno || new Date(); S.giorno = new Date(b.getFullYear(), b.getMonth(), b.getDate() + n, 12); renderOggi(); }

  /* --- oracolo (chiede a Claude, se disponibile) --- */
  let campiona = null;
  (async () => { try { const c = window.claude; if (!c?.use) return; campiona = await c.use('sample'); if (campiona) $('oracolo').hidden = false; } catch (e) { } })();
  function riassuntoTema(t) {
    return t.pianeti.filter(p => p.k !== 'fortuna').map(p => `${nome(p.k)} in ${segno(p.segno).n} ${Math.floor(p.grado)}°${p.casa ? ' casa ' + p.casa : ''}${p.retro ? ' R' : ''}`).join('; ');
  }
  $('oracolo-form').addEventListener('submit', async e => {
    e.preventDefault();
    const q = $('oracolo-q').value.trim(); if (!q || !campiona) return;
    const b = $('oracolo-vai'), out = $('oracolo-r');
    b.disabled = true; out.textContent = 'Il cielo sta ricamando la risposta…';
    const { tr, fase, luna } = letturaGiorno(S.giorno || new Date());
    const transiti = tr.lista.slice(0, 6).map(x => `${nome(x.t)} ${ASPN[x.asp]} ${nome(x.n)} natale (orbita ${x.orb.toFixed(1)}°)`).join('; ');
    const prompt = `Sei la voce di Tiresia, un'app di astrologia. Rispondi in italiano in massimo 110 parole, seconda persona singolare, con un linguaggio neutro rispetto al genere. Tono poetico ma concreto, caldo, mai fatalista. Niente previsioni mediche, legali o finanziarie. Basati solo sui dati qui sotto, calcolati dalle posizioni reali, citando uno o due elementi astrologici in modo comprensibile.\n\nTema natale: ${riassuntoTema(S.tema)}.\nGiorno: ${fmtData(S.giorno || new Date(), { day: 'numeric', month: 'long', year: 'numeric' })}. Luna in ${segno(luna.segno).n}, ${T.FASI[fase.indice].n}. Transiti principali: ${transiti || 'nessuno stretto'}.\n\nDomanda: ${q}`;
    try {
      const r = await campiona(prompt, { onText: ({ text }) => { out.textContent = text; } });
      out.textContent = r.text;
    } catch (err) {
      out.textContent = err?.code === 'rate_limited' ? 'Il cielo ha bisogno di una pausa: riprova tra poco.' : 'La risposta non è arrivata. Riprova più tardi.';
      if (err?.code === 'not_granted') $('oracolo').hidden = true;
    } finally { b.disabled = false; }
  });

  /* ================= TEMA ================= */
  const PESI = { sole: 3, luna: 3, asc: 3, mercurio: 2, venere: 2, marte: 2, giove: 1.5, saturno: 1.5, urano: 1, nettuno: 1, plutone: 1, mc: 1 };
  function equilibri(t) {
    const el = { fuoco: 0, terra: 0, aria: 0, acqua: 0 }, mo = { cardinale: 0, fisso: 0, mobile: 0 }; let tot = 0;
    for (const p of t.pianeti) { const w = PESI[p.k]; if (!w) continue; const s = segno(p.segno); el[s.el] += w; mo[s.mod] += w; tot += w; }
    return { el, mo, tot };
  }

  function testoPianeta(p) {
    const s = segno(p.segno), k = p.k, out = [];
    if (k === 'sole') out.push(s.sole);
    else if (k === 'luna') out.push(s.luna);
    else if (T.IN_SEGNO[k] && ['urano', 'nettuno', 'plutone'].includes(k)) out.push(`${nome(k)} in ${s.n}: la tua generazione porta con sé ${T.IN_SEGNO[k][p.segno].replace(/^(Urano|Nettuno|Plutone) è a casa: /, '')}. Nel tuo tema diventa personale attraverso la casa che occupa e gli aspetti che forma.`);
    else if (k === 'nodo') out.push(T.IN_SEGNO.nodo[p.segno] + ` Il Nodo Sud, opposto, è in ${segno((p.segno + 6) % 12).n}: è il talento già noto, comodo, da non usare come rifugio.`);
    else if (k === 'fortuna') out.push(`La Parte di Fortuna in ${s.n} indica dove corpo e anima trovano agio: la fortuna arriva quando agisci ${s.modo}.`);
    else if (T.IN_SEGNO[k]) out.push(T.IN_SEGNO[k][p.segno]);
    if (p.casa && T.PIANETI[k].verbo) {
      const c = T.CASE[p.casa - 1];
      out.push(`In Casa ${ROM[p.casa - 1]}, ${c.t.toLowerCase()}: ${T.PIANETI[k].verbo} soprattutto ${c.dove}. ${c.testo}`);
    }
    return out;
  }
  function tecnico(p) {
    const s = segno(p.segno), li = [];
    const d = T.dignita(p.k, p.segno);
    if (d) li.push(`<b>Dignità</b> · ${esc(T.DIGNITA[d])}`);
    const dec = Math.floor(p.grado / 10), sdec = segno((p.segno + dec * 4) % 12);
    li.push(`<b>Decano</b> · ${dec + 1}° decano, sfumatura ${sdec.n}${dec ? ' (sotto-governo di ' + nome(sdec.gov) + ')' : ''}`);
    if (p.grado >= 29) li.push('<b>Grado anaretico</b> · 29°: un\'energia che sente l\'urgenza di compiersi, di chiudere un ciclo.');
    else if (p.grado < 1) li.push('<b>Grado iniziale</b> · 0°: energia fresca, pura, ancora acerba.');
    if (p.retro) li.push('<b>Retrogrado alla nascita</b> · l\'energia si rivolge verso l\'interno: ci metti più tempo, ma arrivi più a fondo.');
    if (p.vel && !['nodo'].includes(p.k)) li.push(`<b>Velocità</b> · ${gm(Math.abs(p.vel))} al giorno${Math.abs(p.vel) < 0.05 && p.k !== 'plutone' && p.k !== 'nettuno' ? ', quasi fermo: stazionario, molto potente' : ''}`);
    li.push(`<b>Elemento e modalità</b> · ${T.ELEMENTI[s.el].n}, ${T.MODALITA[s.mod].n.toLowerCase()}`);
    return `<ul class="tecnico">${li.map(x => `<li>${x}</li>`).join('')}</ul>`;
  }

  function renderTema() {
    const t = S.tema, p = pr();
    $('tema-ruota').innerHTML = R.ruota(t, T);
    $('tema-zodiaco').innerHTML = P.zodiaco(t, T);
    $('tema-nome').textContent = p.nome;
    const dn = new Date(p.data + 'T12:00:00');
    $('tema-nascita').textContent = `${fmtData(dn, { day: 'numeric', month: 'long', year: 'numeric' })}${t.oraNota ? ' · ore ' + p.ora : ' · ora sconosciuta'} · ${p.luogo} · ${Math.abs(p.lat).toFixed(2)}°${p.lat >= 0 ? 'N' : 'S'} ${Math.abs(p.lon).toFixed(2)}°${p.lon >= 0 ? 'E' : 'O'} · UTC${t.offset >= 0 ? '+' : '−'}${Math.floor(Math.abs(t.offset) / 60)}${t.offset % 60 ? ':' + String(Math.abs(t.offset) % 60).padStart(2, '0') : ''}`;
    const sole = t.pianeti[0], luna = t.pianeti[1], asc = t.pianeti.find(x => x.k === 'asc');
    const tre = [['sole', sole, 'Il centro'], ['luna', luna, 'Il cuore'], ['asc', asc, 'La soglia']];
    $('tema-tre').innerHTML = tre.map(([k, x, eti]) => x
      ? `<div class="chiave">${R.emblema(segno(x.segno).k, 26, k === 'luna' ? R.C.lilla : k === 'asc' ? R.C.crema : R.C.oro)}<div><h3>${nome(k)} in ${segno(x.segno).n}</h3><p>${eti} · ${gm(x.grado)} · ${esc(segno(x.segno).motto)}</p></div></div>`
      : `<div class="chiave">${R.emblema('asc', 26, R.C.oliva)}<div><h3>Ascendente</h3><p>Serve l'ora di nascita per calcolarlo, insieme alle case.</p></div></div>`).join('');

    $('tema-chiavi').innerHTML = tre.filter(x => x[1]).map(([k, x]) => {
      const s = segno(x.segno);
      return `<article><h3>${g(k)}${nome(k)} in ${s.n}</h3><p class="motto">${esc(s.motto)}</p><p>${esc(k === 'asc' ? s.asc : k === 'luna' ? s.luna : s.sole)}</p></article>`;
    }).join('');

    // posizioni
    const righe = t.pianeti.map(x => `<tr><td>${g(x.k)}${nome(x.k)}</td><td class="sg">${g(segno(x.segno).k)}${segno(x.segno).n}</td><td class="gr">${gm(x.grado)}${x.retro ? ' ʀ' : ''}</td><td>${x.casa ? ROM[x.casa - 1] : '—'}</td><td class="dg">${cap(T.dignita(x.k, x.segno)) || ''}${x.retro ? (T.dignita(x.k, x.segno) ? ' · ' : '') + 'retrogrado' : ''}</td></tr>`).join('');
    $('tema-posizioni').innerHTML = `<thead><tr><th>Punto</th><th>Segno</th><th>Grado</th><th>Casa</th><th>Condizione</th></tr></thead><tbody>${righe}</tbody>`;
    $('tema-sistema').textContent = t.case ? `Case ${t.case.sistema} · nodo medio · Parte di Fortuna ${t.case.diurno ? 'diurna' : 'notturna'} · ʀ = retrogrado` : 'Senza ora di nascita le case e l\'Ascendente non sono calcolabili; la Luna può spostarsi di qualche grado nel corso della giornata.';

    // equilibri
    const eq = equilibri(t);
    const barre = (o, col, nomi) => Object.entries(o).map(([k, v]) => `<div class="barra"><span>${nomi[k].n}</span><div class="pista"><div class="pieno" style="width:${(v / eq.tot * 100).toFixed(0)}%;--c:${col[k]}"></div></div><span class="v">${Math.round(v / eq.tot * 100)}%</span></div>`).join('');
    const elOrd = Object.entries(eq.el).sort((a, b) => b[1] - a[1]), moOrd = Object.entries(eq.mo).sort((a, b) => b[1] - a[1]);
    const carente = elOrd[3][1] / eq.tot < .12 ? T.ELEMENTI[elOrd[3][0]].car : '';
    $('tema-equilibri').innerHTML = `<div><h3>Elementi</h3><div class="barre">${barre(eq.el, { fuoco: 'var(--oro)', terra: 'var(--terra)', aria: 'var(--lilla)', acqua: 'var(--sangue)' }, T.ELEMENTI)}</div><p>${esc(T.ELEMENTI[elOrd[0][0]].dom)} ${esc(carente)}</p></div>
      <div><h3>Modalità</h3><div class="barre">${barre(eq.mo, { cardinale: 'var(--sangue)', fisso: 'var(--oro)', mobile: 'var(--lilla)' }, T.MODALITA)}</div><p>${esc(T.MODALITA[moOrd[0][0]].dom)} Polarità: ${Math.round((eq.el.fuoco + eq.el.aria) / eq.tot * 100)}% attiva (fuoco e aria), ${Math.round((eq.el.terra + eq.el.acqua) / eq.tot * 100)}% ricettiva (terra e acqua).</p></div>`;

    // pianeta per pianeta
    $('tema-pianeti').innerHTML = t.pianeti.filter(x => !['asc', 'mc'].includes(x.k)).map((x, i) => `<details${i < 2 ? ' open' : ''}><summary>${g(x.k)}<span><b>${nome(x.k)} in ${segno(x.segno).n}${x.casa ? ', Casa ' + ROM[x.casa - 1] : ''}</b><small>${gm(x.grado)} ${segno(x.segno).n}${x.retro ? ' · retrogrado' : ''}</small></span></summary><div class="dettaglio">${testoPianeta(x).map(s => `<p>${esc(s)}</p>`).join('')}${tecnico(x)}</div></details>`).join('');

    // case
    if (t.case) {
      $('tema-case').innerHTML = t.case.cusp.map((c, i) => {
        const s = segno(Math.floor(c / 30)), H = T.CASE[i];
        const gov = s.gov, pg = t.pianeti.find(x => x.k === gov);
        const ospiti = t.pianeti.filter(x => x.casa === i + 1 && !['asc', 'mc'].includes(x.k));
        const govTxt = pg ? ` Il governatore, ${nome(gov)}, si trova in Casa ${ROM[pg.casa - 1]}: ${H.t.toLowerCase()} trova la sua strada attraverso ${T.CASE[pg.casa - 1].t.toLowerCase()}.` : '';
        return `<article class="casa"><span class="num">${ROM[i]}</span><h3>${esc(H.t)}</h3><p class="cusp">cuspide ${gm(c % 30)} ${s.n}</p><p>${esc(`Con ${s.n} sulla cuspide, questo territorio si vive ${s.modo}.${govTxt}`)}</p>${ospiti.length ? `<div class="ospiti">${ospiti.map(o => g(o.k)).join('')}</div>` : ''}</article>`;
      }).join('');
    } else $('tema-case').innerHTML = '<p>Le case richiedono l\'ora di nascita. Aggiungila nel profilo per vedere come i pianeti si distribuiscono nei dodici territori della vita.</p>';

    // aspettario
    const pts = t.pianeti.filter(x => x.k !== 'fortuna');
    const mappa = {}; for (const a of t.aspetti) { mappa[a.a + '|' + a.b] = a; mappa[a.b + '|' + a.a] = a; }
    let tab = '<tbody>';
    pts.forEach((r, i) => {
      tab += `<tr><th>${g(r.k)}</th>`;
      for (let j = 0; j < i; j++) { const a = mappa[r.k + '|' + pts[j].k]; tab += `<td title="${a ? esc(fraseAsp(r.k, pts[j].k, a.asp)) : ''}">${a ? `<span style="color:${tonoAsp(a.asp, r.k) < 0 ? 'var(--rosso)' : a.asp === 'cong' ? 'var(--oro)' : '#6a4aa3'}">${g(a.asp)}</span>` : ''}</td>`; }
      tab += '</tr>';
    });
    $('tema-aspettario').innerHTML = tab + '</tbody>';
    $('tema-legenda').innerHTML = Object.entries(T.ASPETTI).map(([k, a]) => `<div><span style="color:${a.tono < 0 ? 'var(--rosso)' : k === 'cong' ? 'var(--oro)' : '#6a4aa3'}">${g(k)}</span><span><b>${a.n}</b> ${a.ang}° · ${a.natura}</span></div>`).join('');
    $('tema-aspetti').innerHTML = t.aspetti.filter(a => a.a !== 'fortuna' && a.b !== 'fortuna').map(a => {
      const A = T.ASPETTI[a.asp];
      const base = A.frase(cap(T.PIANETI[a.a].essenza), T.PIANETI[a.b].essenza);
      const cp = coppia(a.a, a.b, a.asp);
      return `<details><summary>${g(a.asp)}<span><b>${esc(nome(a.a))} ${A.n.toLowerCase()} ${esc(nome(a.b))}</b><small>orbita ${gm(a.orb)} · ${a.applicativo ? 'applicativo' : 'separativo'}</small></span></summary><div class="dettaglio"><p>${esc(base)}</p>${cp ? `<p><i>${esc(cp)}</i></p>` : ''}</div></details>`;
    }).join('');
  }

  /* ================= AFFINITÀ ================= */
  function sinastria(A, B) {
    const pa = A.pianeti.filter(x => !['fortuna', 'mc'].includes(x.k)), pb = B.pianeti.filter(x => !['fortuna', 'mc'].includes(x.k));
    const LENTI = new Set(['urano', 'nettuno', 'plutone', 'nodo']);
    const asp = M.aspetti(pa, pb, false, .75).filter(x => !(LENTI.has(x.a) && LENTI.has(x.b)));
    const COMP = { fuoco: { fuoco: 8, aria: 6, terra: -2, acqua: -3 }, terra: { terra: 8, acqua: 6, fuoco: -2, aria: -3 }, aria: { aria: 8, fuoco: 6, acqua: -2, terra: -3 }, acqua: { acqua: 8, terra: 6, aria: -2, fuoco: -3 } };
    const el = i => segno(i).el;
    const cats = T.SINASTRIA.cat.map(c => {
      let s = 50;
      for (const x of asp) {
        if (!c.p.includes(x.a) && !c.p.includes(x.b)) continue;
        let v = { cong: .9, trig: 1, sest: .8, quad: -.6, opp: -.4, quin: -.3 }[x.asp];
        if (c.k === 'attrazione' && (x.asp === 'quad' || x.asp === 'opp')) v = .6;
        if (c.k === 'durata' && (x.a === 'saturno' || x.b === 'saturno')) v = x.asp === 'quad' || x.asp === 'opp' ? .3 : 1;
        if (c.k === 'crescita' && (x.a === 'urano' || x.b === 'urano') && x.asp !== 'trig' && x.asp !== 'sest') v = .2;
        s += v * (0.5 + x.forza) * 9;
      }
      if (c.k === 'tenerezza') s += COMP[el(A.pianeti[1].segno)][el(B.pianeti[1].segno)];
      if (c.k === 'dialogo') s += COMP[el(A.pianeti[2].segno)][el(B.pianeti[2].segno)];
      if (c.k === 'attrazione') s += COMP[el(A.pianeti[0].segno)][el(B.pianeti[0].segno)] / 2;
      s = Math.round(Math.max(8, Math.min(97, s)));
      return { ...c, s, txt: s >= 64 ? c.alto : s <= 40 ? c.basso : c.medio };
    });
    const tot = Math.round(cats.reduce((a, c) => a + c.s, 0) / cats.length);
    return { asp, cats, tot };
  }
  const SIN_ASP = { cong: 'Un contatto diretto e intenso: qui vi toccate davvero, nel bene e nel male.', sest: 'Un\'intesa gentile, che si rafforza con le occasioni condivise.', trig: 'Un\'armonia spontanea: qui vi capite al volo, senza fatica.', quad: 'Un attrito vivo: scintille, discussioni, crescita. Mai noia.', opp: 'Due poli che si attraggono e si specchiano: complementari, a volte in competizione.', quin: 'Un contatto sfasato che chiede piccoli aggiustamenti continui.' };

  function renderAffinita() {
    const lista = S.amici.length ? S.amici : [ESEMPIO_AMICO];
    if (!S.sel || !lista.find(a => a.id === S.sel)) S.sel = lista[0].id;
    const B = lista.find(a => a.id === S.sel), tb = M.tema(B), ta = S.tema, p = pr();
    $('aff-io').textContent = p.nome;
    $('aff-altro').textContent = B.nome;
    if (!$('aff-rosa').firstChild) $('aff-rosa').innerHTML = R.rosa(34, 40, R.C.sangue, R.C.oliva);
    const sin = sinastria(ta, tb);
    $('aff-totale').innerHTML = `${sin.tot}<small>%</small>`;
    const top = [...sin.cats].sort((a, b) => b.s - a.s);
    $('aff-sintesi').textContent = `Il filo più forte è ${top[0].n.toLowerCase()}, il più sottile ${top[4].n.toLowerCase()}.${B.esempio ? ' (Coppia d\'esempio.)' : ''}`;
    $('aff-persone').innerHTML = lista.map(a => `<span class="persona" role="listitem" ${a.id === S.sel ? 'aria-current="true"' : ''}><button type="button" data-sel="${esc(a.id)}">${esc(a.nome)}</button>${a.esempio ? '' : `<button type="button" class="x" data-del="${esc(a.id)}" aria-label="Rimuovi ${esc(a.nome)}">×</button>`}</span>`).join('');
    const COL = ['var(--sangue)', 'var(--oliva)', 'var(--lilla)', 'var(--terra)', 'var(--oro)'];
    $('aff-cat').innerHTML = sin.cats.map((c, i) => campione(c.n, COL[i], c.s, c.s >= 64 ? 'forte' : c.s <= 40 ? 'sottile' : 'medio', c.txt, i === 1 || i === 2 || i === 4)).join('');
    const riga = (k, et) => {
      const a = ta.pianeti.find(x => x.k === k), b = tb.pianeti.find(x => x.k === k);
      const cel = x => x ? `${g(segno(x.segno).k)}${segno(x.segno).n} ${gm(x.grado)}` : 'ora sconosciuta';
      return `<tr><td>${g(k)}${et}</td><td>${cel(a)}</td><td>${cel(b)}</td></tr>`;
    };
    $('aff-confronto').innerHTML = `<thead><tr><th></th><th>${esc(p.nome)}</th><th>${esc(B.nome)}</th></tr></thead><tbody>${riga('sole', 'Sole')}${riga('luna', 'Luna')}${riga('asc', 'Ascendente')}${riga('venere', 'Venere')}${riga('marte', 'Marte')}${riga('mercurio', 'Mercurio')}</tbody>`;
    const fili = sin.asp.filter(x => !['nodo'].includes(x.a) || x.asp === 'cong').slice(0, 10);
    $('aff-aspetti').innerHTML = fili.map(x => {
      const tt = tonoAsp(x.asp, x.b);
      const prep = x.asp === 'cong' ? (FEM.has(x.b) ? 'congiunta ' : 'congiunto ') : `in ${ASPN[x.asp]} `;
      const tit = `${cap(il(x.b))}${nome(x.b)} di ${B.nome} ${prep}${altuo(x.a)}`;
      const cp = coppia(x.a, x.b, x.asp);
      return `<li><div class="tr-glifi">${g(x.b)}${g(x.asp, 'gl asp' + (tt < 0 ? ' t' : ''))}${g(x.a, 'gl n')}</div><h3 class="tr-titolo">${esc(tit)}</h3><p class="tr-meta">orbita ${gm(x.orb)}</p><p class="tr-testo">${esc(SIN_ASP[x.asp])}${cp ? ' ' + esc(cp) : ''}</p></li>`;
    }).join('') || '<li><p class="vuoto">Nessun aspetto stretto tra i due temi: un legame che si costruisce più con le scelte che con le stelle.</p></li>';
  }
  $('aff-persone').addEventListener('click', e => {
    const s = e.target.closest('[data-sel]'), d = e.target.closest('[data-del]');
    if (s) { S.sel = s.dataset.sel; renderAffinita(); }
    if (d) { const id = d.dataset.del; S.amici = S.amici.filter(a => a.id !== id); Arch.cancellaAmico(id); renderAffinita(); }
  });
  $('aff-form').addEventListener('submit', e => {
    e.preventDefault();
    const err = $('a-errore'); err.textContent = '';
    const c = cittaScelta('a');
    if (!c) { err.textContent = 'Scegli il luogo di nascita dall\'elenco.'; return; }
    const a = { id: 'p' + Date.now().toString(36), nome: $('a-nome').value.trim() || 'Senza nome', data: $('a-data').value, ora: $('a-ora').value, luogo: c.etichetta, lat: c.lat, lon: c.lon, tz: c.tz };
    if (!a.data) { err.textContent = 'Manca la data di nascita.'; return; }
    S.amici.push(a); S.sel = a.id; Arch.salvaAmico(a);
    e.target.reset(); delete $('a-luogo').dataset.scelta;
    renderAffinita(); $('v-affinita').scrollIntoView({ behavior: 'smooth' });
  });

  /* ================= IL CIELO ================= */
  function renderCielo() {
    const ora = new Date();
    const cielo = M.cielo(ora), fase = M.fase(ora);
    $('cielo-luna').innerHTML = R.finestraLuna(fase.el);
    $('cielo-ora').textContent = `${cap(fmtData(ora, { weekday: 'long', day: 'numeric', month: 'long' }))}, ore ${oraLoc(ora)} · ${T.FASI[fase.indice].n}, ${Math.round(fase.frazione * 100)}% illuminata`;
    const nodo = M.posizione('nodo', ora);
    $('cielo-tab').innerHTML = `<thead><tr><th>Pianeta</th><th>Segno</th><th>Grado</th><th>Moto</th>${S.tema.case ? '<th>Nelle tue case</th>' : ''}</tr></thead><tbody>${[...cielo, nodo].map(x => `<tr><td>${g(x.k)}${nome(x.k)}</td><td class="sg">${g(segno(x.segno).k)}${segno(x.segno).n}</td><td class="gr">${gm(x.grado)}</td><td class="dg">${x.k === 'nodo' ? 'medio' : x.retro ? 'retrogrado' : Math.abs(x.vel) < 0.02 ? 'stazionario' : 'diretto'}</td>${S.tema.case ? `<td>Casa ${ROM[M.casaDi(x.lon, S.tema.case.cusp) - 1]}</td>` : ''}</tr>`).join('')}</tbody>`;
    const retro = cielo.filter(x => x.retro);
    $('cielo-retro').innerHTML = retro.length ? retro.map(x => `<p>${g(x.k)} ${esc(T.RETRO[x.k])}</p>`).join('') : '<p>Nessun pianeta è retrogrado in questo momento: il cielo va tutto avanti.</p>';
    const lune = M.ingressiLuna(ora, 4);
    $('cielo-lune').innerHTML = lune.map(l => `<li>${g(segno(l.segno).k)}<span><b>Luna in ${segno(l.segno).n}</b><small>${cap(fmtData(l.data, { weekday: 'long', day: 'numeric', month: 'long' }))}, ore ${oraLoc(l.data)}</small></span></li>`).join('');
    const ev = M.calendario(ora, 42);
    $('cielo-cal').innerHTML = ev.map(e => {
      let gl, tit, txt;
      if (e.tipo === 'fase') { const s = segno(Math.floor(e.lon / 30)); gl = s.k; tit = `${T.EVENTI.q[e.q]} in ${s.n}`; txt = `${T.FASI[e.q * 2].t} In ${s.n} il tema è ${s.dono}; attenzione a ${s.ombra}.`; }
      else if (e.tipo === 'ingresso') { const s = segno(e.segno); gl = e.k; tit = `${nome(e.k)} entra in ${s.n}${e.retro ? ' (retrogrado)' : ''}`; txt = T.EVENTI.ingresso[e.k](s); }
      else if (e.tipo === 'stazione') { const s = segno(Math.floor(e.lon / 30)); gl = e.k; tit = `${nome(e.k)} ${e.retro ? 'diventa retrogrado' : 'torna diretto'} a ${gm(e.lon % 30)} ${s.n}`; txt = e.retro ? T.RETRO[e.k] : `${nome(e.k)} riprende il cammino: ciò che si era fermato ricomincia a muoversi.`; }
      else { const s = segno(Math.floor(e.lon / 30)); gl = e.corpo; tit = `Eclissi ${e.corpo === 'sole' ? 'di Sole' : 'di Luna'} in ${s.n}`; txt = T.EVENTI.eclissi[e.corpo]; }
      return `<li><div class="gg"><b>${e.data.getDate()}</b><small>${fmtData(e.data, { month: 'short' })}</small></div>${g(gl)}<div><h3>${esc(tit)}</h3><p>${esc(txt)}</p><span class="ora">${cap(fmtData(e.data, { weekday: 'long' }))}, ore ${oraLoc(e.data)}</span></div></li>`;
    }).join('');
  }

  /* ================= PROFILO ================= */
  function compilaProfilo() {
    const p = S.profilo;
    $('p-cancella').hidden = !p;
    if (!p) return;
    $('p-nome').value = p.nome; $('p-data').value = p.data; $('p-ora').value = p.ora || ''; $('p-ignota').checked = !p.ora;
    $('p-luogo').value = p.luogo; $('p-lat').value = p.lat; $('p-lon').value = p.lon; $('p-tz').value = p.tz;
    $('p-ora').disabled = !p.ora;
  }
  function renderProfilo() {
    if (!$('profilo-damasco').firstChild) $('profilo-damasco').innerHTML = R.damasco(61, 61, R.C.crema, 'croce');
  }
  $('p-ignota').addEventListener('change', e => { $('p-ora').disabled = e.target.checked; if (e.target.checked) $('p-ora').value = ''; });
  $('p-form').addEventListener('submit', e => {
    e.preventDefault();
    const err = $('p-errore'); err.textContent = '';
    const lat = parseFloat($('p-lat').value), lon = parseFloat($('p-lon').value), tz = $('p-tz').value;
    const data = $('p-data').value, ora = $('p-ignota').checked ? '' : $('p-ora').value;
    if (!data) { err.textContent = 'Manca la data di nascita.'; return; }
    if (!$('p-ignota').checked && !ora) { err.textContent = 'Inserisci l\'ora di nascita, oppure spunta «Non conosco l\'ora».'; return; }
    if (!isFinite(lat) || !isFinite(lon) || !tz) { err.textContent = 'Scegli il luogo di nascita dall\'elenco (o compila coordinate e fuso).'; return; }
    try { M.localeUTC(2000, 1, 1, 12, 0, tz); } catch (x) { err.textContent = 'Fuso orario non riconosciuto.'; return; }
    const p = { nome: $('p-nome').value.trim() || 'Tu', data, ora, luogo: $('p-luogo').value.trim() || `${lat.toFixed(2)}, ${lon.toFixed(2)}`, lat, lon, tz };
    impostaProfilo(p, true);
    $('p-salvato').textContent = 'Fatto: il tuo cielo è ricamato e salvato.';
    setTimeout(() => { location.hash = 'oggi'; }, 700);
  });
  $('p-cancella').addEventListener('click', () => {
    Arch.cancellaProfilo(); $('p-form').reset(); $('p-ora').disabled = false;
    impostaProfilo(null, false); $('p-salvato').textContent = 'Dati cancellati. Ora vedi di nuovo il tema d\'esempio.';
  });
  // fusi orari
  {
    let zone = []; try { zone = Intl.supportedValuesOf('timeZone'); } catch (e) { zone = ['Europe/Rome', 'UTC']; }
    if (!zone.includes('Europe/Rome')) zone.unshift('Europe/Rome');
    $('p-tz').innerHTML = zone.map(z => `<option${z === 'Europe/Rome' ? ' selected' : ''}>${esc(z)}</option>`).join('');
  }

  /* ---------------- ricerca città ---------------- */
  const norm = s => s.normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLowerCase().replace(/[’']/g, "'");
  let caricamento = null;
  function caricaCitta(stato) {
    if (S.citta) return Promise.resolve(S.citta);
    if (caricamento) return caricamento;
    caricamento = (async () => {
      const r = await fetch('cities.json');
      let testo = '';
      if (r.body?.getReader) {
        const rd = r.body.getReader(), dec = new TextDecoder(); let n = 0;
        for (;;) { const { done, value } = await rd.read(); if (done) break; n += value.length; testo += dec.decode(value, { stream: true }); stato?.(`Carico l'atlante… ${Math.round(n / 1024)} KB`); }
        testo += dec.decode();
      } else testo = await r.text();
      S.citta = JSON.parse(testo).map(c => ({ n: c[0], r: c[1], cc: c[2], lat: c[3], lon: c[4], tz: c[5], k: norm(c[0]) }));
      return S.citta;
    })();
    return caricamento;
  }
  function cittaScelta(pref) {
    const inp = $(pref + '-luogo');
    if (inp.dataset.scelta) { try { return JSON.parse(inp.dataset.scelta); } catch (e) { } }
    if (pref === 'p') return null;
    return null;
  }
  for (const box of document.querySelectorAll('.citta')) {
    const pref = box.dataset.prefisso, inp = $(pref + '-luogo'), ul = $(pref + '-elenco');
    let risultati = [], attivo = -1;
    const chiudi = () => { ul.hidden = true; inp.setAttribute('aria-expanded', 'false'); attivo = -1; };
    const scegliC = c => {
      const et = `${c.n}, ${c.r}${c.cc && c.cc !== 'IT' ? ' (' + c.cc + ')' : ''}`;
      inp.value = et; inp.dataset.scelta = JSON.stringify({ etichetta: et, lat: c.lat, lon: c.lon, tz: c.tz });
      if (pref === 'p') { $('p-lat').value = c.lat; $('p-lon').value = c.lon; $('p-tz').value = c.tz; }
      chiudi();
    };
    const disegna = () => {
      ul.innerHTML = risultati.map((c, i) => `<li role="option" id="${pref}-opt-${i}" aria-selected="${i === attivo}" data-i="${i}">${esc(c.n)}<small>${esc(c.r)} · ${esc(c.cc)}</small></li>`).join('') || '<li aria-disabled="true">Nessun luogo trovato. Prova il capoluogo più vicino.</li>';
      ul.hidden = false; inp.setAttribute('aria-expanded', 'true');
      if (attivo >= 0) inp.setAttribute('aria-activedescendant', `${pref}-opt-${attivo}`); else inp.removeAttribute('aria-activedescendant');
    };
    inp.addEventListener('input', async () => {
      delete inp.dataset.scelta;
      const q = norm(inp.value.trim()); if (q.length < 2) { chiudi(); return; }
      if (!S.citta) { ul.innerHTML = '<li aria-disabled="true">Carico l\'atlante…</li>'; ul.hidden = false; }
      const tutte = await caricaCitta(t => { if (!S.citta) ul.firstChild && (ul.firstChild.textContent = t); });
      const q2 = norm(inp.value.trim()); if (q2 !== q) return;
      const inizio = [], dentro = [];
      for (const c of tutte) { if (c.k.startsWith(q)) inizio.push(c); else if (c.k.includes(q)) dentro.push(c); if (inizio.length >= 8) break; }
      risultati = [...inizio, ...dentro].slice(0, 8); attivo = risultati.length ? 0 : -1; disegna();
    });
    inp.addEventListener('keydown', e => {
      if (ul.hidden) return;
      if (e.key === 'ArrowDown') { e.preventDefault(); attivo = Math.min(risultati.length - 1, attivo + 1); disegna(); }
      else if (e.key === 'ArrowUp') { e.preventDefault(); attivo = Math.max(0, attivo - 1); disegna(); }
      else if (e.key === 'Enter' && attivo >= 0 && risultati[attivo]) { e.preventDefault(); scegliC(risultati[attivo]); }
      else if (e.key === 'Escape') chiudi();
    });
    ul.addEventListener('mousedown', e => { const li = e.target.closest('[data-i]'); if (li) { e.preventDefault(); scegliC(risultati[+li.dataset.i]); } });
    inp.addEventListener('blur', () => setTimeout(chiudi, 150));
    inp.addEventListener('focus', () => caricaCitta());
  }

  const RENDER = { oggi: renderOggi, tema: renderTema, affinita: renderAffinita, cielo: renderCielo, profilo: renderProfilo };

  /* ---------------- avvio ---------------- */
  $('simboli').innerHTML = R.simboli();
  R.fregi();
  P.carte();
  $('piede-cancelli').innerHTML = [[R.C.lilla, R.C.terra, R.C.sangue], [R.C.sangue, R.C.oro, R.C.crema], [R.C.terra, R.C.lilla, R.C.oro], [R.C.oliva, R.C.sangue, R.C.crema]].map(([f, i, p]) => `<div>${P.cancello(f, i, p)}</div>`).join('');
  $('piede-arte').innerHTML = R.rosa(34, 40, R.C.crema, R.C.oliva) + R.emblema('sole', 26, R.C.oro) + R.rosa(34, 40, R.C.lilla, R.C.oliva);
  S.amici = L.get('cr.amici') || [];
  impostaProfilo(L.get('cr.profilo'), false);
  Arch.avvia();
}

/* Tiresia — piastrelle, tartan, grana, stelle a raggi, cancelli e fregi medievali. */
(function () {
  const C = window.Ricamo.C;
  const NS = 'xmlns="http://www.w3.org/2000/svg"';
  const uri = s => `url("data:image/svg+xml,${encodeURIComponent(s)}")`;
  const f1 = n => +n.toFixed(2);

  /* ---------- grana (rumore statico) ---------- */
  function grana(r, g, b, a) {
    return uri(`<svg ${NS} width="220" height="220"><filter id="n" x="0" y="0" width="100%" height="100%"><feTurbulence type="fractalNoise" baseFrequency=".92" numOctaves="2" seed="7" stitchTiles="stitch"/><feColorMatrix values="0 0 0 0 ${r} 0 0 0 0 ${g} 0 0 0 0 ${b} 0 0 0 ${a} ${-a * .42}"/></filter><rect width="220" height="220" filter="url(#n)"/></svg>`);
  }

  /* ---------- tartan ---------- */
  function tartan(base, fili, size = 64) {
    let s = `<rect width="${size}" height="${size}" fill="${base}"/>`;
    for (const [c, x, w, a] of fili) s += `<rect x="${x}" width="${w}" height="${size}" fill="${c}" opacity="${a}"/><rect y="${x}" width="${size}" height="${w}" fill="${c}" opacity="${a}"/>`;
    s += '<g stroke="#000" stroke-opacity=".16" stroke-width="1.1">';
    for (let i = -size; i < size; i += 4) s += `<line x1="${i}" y1="${size}" x2="${i + size}" y2="0"/>`;
    return uri(`<svg ${NS} width="${size}" height="${size}">${s}</g></svg>`);
  }
  const TARTAN = {
    sangue: [C.sangue, [[C.terra, 0, 14, .7], [C.terra, 24, 5, .6], [C.oro, 38, 2, .95], [C.oliva, 46, 9, .55], [C.crema, 59, 1.5, .85]]],
    lilla: [C.lilla, [[C.terra, 0, 12, .45], [C.crema, 22, 4, .6], [C.oro, 36, 2, .95], [C.sangue, 46, 7, .5], [C.terra, 58, 1.5, .8]]],
    oliva: [C.oliva, [[C.terra, 0, 16, .55], [C.crema, 28, 2, .85], [C.sangue, 40, 7, .6], [C.oro, 54, 2, .95]]],
    terra: [C.terra, [[C.sangue, 0, 14, .85], [C.oro, 22, 2, .9], [C.oliva, 34, 10, .55], [C.lilla, 54, 1.5, .95]]],
    oro: [C.oro, [[C.sangue, 0, 12, .55], [C.terra, 20, 3, .75], [C.crema, 32, 9, .35], [C.lilla, 52, 2, .95]]]
  };

  /* ---------- stella a raggi con il foro ---------- */
  function stellaPath(cx, cy, n, R, r, buco, rot = -90, irregolare = 0) {
    let d = '';
    for (let i = 0; i < n * 2; i++) {
      const a = (rot + i * 180 / n) * Math.PI / 180;
      const rr = i % 2 ? r : R * (1 - irregolare * ((i * 37) % 5) / 10);
      d += (i ? 'L' : 'M') + f1(cx + Math.cos(a) * rr) + ' ' + f1(cy + Math.sin(a) * rr);
    }
    d += 'Z';
    if (buco) d += `M${f1(cx + buco)} ${cy}a${buco} ${buco} 0 1 0 ${-2 * buco} 0a${buco} ${buco} 0 1 0 ${2 * buco} 0Z`;
    return d;
  }
  const stella = (c, n, R, r, buco, irr = 0, cx = 50, cy = 50) => `<path d="${stellaPath(cx, cy, n, R, r, buco, -90, irr)}" fill="${c}" fill-rule="evenodd" stroke="${c}" stroke-width="3" stroke-linejoin="round"/>`;

  /* ---------- motivi delle piastrelle (100×100) ---------- */
  const foglia = (L, w) => `M0 ${-L}C${w} ${-L / 2} ${w} ${L / 2} 0 ${L}C${-w} ${L / 2} ${-w} ${-L / 2} 0 ${-L}Z`;
  const angoli = c => [[9, 9, 1, 1], [91, 9, -1, 1], [9, 91, 1, -1], [91, 91, -1, -1]].map(([x, y, sx, sy]) =>
    `<circle cx="${x}" cy="${y}" r="3"/><circle cx="${x + 6 * sx}" cy="${y}" r="2.3"/><circle cx="${x}" cy="${y + 6 * sy}" r="2.3"/><path d="M${x + 3 * sx} ${y + 3 * sy}L${x + 9 * sx} ${y + 9 * sy}" stroke="${c}" stroke-width="1.6"/>`).join('');

  const MOTIVI = {
    rosone(c, f) {
      let s = `<circle cx="50" cy="50" r="44" fill="none" stroke="${c}" stroke-width="3.5"/><circle cx="50" cy="50" r="38" fill="${c}"/>`;
      for (let i = 0; i < 12; i++) s += `<path d="${foglia(10, 5)}" fill="${f}" transform="translate(50 50) rotate(${i * 30}) translate(0 -24)"/><circle cx="50" cy="15" r="2" fill="${f}" transform="rotate(${i * 30 + 15} 50 50)"/>`;
      for (let i = 0; i < 12; i++) s += `<path d="M50 40V18" stroke="${f}" stroke-width="1.4" transform="rotate(${i * 30 + 15} 50 50)"/>`;
      return s + `<circle cx="50" cy="50" r="10" fill="${f}"/><circle cx="50" cy="50" r="6" fill="${c}"/><circle cx="50" cy="50" r="2.2" fill="${f}"/>`;
    },
    giglio(c) {
      const meta = 'M44 51C30 55 17 47 19 34C21 25 32 25 34 33C29 34 28 41 34 44C38 46 42 46 44 44ZM43 61C39 72 30 78 22 76C30 72 35 66 37 61Z';
      return `<g fill="${c}"><path d="M50 10C59 23 63 36 56 52H44C37 36 41 23 50 10Z"/><path d="${meta}"/><path d="${meta}" transform="translate(100 0) scale(-1 1)"/><rect x="30" y="52" width="40" height="8" rx="2"/><path d="M46 61H54L50 88Z"/></g>` + angoli(c).replace(/<circle/g, `<circle fill="${c}"`);
    },
    nodo(c, f) {
      const cerchi = [[50, 33], [67, 50], [50, 67], [33, 50]].map(([x, y]) => `<circle cx="${x}" cy="${y}" r="17"/>`).join('');
      return `<g fill="none" stroke="${c}" stroke-width="10">${cerchi}<rect x="27" y="27" width="46" height="46" transform="rotate(45 50 50)"/></g><g fill="none" stroke="${f}" stroke-width="3.2">${cerchi}<rect x="27" y="27" width="46" height="46" transform="rotate(45 50 50)"/></g><circle cx="50" cy="50" r="5" fill="${c}"/>`;
    },
    torre(c, f) {
      let s = `<g fill="${c}"><rect x="22" y="46" width="56" height="42"/><rect x="39" y="20" width="22" height="28"/><rect x="14" y="88" width="72" height="5"/>`;
      for (let i = 0; i < 5; i++) s += `<rect x="${22 + i * 12.25}" y="39" width="7" height="8"/>`;
      for (let i = 0; i < 3; i++) s += `<rect x="${39 + i * 8.5}" y="14" width="5" height="7"/>`;
      s += `<path d="M50 14V3" stroke="${c}" stroke-width="2"/><path d="M50 3L62 6.5L50 10Z"/></g>`;
      return s + `<g fill="${f}"><path d="M43 88V75A7 7 0 0 1 57 75V88Z"/><path d="M29 66V58A3 3 0 0 1 35 58V66Z"/><path d="M65 66V58A3 3 0 0 1 71 58V66Z"/><path d="M47 38V30A3 3 0 0 1 53 30V38Z"/></g>`;
    },
    stella8: c => stella(c, 8, 40, 12, 7),
    stella5: c => stella(c, 5, 44, 11, 8, .9),
    stella12: c => stella(c, 12, 38, 18, 6),
    falce(c, f) {
      return `<circle cx="46" cy="52" r="32" fill="${c}"/><circle cx="60" cy="44" r="28" fill="${f}"/>` + stella(c, 4, 9, 2.5, 0, 0, 74, 70) + stella(c, 4, 6, 1.8, 0, 0, 84, 30) + stella(c, 4, 5, 1.5, 0, 0, 62, 86);
    },
    saturno(c, f) {
      return `<ellipse cx="50" cy="50" rx="40" ry="11" fill="none" stroke="${c}" stroke-width="5" transform="rotate(-22 50 50)"/><circle cx="50" cy="50" r="19" fill="${c}"/><path d="M12.9 65.3A40 11 -22 0 0 87.1 34.7" fill="none" stroke="${f}" stroke-width="10" transform="rotate(0)"/><path d="M12.9 65.3A40 11 -22 0 0 87.1 34.7" fill="none" stroke="${c}" stroke-width="5"/>` + stella(c, 4, 6, 1.8, 0, 0, 20, 22) + stella(c, 4, 5, 1.5, 0, 0, 82, 80);
    },
    uroboro(c, f) {
      let s = `<circle cx="50" cy="52" r="29" fill="none" stroke="${c}" stroke-width="13"/>`;
      for (let i = 0; i < 18; i++) s += `<path d="M50 20a5 5 0 0 0 0 7" fill="none" stroke="${f}" stroke-width="1.4" transform="rotate(${i * 20 + 30} 50 52)"/>`;
      return s + `<g transform="rotate(-38 50 52)"><path d="M50 15C62 15 66 21 66 25C66 30 60 33 50 32C46 31 44 28 44 25C44 20 46 15 50 15Z" fill="${c}"/><circle cx="58" cy="22" r="2" fill="${f}"/><path d="M66 26L74 27L66 29Z" fill="${c}"/></g>`;
    },
    foglie(c, f) {
      let s = '';
      for (let i = 0; i < 4; i++) s += `<g transform="translate(50 50) rotate(${45 + i * 90}) translate(0 -25)"><path d="${foglia(22, 13)}" fill="${c}"/><path d="M0 -18V18M0 -6L-6 -12M0 -6L6 -12M0 4L-7 -2M0 4L7 -2" stroke="${f}" stroke-width="1.6" fill="none"/></g>`;
      s += `<circle cx="50" cy="50" r="12" fill="${c}"/>`;
      for (let i = 0; i < 8; i++) s += `<circle cx="50" cy="41.5" r="2.2" fill="${f}" transform="rotate(${i * 45} 50 50)"/>`;
      return s + `<circle cx="50" cy="50" r="3" fill="${f}"/>`;
    },
    quarti(c) {
      let g = `<path d="M100 18A82 82 0 0 0 18 100" stroke-width="10"/><path d="M100 50A50 50 0 0 0 50 100" stroke-width="5"/>`, pt = '';
      for (let i = 0; i < 5; i++) { const a = (191 + i * 17) * Math.PI / 180; pt += `<circle cx="${f1(100 + Math.cos(a) * 66)}" cy="${f1(100 + Math.sin(a) * 66)}" r="4.5"/>`; }
      const set = `<g fill="none" stroke="${c}">${g}</g><g fill="${c}">${pt}</g>`;
      return set + `<g transform="rotate(180 50 50)">${set}</g>`;
    },
    rombi(c) {
      let s = `<g stroke="${c}" stroke-width="3" fill="none">`;
      for (let i = -100; i <= 100; i += 25) s += `<path d="M${i} 0L${i + 100} 100M${i + 100} 0L${i} 100"/>`;
      s += `</g><g fill="${c}">`;
      for (let m = 0; m <= 8; m++) for (let n = 0; n <= 8; n++) if ((m + n) % 2) s += `<circle cx="${m * 12.5}" cy="${n * 12.5}" r="2.6"/>`;
      return s + '</g>';
    },
    sole(c, f) {
      let s = '';
      for (let i = 0; i < 16; i++) { const L = i % 2 ? 31 : 43; s += `<path d="M47 50L50 ${50 - L}L53 50Z" fill="${c}" transform="rotate(${i * 22.5} 50 50)"/>`; }
      return s + `<circle cx="50" cy="50" r="19" fill="${c}"/><circle cx="50" cy="50" r="13" fill="none" stroke="${f}" stroke-width="2"/><circle cx="50" cy="50" r="4" fill="${f}"/>`;
    },
    cometa(c) {
      let s = `<g stroke="${c}" stroke-linecap="round">`;
      [[14, 8], [8, 5], [4, 3]].forEach(([w, o], i) => { s += `<path d="M62 38L${16 + i * 6} ${84 - i * 2}" stroke-width="${w}" opacity="${1 - i * .25}" transform="rotate(${(i - 1) * 7} 62 38)"/>`; });
      return s + `</g><circle cx="66" cy="34" r="12" fill="${c}"/>` + stella(c, 4, 7, 2, 0, 0, 22, 24) + stella(c, 4, 5, 1.5, 0, 0, 86, 74);
    },
    clessidra(c, f) {
      return `<g fill="${c}"><rect x="24" y="12" width="52" height="7" rx="2"/><rect x="24" y="81" width="52" height="7" rx="2"/><path d="M30 19H70C70 38 54 44 54 50C54 56 70 62 70 81H30C30 62 46 56 46 50C46 44 30 38 30 19Z"/></g><path d="M36 25H64C62 34 52 40 50 46C48 40 38 34 36 25ZM50 60C46 66 36 70 35 76H65C64 70 54 66 50 60Z" fill="${f}"/>` + angoli(c).replace(/<circle/g, `<circle fill="${c}"`);
    },
    glifo(c, f, k) {
      return `<circle cx="50" cy="50" r="38" fill="none" stroke="${c}" stroke-width="4"/><circle cx="50" cy="50" r="32" fill="none" stroke="${c}" stroke-width="1.3" stroke-dasharray="1 4" stroke-linecap="round"/><use href="#g-${k}" x="27" y="27" width="46" height="46" style="color:${c}"/>` + angoli(c).replace(/<circle/g, `<circle fill="${c}"`);
    }
  };

  function piastrella(motivo, fondo, colore, extra) {
    const m = MOTIVI[motivo](colore, fondo, extra);
    return `<svg viewBox="0 0 100 100" preserveAspectRatio="xMidYMid slice" aria-hidden="true"><rect width="100" height="100" fill="${fondo}"/>${m}</svg>`;
  }

  /* ---------- parete di piastrelle del giorno ---------- */
  const COPPIE_COL = [[C.sangue, C.oro], [C.oro, C.sangue], [C.lilla, C.terra], [C.terra, C.lilla], [C.oliva, C.crema], [C.crema, C.sangue], [C.terra, C.oro], [C.sangue, C.crema], [C.oliva, C.terra], [C.lilla, C.sangue], [C.oro, C.terra], [C.crema, C.oliva]];
  function parete(o) {
    // o: {sole, luna, asc, pianeta, seme}
    const piccole = ['giglio', 'stella8', 'torre', 'nodo', 'saturno', 'falce', 'foglie', 'quarti', ['glifo', o.sole], 'uroboro', 'sole', 'stella5', ['glifo', o.asc || 'stella12'], 'rombi', ['glifo', o.pianeta], 'cometa'];
    let h = o.seme >>> 0;
    const col = () => { h = Math.imul(h ^ (h >>> 15), 2246822507) >>> 0; return COPPIE_COL[h % COPPIE_COL.length]; };
    const t = (m, cls, cc) => { const [ff, cl] = cc || col(); const [mm, ex] = Array.isArray(m) ? m : [m]; const k = mm === 'glifo' && ex === 'stella12' ? 'stella12' : mm; return `<div class="pz ${cls || ''}">${piastrella(k, ff, cl, ex)}</div>`; };
    const out = [t('rosone', 'grande', [C.sangue, C.oro])];
    piccole.slice(0, 4).forEach(m => out.push(t(m)));
    out.push(t(['glifo', o.luna], 'grande', [C.terra, C.lilla]));
    piccole.slice(4).forEach(m => out.push(t(m)));
    return out.join('');
  }

  /* ---------- lo zodiaco a piastrelle del tema ---------- */
  function zodiaco(t, T) {
    const COL = { fuoco: [C.oro, C.terra], terra: [C.oliva, C.crema], aria: [C.lilla, C.terra], acqua: [C.sangue, C.crema] };
    const chiavi = {};
    const sole = t.pianeti[0], luna = t.pianeti[1], asc = t.pianeti.find(p => p.k === 'asc');
    chiavi[sole.segno] = (chiavi[sole.segno] || []).concat('Sole');
    chiavi[luna.segno] = (chiavi[luna.segno] || []).concat('Luna');
    if (asc) chiavi[asc.segno] = (chiavi[asc.segno] || []).concat('Asc');
    return T.SEGNI.map((s, i) => {
      const [ff, cl] = COL[s.el];
      const ospiti = t.pianeti.filter(p => p.segno === i && !['asc', 'mc', 'fortuna'].includes(p.k));
      const k = chiavi[i];
      return `<div class="zt${k ? ' chiave-z' : ''}" style="--zf:${ff};--zc:${cl}">${piastrella('glifo', ff, cl, s.k)}<span class="zn">${s.n}</span>${k ? `<span class="zk">${k.join(' · ')}</span>` : ''}${ospiti.length ? `<span class="zo">${ospiti.map(p => `<svg class="gl" viewBox="0 0 20 20"><use href="#g-${p.k}"/></svg>`).join('')}</span>` : ''}</div>`;
    }).join('');
  }

  /* ---------- cancello in ferro battuto ---------- */
  function cancello(fondo, ferro, punte) {
    const meta = `
      <path d="M20 212V44M40 212V40M60 212V34M80 212V22M100 212V12"/>
      <path d="M20 44C56 16 84 14 100 14"/>
      <path d="M20 122H100M20 152H100M20 206H100"/>
      <path d="M40 206C40 168 16 160 18 116C20 76 62 64 66 96C68 112 50 116 48 104C47 96 56 94 57 100"/>
      <path d="M100 152C100 126 70 122 70 96C70 74 92 70 94 86C95 94 86 96 85 90"/>
      <path d="M60 206C60 186 80 182 80 166C80 158 72 156 70 162"/>
      <path d="M20 206C8 206 4 196 11 190C16 186 21 191 18 195"/>
      <path d="M40 152C40 170 58 176 60 192"/>`;
    const anelli = [20, 40, 60, 80, 100].map(x => `<circle cx="${x}" cy="137" r="8"/>`).join('');
    const lance = [[40, 40], [60, 34], [80, 22], [100, 12]].map(([x, y]) => `<path d="M${x} ${y - 14}L${x + 5} ${y - 4}L${x} ${y}L${x - 5} ${y - 4}Z"/>`).join('');
    const lato = `<g fill="none" stroke="${ferro}" stroke-width="4.2" stroke-linecap="round" stroke-linejoin="round">${meta}${anelli}</g><g fill="${punte}">${lance}<circle cx="20" cy="38" r="5"/></g>`;
    return `<svg viewBox="0 0 200 228" aria-hidden="true"><rect width="200" height="228" fill="${fondo}"/>${lato}<g transform="translate(200 0) scale(-1 1)">${lato}</g><path d="M100 2L106 12L100 18L94 12Z" fill="${punte}"/><circle cx="100" cy="137" r="4" fill="${punte}"/><circle cx="100" cy="92" r="5" fill="${punte}"/></svg>`;
  }

  /* ---------- fregi medievali (sfondi CSS) ---------- */
  function carte() {
    const r = document.documentElement.style;
    r.setProperty('--grana', grana(0.16, 0.1, 0.03, 1.15));
    r.setProperty('--grana-chiara', grana(0.99, 0.92, 0.72, .95));
    for (const [k, [b, fl]] of Object.entries(TARTAN)) r.setProperty('--tartan-' + k, tartan(b, fl));
    // vite fra due binari
    r.setProperty('--fregio-vite', uri(`<svg ${NS} width="64" height="34"><rect width="64" height="34" fill="${C.terra}"/><g fill="${C.crema}"><rect y="3" width="64" height="3"/><rect y="28" width="64" height="3"/></g><path d="M0 17C16 6 16 6 32 17C48 28 48 28 64 17" fill="none" stroke="${C.crema}" stroke-width="2.6"/><path d="M16 11C13 7 15 4 19 4C18 8 18 9 16 11Z" fill="${C.oro}"/><path d="M48 23C51 27 49 30 45 30C46 26 46 25 48 23Z" fill="${C.oro}"/><path d="M24 13C28 12 30 9 29 7C26 8 24 10 24 13ZM40 21C36 22 34 25 35 27C38 26 40 24 40 21Z" fill="${C.lilla}"/></svg>`));
    // cuori a volute con denti
    r.setProperty('--fregio-cuori', uri(`<svg ${NS} width="52" height="44"><rect width="52" height="44" fill="${C.sangue}"/><g fill="${C.crema}"><rect y="2" width="52" height="2.5"/><rect y="31" width="52" height="2.5"/><path d="M0 44L4.3 36L8.7 44ZM8.7 44L13 36L17.3 44ZM17.3 44L21.7 36L26 44ZM26 44L30.3 36L34.7 44ZM34.7 44L39 36L43.3 44ZM43.3 44L47.7 36L52 44Z"/></g><path d="M26 28C15 22 12 13 18 10C22 8 26 12 26 16C26 12 30 8 34 10C40 13 37 22 26 28Z" fill="${C.oro}"/><path d="M26 23C21 20 19 15 21 13C23 12 26 14 26 17C26 14 29 12 31 13C33 15 31 20 26 23Z" fill="${C.sangue}"/><g fill="none" stroke="${C.crema}" stroke-width="2" stroke-linecap="round"><path d="M14 27C6 27 3 20 7 16C10 13 14 16 12 19"/><path d="M38 27C46 27 49 20 45 16C42 13 38 16 40 19"/></g><circle cx="0" cy="17" r="2.6" fill="${C.lilla}"/><circle cx="52" cy="17" r="2.6" fill="${C.lilla}"/></svg>`));
    // carta da parati a rombi (fondi crema)
    r.setProperty('--carta-rombi', uri(`<svg ${NS} width="56" height="56"><g stroke="${C.sangue}" stroke-opacity=".09" stroke-width="1.4" fill="none"><path d="M0 28L28 0L56 28L28 56Z"/></g><g fill="${C.sangue}" fill-opacity=".11"><path d="M28 20C30 24 31 26 28 30C25 26 26 24 28 20ZM24 30H32V32H24Z"/><circle cx="0" cy="0" r="2.4"/><circle cx="56" cy="0" r="2.4"/><circle cx="0" cy="56" r="2.4"/><circle cx="56" cy="56" r="2.4"/></g></svg>`));
    // stelle sparse (fondi scuri)
    const st = (x, y, n, R, r, b, a, c) => `<path d="${stellaPath(x, y, n, R, r, b)}" fill="${c}" fill-opacity="${a}" fill-rule="evenodd"/>`;
    r.setProperty('--carta-stelle', uri(`<svg ${NS} width="220" height="220">${st(40, 48, 8, 18, 6, 3, .12, C.oro)}${st(160, 150, 12, 14, 7, 3, .1, C.lilla)}${st(150, 40, 4, 7, 2, 0, .2, C.crema)}${st(60, 170, 4, 5, 1.5, 0, .2, C.crema)}${st(110, 100, 5, 9, 3, 0, .1, C.oro)}</svg>`));
    // stelle da usare come maschere
    r.setProperty('--m-stella8', uri(`<svg ${NS} viewBox="0 0 100 100"><path d="${stellaPath(50, 50, 8, 46, 14, 8)}" fill-rule="evenodd" stroke="#000" stroke-width="3" stroke-linejoin="round"/></svg>`));
    r.setProperty('--m-stella5', uri(`<svg ${NS} viewBox="0 0 100 100"><path d="${stellaPath(50, 52, 5, 46, 12, 9, -90, .9)}" fill-rule="evenodd" stroke="#000" stroke-width="3" stroke-linejoin="round"/></svg>`));
    r.setProperty('--m-stella12', uri(`<svg ${NS} viewBox="0 0 100 100"><path d="${stellaPath(50, 50, 12, 46, 20, 9)}" fill-rule="evenodd" stroke="#000" stroke-width="3" stroke-linejoin="round"/></svg>`));
    r.setProperty('--m-giglio', uri(`<svg ${NS} viewBox="0 0 100 100">${MOTIVI.giglio('#000').replace(/<circle[^>]*>|<path d="M\d+ \d+L[^"]*" stroke[^>]*>/g, '')}</svg>`));
  }

  window.Piastrelle = { piastrella, parete, zodiaco, cancello, carte, MOTIVI, tartan, TARTAN };
})();

/* Tiresia — ricami: glifi, motivi a punto croce, fregi e ruota del tema. */
(function () {
  const C = { oro: '#e19d1a', oliva: '#988f46', lilla: '#b28ed8', sangue: '#69130e', terra: '#2a1b09', crema: '#fdf0c0', rosso: '#a3271b' };

  /* Glifi tracciati su una griglia 20×20, a tratto. */
  const GLIFI = {
    ariete: 'M10 18V8M10 8C10 3 4 2 3 6C2 9 5 10 6.5 8.5M10 8C10 3 16 2 17 6C18 9 15 10 13.5 8.5',
    toro: 'M3 3C4 8 16 8 17 3M15 13A5 5 0 1 1 5 13A5 5 0 1 1 15 13',
    gemelli: 'M3.5 3C8 5 12 5 16.5 3M3.5 17C8 15 12 15 16.5 17M7.5 4.4V15.6M12.5 4.4V15.6',
    cancro: 'M17 7.5C14 3 6 3 3.5 7M3 12.5C6 17 14 17 16.5 13M8 7.5A2.3 2.3 0 1 1 3.4 7.5A2.3 2.3 0 1 1 8 7.5M16.6 12.5A2.3 2.3 0 1 1 12 12.5A2.3 2.3 0 1 1 16.6 12.5',
    leone: 'M8.5 14A3 3 0 1 1 2.5 14A3 3 0 1 1 8.5 14M8.5 14C9 9 7.5 7 7.5 5.5C7.5 2 14.5 2 14.5 6C14.5 10 11.5 13 12.5 16C13.3 18.3 16 18.3 17.5 16',
    vergine: 'M2.5 5C3.5 4 5 4.5 5 6V16M5 7C5 4 9 4 9 7V16M9 7C9 4 13 4 13 7V13C13 16.5 15.5 17.5 17 15.5M13 11.5C14 8.5 17.5 8.5 17.5 11.5C17.5 15 15 17 12 18',
    bilancia: 'M3 17H17M3 13.5H7.2C5 11 5.5 6 10 6C14.5 6 15 11 12.8 13.5H17',
    scorpione: 'M2.5 5C3.5 4 5 4.5 5 6V16M5 7C5 4 9 4 9 7V16M9 7C9 4 13 4 13 7V14.5C13 16.5 15 17 17 15M14.5 14.8L17 15L16.6 12.4',
    sagittario: 'M4 16L16 4M9.5 4H16V10.5M5.5 9L11 14.5',
    capricorno: 'M2.5 5C3.5 4 6 4.5 6 7V15M6 8C6 4 11 4 11 8V13.5C11 17 15.5 18 17 15.5C18.3 13 15 11 13 13C11 15 10 17 8 18',
    acquario: 'M2 9L5 6L8 9L11 6L14 9L17 6L18 7M2 15L5 12L8 15L11 12L14 15L17 12L18 13',
    pesci: 'M4.5 3C8.5 7 8.5 13 4.5 17M15.5 3C11.5 7 11.5 13 15.5 17M5.5 10H14.5',
    sole: 'M16.5 10A6.5 6.5 0 1 1 3.5 10A6.5 6.5 0 1 1 16.5 10M11 10A1 1 0 1 1 9 10A1 1 0 1 1 11 10',
    luna: 'M12.5 3.2C7.5 3.6 4.6 7 4.6 10.5C4.6 14 7.5 17 12.5 17C9.6 15.2 8.4 13 8.4 10.1C8.4 7.2 9.6 5 12.5 3.2Z',
    mercurio: 'M13.6 9.6A3.6 3.6 0 1 1 6.4 9.6A3.6 3.6 0 1 1 13.6 9.6M6.4 2.6C7 5.4 13 5.4 13.6 2.6M10 13.2V19M7.4 16.4H12.6',
    venere: 'M14.6 7A4.6 4.6 0 1 1 5.4 7A4.6 4.6 0 1 1 14.6 7M10 11.6V19M6.8 15.6H13.2',
    marte: 'M12.6 12.4A4.6 4.6 0 1 1 3.4 12.4A4.6 4.6 0 1 1 12.6 12.4M11.3 9.1L17 3.4M12.2 3.2H17.2V8.2',
    giove: 'M3.5 6C3.5 2.5 9.5 2 9 6.5C8.6 9.6 5.5 12.6 3.5 14H16.5M13 3V19',
    saturno: 'M6 2.5V15M3.3 5.5H8.7M6 10C7.8 7.2 13 7.2 13 11C13 14 10 14.8 10 17C10 18.7 12 19.2 13.4 18.2',
    urano: 'M5 3V12M15 3V12M5 7.5H15M10 3V13.5M12 16A2 2 0 1 1 8 16A2 2 0 1 1 12 16',
    nettuno: 'M4 4C4 11 16 11 16 4M10 3V19M7 15.5H13M2.8 5.6L4 3.6L5.2 5.6M14.8 5.6L16 3.6L17.2 5.6M8.8 4.6L10 2.6L11.2 4.6',
    plutone: 'M13 6A3 3 0 1 1 7 6A3 3 0 1 1 13 6M4 5.5C4 12.5 16 12.5 16 5.5M10 12V19M7 16H13',
    nodo: 'M6.2 15.5C2.5 12.5 3 4 10 4C17 4 17.5 12.5 13.8 15.5M7.6 16.3A1.7 1.7 0 1 1 4.2 16.3A1.7 1.7 0 1 1 7.6 16.3M15.8 16.3A1.7 1.7 0 1 1 12.4 16.3A1.7 1.7 0 1 1 15.8 16.3',
    fortuna: 'M16.5 10A6.5 6.5 0 1 1 3.5 10A6.5 6.5 0 1 1 16.5 10M5.4 5.4L14.6 14.6M14.6 5.4L5.4 14.6',
    asc: 'M3 16L7.5 4L12 16M4.7 11.5H10.3M18 6.5C17 4.6 13.5 4.2 13.5 10C13.5 15.8 17 15.4 18 13.5',
    mc: 'M1.8 16V4.5L5.6 12L9.4 4.5V16M18 6.5C17 4.6 12.8 4.2 12.8 10C12.8 15.8 17 15.4 18 13.5',
    cong: 'M11 8A3 3 0 1 1 5 8A3 3 0 1 1 11 8M10.2 10.2L16 16',
    sest: 'M10 3V17M3.9 6.5L16.1 13.5M3.9 13.5L16.1 6.5',
    quad: 'M4 4H16V16H4Z',
    trig: 'M10 3.5L17 16H3Z',
    quin: 'M4 4H16M10 4V16M4.5 16C6.5 10 13.5 10 15.5 16',
    opp: 'M8 5.5A2.5 2.5 0 1 1 3 5.5A2.5 2.5 0 1 1 8 5.5M17 14.5A2.5 2.5 0 1 1 12 14.5A2.5 2.5 0 1 1 17 14.5M6.8 7.3L13.2 12.7'
  };
  const PIENI = { luna: true };

  function simboli() {
    return '<svg width="0" height="0" style="position:absolute" aria-hidden="true"><defs>' +
      Object.entries(GLIFI).map(([k, d]) => `<symbol id="g-${k}" viewBox="0 0 20 20"><path d="${d}" fill="${PIENI[k] ? 'currentColor' : 'none'}" stroke="currentColor" stroke-width="1.55" stroke-linecap="round" stroke-linejoin="round"/></symbol>`).join('') +
      '</defs></svg>';
  }
  const glifo = (k, cls = 'gl') => `<svg class="${cls}" viewBox="0 0 20 20" aria-hidden="true"><use href="#g-${k}"/></svg>`;

  /* ---------- punto croce: campiona un disegno su canvas in celle ---------- */
  function cella(forma, i, j) {
    if (forma === 'quadro') return `M${i + .1} ${j + .1}h.8v.8h-.8z`;
    if (forma === 'croce') return `M${i + .18} ${j + .18}l.64 .64M${i + .82} ${j + .18}l-.64 .64`;
    const r = .37; return `M${i + .5 - r} ${j + .5}a${r} ${r} 0 1 0 ${2 * r} 0a${r} ${r} 0 1 0 ${-2 * r} 0`;
  }
  function tracciato(celle, forma, colore, extra = '') {
    if (!celle.length) return '';
    const d = celle.map(([i, j]) => cella(forma, i, j)).join('');
    return forma === 'croce'
      ? `<path d="${d}" fill="none" stroke="${colore}" stroke-width=".26" stroke-linecap="round" ${extra}/>`
      : `<path d="${d}" fill="${colore}" ${extra}/>`;
  }
  function campiona(disegna, cols, rows, soglia = 0.3) {
    const k = 8, cv = document.createElement('canvas');
    cv.width = cols * k; cv.height = rows * k;
    const x = cv.getContext('2d');
    x.lineCap = 'round'; x.lineJoin = 'round'; x.fillStyle = x.strokeStyle = '#000';
    disegna(x, k, cols, rows);
    const d = x.getImageData(0, 0, cv.width, cv.height).data, out = [];
    for (let j = 0; j < rows; j++) for (let i = 0; i < cols; i++) {
      let s = 0;
      for (const a of [.3, .5, .7]) for (const b of [.3, .5, .7]) {
        const px = Math.floor((i + a) * k), py = Math.floor((j + b) * k);
        s += d[(py * cv.width + px) * 4 + 3];
      }
      if (s / 9 / 255 > soglia) out.push([i, j]);
    }
    return out;
  }
  // strati: [{disegna, colore}] — l'ultimo strato vince sulle celle condivise
  function ricama(strati, cols, rows, forma = 'punto', attr = '') {
    const prese = new Set(); const parti = [];
    for (let s = strati.length - 1; s >= 0; s--) {
      const cel = (strati[s].celle || campiona(strati[s].disegna, cols, rows, strati[s].soglia)).filter(([i, j]) => { const key = i + ',' + j; if (prese.has(key)) return false; prese.add(key); return true; });
      parti.unshift(tracciato(cel, strati[s].forma || forma, strati[s].colore, strati[s].extra || ''));
    }
    return `<svg viewBox="0 0 ${cols} ${rows}" ${attr} aria-hidden="true">${parti.join('')}</svg>`;
  }

  /* ---------- motivi ---------- */
  // Finestra gotica con la Luna nella sua fase reale (el = elongazione 0–360)
  function finestraLuna(el, cols = 56, rows = 84) {
    const m = 2.5, R = cols - 2 * m, s = m + 0.866 * R + 1.5;
    const cornice = (x, k) => {
      x.lineWidth = k * 1.05;
      for (const ins of [0, 2.6]) {
        const mm = m + ins, RR = cols - 2 * mm, ss = s;
        x.beginPath();
        x.moveTo(mm * k, (rows - 6) * k); x.lineTo(mm * k, ss * k);
        x.arc((cols - mm) * k, ss * k, RR * k, Math.PI, Math.PI * 4 / 3);
        x.arc(mm * k, ss * k, RR * k, Math.PI * 5 / 3, Math.PI * 2);
        x.lineTo((cols - mm) * k, (rows - 6) * k);
        x.stroke();
      }
      // capitelli e base
      x.fillRect((m - 1.5) * k, (s - 1) * k, 6.5 * k, 2 * k); x.fillRect((cols - m - 5) * k, (s - 1) * k, 6.5 * k, 2 * k);
      x.fillRect((m - 1.5) * k, (rows - 7) * k, (cols - 2 * m + 3) * k, 1.6 * k);
      // pizzo alla base
      for (let i = 0; i < 9; i++) {
        const cx = (m + 3 + i * (cols - 2 * m - 6) / 8) * k;
        x.beginPath(); x.moveTo(cx - 2.6 * k, (rows - 5.4) * k); x.lineTo(cx, (rows - 1.4) * k); x.lineTo(cx + 2.6 * k, (rows - 5.4) * k); x.closePath(); x.fill();
      }
      // rosone in cima
      const ax = cols / 2, ay = s - 0.866 * R + 9.5;
      x.lineWidth = k * 0.95;
      x.beginPath(); x.arc(ax * k, ay * k, 4.6 * k, 0, Math.PI * 2); x.stroke();
      for (let i = 0; i < 4; i++) { const a = i * Math.PI / 2 + Math.PI / 4; x.beginPath(); x.arc((ax + Math.cos(a) * 2.2) * k, (ay + Math.sin(a) * 2.2) * k, 1.6 * k, 0, Math.PI * 2); x.stroke(); }
      // croce sulla cuspide
      x.fillRect((ax - .5) * k, (s - 0.866 * R - 2.2) * k, 1 * k, 3.4 * k);
    };
    const cxL = cols / 2, cyL = s + (rows - 7 - s) * 0.18, rL = Math.min(15, (cols - 2 * m - 8) / 2);
    const lit = [], dark = [];
    const e = el * Math.PI / 180;
    for (let j = 0; j < rows; j++) for (let i = 0; i < cols; i++) {
      const u = (i + .5 - cxL) / rL, v = (j + .5 - cyL) / rL;
      if (u * u + v * v > 1) continue;
      const w = Math.sqrt(1 - v * v);
      const on = el <= 180 ? u > w * Math.cos(e) : u < -w * Math.cos(e);
      (on ? lit : dark).push([i, j]);
    }
    // costellazione di stelline
    const stelle = [];
    const semi = [[9, 30], [cols - 10, 34], [12, 60], [cols - 13, 62], [cols / 2 - 14, 72], [cols / 2 + 13, 73], [8, 46], [cols - 8, 50]];
    for (const [sx, sy] of semi) { const a = Math.round(sx), b = Math.round(sy); stelle.push([a, b], [a - 1, b], [a + 1, b], [a, b - 1], [a, b + 1]); }
    const mari = lit.filter(([i, j]) => ((i * 7 + j * 13) % 17 === 0) || ((i * 3 + j * 5) % 23 === 0));
    const setMari = new Set(mari.map(c => c + ''));
    return ricama([
      { disegna: cornice, colore: C.crema },
      { celle: stelle, colore: C.oro },
      { celle: dark, colore: '#4a3417' },
      { celle: lit.filter(c => !setMari.has(c + '')), colore: C.oro },
      { celle: mari, colore: '#c7860f' }
    ], cols, rows, 'punto', 'class="finestra"');
  }

  // Fiore a stelo lungo, punto quadro
  function fiore(cols = 46, rows = 72, colore = C.rosso) {
    return ricama([{ colore, disegna: (x, k) => {
      const P = (a, b) => [a * k, b * k];
      x.lineWidth = k * 0.9;
      x.beginPath(); x.moveTo(...P(18, 71)); x.bezierCurveTo(...P(14, 58), ...P(26, 46), ...P(27, 32)); x.stroke();
      x.beginPath(); x.moveTo(...P(20, 54)); x.bezierCurveTo(...P(26, 47), ...P(32, 46), ...P(38, 44)); x.stroke();
      x.beginPath(); x.moveTo(...P(22, 49)); x.bezierCurveTo(...P(28, 46), ...P(30, 47), ...P(34, 46)); x.stroke();
      const cx = 27, cy = 24;
      for (let i = 0; i < 15; i++) {
        const a = -Math.PI / 2 + (i - 7) * 0.23 * (1 + (i % 3) * 0.08) + (i % 2 ? 0.05 : -0.05);
        const L = 14 + (i % 4) * 3.2, w = 0.26;
        x.beginPath(); x.moveTo(...P(cx, cy));
        x.quadraticCurveTo(...P(cx + Math.cos(a - w) * L * .7, cy + Math.sin(a - w) * L * .7 - 1), ...P(cx + Math.cos(a) * L, cy + Math.sin(a) * L));
        x.quadraticCurveTo(...P(cx + Math.cos(a + w) * L * .7, cy + Math.sin(a + w) * L * .7 + 1), ...P(cx, cy));
        x.stroke();
      }
      for (let i = 0; i < 6; i++) {
        const a = Math.PI * (0.15 + i * 0.14), L = 9 + (i % 2) * 3;
        x.beginPath(); x.moveTo(...P(cx, cy)); x.quadraticCurveTo(...P(cx + Math.cos(a - .3) * L * .6, cy + Math.sin(a - .3) * L * .6), ...P(cx + Math.cos(a) * L, cy + Math.sin(a) * L)); x.stroke();
      }
      x.beginPath(); x.arc(...P(cx, cy), 3.3 * k, 0, Math.PI * 2); x.fill();
    } }], cols, rows, 'quadro', 'class="fiore"');
  }

  // Damasco simmetrico
  function damasco(cols = 61, rows = 61, colore = C.crema, forma = 'croce') {
    return ricama([{ colore, forma, disegna: (x, k) => {
      const meta = (sx) => {
        x.save(); x.translate(cols / 2 * k, 0); x.scale(sx, 1);
        const P = (a, b) => [a * k, b * k];
        x.lineWidth = k * 1.1;
        // tulipano centrale
        x.beginPath(); x.moveTo(...P(0, 3)); x.bezierCurveTo(...P(3, 6), ...P(4.5, 9), ...P(3, 13)); x.lineTo(...P(0, 15)); x.closePath(); x.fill();
        x.beginPath(); x.moveTo(...P(1, 9)); x.bezierCurveTo(...P(6, 6), ...P(8, 7), ...P(8.5, 4.5)); x.stroke();
        // stelo
        x.fillRect(...P(-.6, 14), 1.2 * k, 38 * k);
        // foglie grandi
        x.beginPath(); x.moveTo(...P(1, 20)); x.bezierCurveTo(...P(8, 14), ...P(15, 15), ...P(17, 12)); x.bezierCurveTo(...P(15, 21), ...P(8, 23), ...P(1, 24)); x.fill();
        x.beginPath(); x.moveTo(...P(1, 34)); x.bezierCurveTo(...P(10, 30), ...P(14, 25), ...P(13, 20)); x.stroke();
        // voluta
        x.beginPath();
        for (let t = 0; t < 4.2 * Math.PI; t += .1) { const r = 8 - t * 0.55; const px = 20 + Math.cos(t + Math.PI) * r, py = 30 + Math.sin(t + Math.PI) * r; t === 0 ? x.moveTo(...P(px, py)) : x.lineTo(...P(px, py)); }
        x.stroke();
        x.beginPath(); x.moveTo(...P(1, 40)); x.bezierCurveTo(...P(8, 42), ...P(12, 38), ...P(12, 31)); x.stroke();
        // cuore inferiore
        x.beginPath(); x.moveTo(...P(0, 42)); x.bezierCurveTo(...P(6, 40), ...P(10, 46), ...P(6, 50)); x.bezierCurveTo(...P(4, 52), ...P(1, 52), ...P(0, 56)); x.fill();
        x.beginPath(); x.moveTo(...P(4, 52)); x.bezierCurveTo(...P(12, 52), ...P(16, 48), ...P(24, 50)); x.stroke();
        x.beginPath(); x.arc(...P(26, 48), 2.2 * k, 0, Math.PI * 2); x.fill();
        x.beginPath(); x.arc(...P(27.5, 20), 1.6 * k, 0, Math.PI * 2); x.fill();
        x.restore();
      };
      meta(1); meta(-1);
    } }], cols, rows, forma, 'class="damasco"');
  }

  // Rosa con foglie
  function rosa(cols = 34, rows = 40, colore = C.crema, foglie = C.oliva) {
    return ricama([
      { colore: foglie, disegna: (x, k) => {
        const P = (a, b) => [a * k, b * k]; x.lineWidth = k;
        x.beginPath(); x.moveTo(...P(17, 22)); x.bezierCurveTo(...P(16, 30), ...P(20, 34), ...P(18, 40)); x.stroke();
        x.beginPath(); x.moveTo(...P(17, 30)); x.bezierCurveTo(...P(10, 27), ...P(5, 30), ...P(3, 34)); x.bezierCurveTo(...P(8, 35), ...P(13, 34), ...P(17, 30)); x.fill();
        x.beginPath(); x.moveTo(...P(18, 33)); x.bezierCurveTo(...P(24, 29), ...P(29, 31), ...P(32, 28)); x.bezierCurveTo(...P(29, 35), ...P(24, 36), ...P(18, 33)); x.fill();
      } },
      { colore, disegna: (x, k) => {
        const P = (a, b) => [a * k, b * k]; x.lineWidth = k * 1.05;
        x.beginPath(); x.arc(...P(17, 13), 10.5 * k, Math.PI * .1, Math.PI * 1.95); x.stroke();
        x.beginPath(); x.arc(...P(17.5, 12.5), 6.8 * k, Math.PI * .9, Math.PI * 2.7); x.stroke();
        x.beginPath(); x.arc(...P(17, 12), 3.4 * k, Math.PI * .2, Math.PI * 1.9); x.stroke();
        x.beginPath(); x.arc(...P(17, 12), 1 * k, 0, Math.PI * 2); x.fill();
        x.beginPath(); x.moveTo(...P(8, 20)); x.bezierCurveTo(...P(11, 25), ...P(23, 25), ...P(26, 20)); x.stroke();
      } }
    ], cols, rows, 'punto', 'class="rosa"');
  }

  // Emblema ricamato di un glifo (segno o pianeta)
  function emblema(k, cols = 26, colore = C.oro, forma = 'punto') {
    const p = new Path2D(GLIFI[k]);
    return ricama([{ colore, forma, soglia: .25, disegna: (x, kk, c) => {
      const s = (c * kk) / 24; x.save(); x.translate(2 * s, 2 * s); x.scale(s, s);
      x.lineWidth = 2.1; if (PIENI[k]) x.fill(p); x.stroke(p); x.restore();
    } }], cols, cols, forma, 'class="emblema"');
  }

  /* ---------- fregi come sfondi CSS ---------- */
  const uri = s => `url("data:image/svg+xml,${encodeURIComponent(s)}")`;
  function fregi() {
    const r = document.documentElement.style;
    // catena bizantina di cerchi con quadrifoglio
    r.setProperty('--fregio-cerchi', uri(`<svg xmlns="http://www.w3.org/2000/svg" width="40" height="40"><g fill="none" stroke="${C.oro}" stroke-width="2"><path d="M0 2H40M0 38H40"/><circle cx="20" cy="20" r="13"/><circle cx="20" cy="15.5" r="4"/><circle cx="20" cy="24.5" r="4"/><circle cx="15.5" cy="20" r="4"/><circle cx="24.5" cy="20" r="4"/></g><path d="M0 14L4 20L0 26M40 14L36 20L40 26" fill="${C.lilla}"/><circle cx="20" cy="20" r="1.6" fill="${C.lilla}"/></svg>`));
    // ferro battuto: volute a spirale, collari e punte
    const spir = (cx, cy, rot) => { let d = ''; for (let t = 0; t <= 4.6 * Math.PI; t += .12) { const rr = 27 - t * 1.62; const a = t + rot; d += (t ? 'L' : 'M') + (cx + Math.cos(a) * rr).toFixed(1) + ' ' + (cy + Math.sin(a) * rr).toFixed(1); } return d; };
    const ferro = `<svg xmlns="http://www.w3.org/2000/svg" width="120" height="120"><g fill="none" stroke="${C.crema}" stroke-width="3.4" stroke-linecap="round" opacity=".9"><path d="${spir(30, 30, 0)}"/><path d="${spir(90, 30, Math.PI / 2)}"/><path d="${spir(90, 90, Math.PI)}"/><path d="${spir(30, 90, -Math.PI / 2)}"/></g><g fill="${C.crema}" opacity=".9"><rect x="55" y="23" width="10" height="14" rx="2"/><rect x="23" y="55" width="14" height="10" rx="2"/><rect x="83" y="55" width="14" height="10" rx="2"/><rect x="55" y="83" width="10" height="14" rx="2"/><path d="M60 46L64 60L60 74L56 60Z"/><path d="M0 56L6 60L0 64ZM120 56L114 60L120 64ZM56 0L60 6L64 0ZM56 120L60 114L64 120Z"/></g></svg>`;
    r.setProperty('--fregio-ferro', uri(ferro));
    // triangoli alterni
    r.setProperty('--fregio-denti', uri(`<svg xmlns="http://www.w3.org/2000/svg" width="28" height="16"><path d="M0 16L7 2L14 16Z" fill="${C.oro}"/><path d="M14 0L21 14L28 0Z" fill="${C.lilla}"/><circle cx="7" cy="12" r="1.5" fill="${C.sangue}"/></svg>`));
    // nastro a punto croce
    r.setProperty('--fregio-croce', uri(`<svg xmlns="http://www.w3.org/2000/svg" width="24" height="12"><g stroke="${C.sangue}" stroke-width="1.6" stroke-linecap="round"><path d="M2 2L10 10M10 2L2 10"/></g><g stroke="${C.oliva}" stroke-width="1.6" stroke-linecap="round"><path d="M14 2L22 10M22 2L14 10"/></g></svg>`));
    // griglia di punti per gli sfondi scuri
    r.setProperty('--trama-punti', uri(`<svg xmlns="http://www.w3.org/2000/svg" width="14" height="14"><circle cx="7" cy="7" r="1.1" fill="${C.crema}" opacity=".09"/></svg>`));
    r.setProperty('--trama-punti-scuri', uri(`<svg xmlns="http://www.w3.org/2000/svg" width="14" height="14"><circle cx="7" cy="7" r="1.1" fill="${C.terra}" opacity=".09"/></svg>`));
  }

  /* ---------- ruota del tema natale ---------- */
  const COL_EL = { fuoco: C.oro, terra: C.oliva, aria: C.lilla, acqua: C.sangue };
  const COL_ASP = { cong: C.oro, sest: '#6f78c9', trig: '#7a5bb0', quad: C.sangue, opp: '#b5261b', quin: C.oliva };
  function ruota(t, T) {
    const cx = 500, cy = 500;
    const asc = t.case ? t.case.asc : 0;
    const ang = lon => (180 + lon - asc) * Math.PI / 180;
    const pt = (lon, r) => [cx + r * Math.cos(ang(lon)), cy - r * Math.sin(ang(lon))];
    const f = n => n.toFixed(1);
    let s = '';
    // gala ondulata, come un mantello marino
    let d = '';
    for (let i = 0; i <= 720; i++) { const a = i / 720 * Math.PI * 2; const r = 474 + 13 * Math.sin(a * 40) + 5 * Math.sin(a * 9 + 1); d += (i ? 'L' : 'M') + f(cx + r * Math.cos(a)) + ' ' + f(cy + r * Math.sin(a)); }
    s += `<path d="${d}Z" fill="${C.sangue}" stroke="${C.oro}" stroke-width="9" stroke-linejoin="round"/>`;
    s += `<circle cx="${cx}" cy="${cy}" r="452" fill="none" stroke="${C.oro}" stroke-width="2" stroke-dasharray="2 7" stroke-linecap="round"/>`;
    // fascia zodiacale
    for (let i = 0; i < 12; i++) {
      const a0 = i * 30, a1 = a0 + 30, R1 = 440, R2 = 386;
      const [x1, y1] = pt(a0, R1), [x2, y2] = pt(a1, R1), [x3, y3] = pt(a1, R2), [x4, y4] = pt(a0, R2);
      const sg = T.SEGNI[i];
      s += `<path d="M${f(x1)} ${f(y1)}A${R1} ${R1} 0 0 0 ${f(x2)} ${f(y2)}L${f(x3)} ${f(y3)}A${R2} ${R2} 0 0 1 ${f(x4)} ${f(y4)}Z" fill="${COL_EL[sg.el]}" stroke="${C.terra}" stroke-width="2.5"/>`;
      const [gx, gy] = pt(a0 + 15, 413);
      s += `<use href="#g-${sg.k}" x="${f(gx - 17)}" y="${f(gy - 17)}" width="34" height="34" style="color:${sg.el === 'acqua' ? C.crema : C.terra}"/>`;
    }
    // anello dei gradi
    s += `<circle cx="${cx}" cy="${cy}" r="386" fill="${C.terra}"/>`;
    for (let g = 0; g < 360; g++) {
      const L = g % 10 === 0 ? 16 : g % 5 === 0 ? 10 : 5;
      const [a, b] = pt(g, 386), [c, e] = pt(g, 386 - L);
      s += `<line x1="${f(a)}" y1="${f(b)}" x2="${f(c)}" y2="${f(e)}" stroke="${C.crema}" stroke-width="${g % 10 ? 1 : 1.8}" opacity="${g % 5 ? .55 : .9}"/>`;
    }
    // campo interno color crema, trama a punti
    s += `<circle cx="${cx}" cy="${cy}" r="362" fill="#f6e3a8"/><circle cx="${cx}" cy="${cy}" r="362" fill="url(#trama)"/>`;
    s += `<circle cx="${cx}" cy="${cy}" r="205" fill="${C.crema}" stroke="${C.terra}" stroke-width="2"/>`;
    s += `<circle cx="${cx}" cy="${cy}" r="196" fill="none" stroke="${C.oro}" stroke-width="1.5" stroke-dasharray="1 5" stroke-linecap="round"/>`;
    // case
    if (t.case) {
      const cu = t.case.cusp;
      for (let i = 0; i < 12; i++) {
        const asse = i % 3 === 0;
        const [a, b] = pt(cu[i], asse ? 470 : 362), [c, e] = pt(cu[i], 205);
        s += `<line x1="${f(a)}" y1="${f(b)}" x2="${f(c)}" y2="${f(e)}" stroke="${asse ? C.terra : C.sangue}" stroke-width="${asse ? 4 : 1.6}" ${asse ? '' : 'stroke-dasharray="6 5"'}/>`;
        const mid = cu[i] + Motore.norm(cu[(i + 1) % 12] - cu[i]) / 2;
        const [nx, ny] = pt(mid, 222);
        s += `<text x="${f(nx)}" y="${f(ny)}" class="rn">${['I', 'II', 'III', 'IV', 'V', 'VI', 'VII', 'VIII', 'IX', 'X', 'XI', 'XII'][i]}</text>`;
      }
      for (const [lon, lab] of [[t.case.asc, 'Asc'], [t.case.mc, 'Mc'], [t.case.asc + 180, 'Dc'], [t.case.mc + 180, 'Fc']]) {
        const [x, y] = pt(lon, 466);
        s += `<circle cx="${f(x)}" cy="${f(y)}" r="27" fill="${C.terra}" stroke="${C.oro}" stroke-width="3"/><text x="${f(x)}" y="${f(y)}" class="ax">${lab}</text>`;
      }
    }
    // aspetti
    const pos = {}; for (const p of t.pianeti) pos[p.k] = p.lon;
    for (const a of t.aspetti) {
      if (a.asp === 'cong' || a.a === 'fortuna' || a.b === 'fortuna') continue;
      const [x1, y1] = pt(pos[a.a], 196), [x2, y2] = pt(pos[a.b], 196);
      const dash = a.asp === 'quin' || a.asp === 'sest' ? 'stroke-dasharray="7 6"' : '';
      s += `<line x1="${f(x1)}" y1="${f(y1)}" x2="${f(x2)}" y2="${f(y2)}" stroke="${COL_ASP[a.asp]}" stroke-width="${(1 + a.forza * 2.6).toFixed(2)}" opacity="${(.45 + a.forza * .5).toFixed(2)}" ${dash} stroke-linecap="round"/>`;
    }
    // pianeti con anti-collisione
    const lista = t.pianeti.filter(p => !['asc', 'mc'].includes(p.k)).map(p => ({ ...p, vis: p.lon }));
    lista.sort((a, b) => a.lon - b.lon);
    for (let it = 0; it < 60; it++) {
      let mosso = false;
      for (let i = 0; i < lista.length; i++) {
        const a = lista[i], b = lista[(i + 1) % lista.length];
        const dd = Motore.norm(b.vis - a.vis);
        if (dd < 8.5) { a.vis -= (8.5 - dd) / 2; b.vis += (8.5 - dd) / 2; mosso = true; }
      }
      if (!mosso) break;
    }
    for (const p of lista) {
      const [a, b] = pt(p.lon, 362), [c, e] = pt(p.lon, 348), [gx, gy] = pt(p.vis, 318), [tx, ty] = pt(p.vis, 276), [dx, dy] = pt(p.lon, 205), [ex, ey] = pt(p.lon, 213);
      s += `<line x1="${f(a)}" y1="${f(b)}" x2="${f(c)}" y2="${f(e)}" stroke="${C.sangue}" stroke-width="3"/>`;
      s += `<line x1="${f(dx)}" y1="${f(dy)}" x2="${f(ex)}" y2="${f(ey)}" stroke="${C.sangue}" stroke-width="3"/>`;
      s += `<circle cx="${f(gx)}" cy="${f(gy)}" r="25" fill="${p.k === 'sole' || p.k === 'luna' ? C.oro : C.crema}" stroke="${C.terra}" stroke-width="2"/>`;
      s += `<use href="#g-${p.k}" x="${f(gx - 17)}" y="${f(gy - 17)}" width="34" height="34" style="color:${C.terra}"/>`;
      s += `<text x="${f(tx)}" y="${f(ty)}" class="gd">${Math.floor(p.grado)}°${p.retro ? 'ʀ' : ''}</text>`;
    }
    return `<svg class="ruota" viewBox="0 0 1000 1000" role="img" aria-label="Ruota del tema natale"><defs><pattern id="trama" width="14" height="14" patternUnits="userSpaceOnUse"><circle cx="7" cy="7" r="1.4" fill="${C.sangue}" opacity=".16"/></pattern></defs>${s}</svg>`;
  }

  window.Ricamo = { C, GLIFI, simboli, glifo, ricama, campiona, finestraLuna, fiore, damasco, rosa, emblema, fregi, ruota, COL_EL };
})();

/* Tiresia — motore astronomico.
   Posizioni reali calcolate in locale con Astronomy Engine (tropicale, eclittica vera della data),
   case Placidus (Porfirio oltre i circoli polari), nodo medio, aspetti, transiti, sinastria, calendario. */
(function () {
  const A = window.Astronomy;
  const D2R = Math.PI / 180, R2D = 180 / Math.PI;
  const norm = x => ((x % 360) + 360) % 360;
  const diff = (a, b) => { let d = norm(a - b); return d > 180 ? d - 360 : d; }; // a - b in (-180,180]

  const CORPI = [
    ['sole', 'Sun'], ['luna', 'Moon'], ['mercurio', 'Mercury'], ['venere', 'Venus'], ['marte', 'Mars'],
    ['giove', 'Jupiter'], ['saturno', 'Saturn'], ['urano', 'Uranus'], ['nettuno', 'Neptune'], ['plutone', 'Pluto']
  ];

  function jc(date) { return A.MakeTime(date).tt / 36525; }

  function lonCorpo(k, date) {
    if (k === 'sole') return A.SunPosition(date).elon;
    if (k === 'luna') return A.EclipticGeoMoon(date).lon;
    if (k === 'nodo') {
      const T = jc(date);
      return norm(125.0445479 - 1934.1362891 * T + 0.0020754 * T * T + T ** 3 / 467441);
    }
    const body = CORPI.find(c => c[0] === k)[1];
    return A.Ecliptic(A.GeoVector(A.Body[body], date, true)).elon;
  }

  function posizione(k, date) {
    const lon = lonCorpo(k, date);
    const h = k === 'luna' ? 1 / 24 : 0.5;
    const a = lonCorpo(k, new Date(date.getTime() - h * 864e5));
    const b = lonCorpo(k, new Date(date.getTime() + h * 864e5));
    const vel = diff(b, a) / (2 * h); // gradi al giorno
    return { k, lon: norm(lon), vel, retro: k !== 'nodo' && vel < 0, segno: Math.floor(norm(lon) / 30), grado: norm(lon) % 30 };
  }

  function obliquita(date) {
    const T = jc(date);
    return 23.4392911 - 0.0130042 * T - 1.64e-7 * T * T + 5.04e-7 * T ** 3;
  }

  function raToLon(ra, eps) { return norm(Math.atan2(Math.sin(ra * D2R), Math.cos(ra * D2R) * Math.cos(eps * D2R)) * R2D); }

  function case_(date, lat, lon) {
    const eps = obliquita(date);
    const ramc = norm(A.SiderealTime(date) * 15 + lon);
    const e = eps * D2R, f = lat * D2R, r = ramc * D2R;
    const mc = raToLon(ramc, eps);
    let asc = norm(Math.atan2(Math.cos(r), -(Math.sin(r) * Math.cos(e) + Math.tan(f) * Math.sin(e))) * R2D);
    // l'Ascendente deve stare nella metà orientale rispetto al MC
    if (diff(asc, mc) < 0) asc = norm(asc + 180);
    let cusp = new Array(12), sistema = 'Placidus';
    const placido = (fr, sopra) => {
      let ra = norm(ramc + (sopra ? fr * 90 : 180 - fr * 90)), l = raToLon(ra, eps);
      for (let i = 0; i < 40; i++) {
        const dec = Math.asin(Math.sin(e) * Math.sin(l * D2R));
        const x = Math.tan(f) * Math.tan(dec);
        if (Math.abs(x) >= 1) return null;
        const ad = Math.asin(x) * R2D;
        ra = sopra ? norm(ramc + fr * (90 + ad)) : norm(ramc + 180 - fr * (90 - ad));
        const nl = raToLon(ra, eps);
        if (Math.abs(diff(nl, l)) < 1e-7) { l = nl; break; }
        l = nl;
      }
      return l;
    };
    const c11 = placido(1 / 3, true), c12 = placido(2 / 3, true), c2 = placido(2 / 3, false), c3 = placido(1 / 3, false);
    if ([c11, c12, c2, c3].some(v => v === null) || Math.abs(lat) > 66) {
      sistema = 'Porfirio';
      const q1 = norm(asc - mc), q2 = norm(norm(mc + 180) - asc);
      cusp[9] = mc; cusp[10] = norm(mc + q1 / 3); cusp[11] = norm(mc + 2 * q1 / 3);
      cusp[0] = asc; cusp[1] = norm(asc + q2 / 3); cusp[2] = norm(asc + 2 * q2 / 3);
    } else {
      cusp[9] = mc; cusp[10] = c11; cusp[11] = c12; cusp[0] = asc; cusp[1] = c2; cusp[2] = c3;
    }
    cusp[3] = norm(mc + 180); cusp[4] = norm(cusp[10] + 180); cusp[5] = norm(cusp[11] + 180);
    cusp[6] = norm(asc + 180); cusp[7] = norm(cusp[1] + 180); cusp[8] = norm(cusp[2] + 180);
    return { asc, mc, cusp, sistema, ramc, eps };
  }

  function casaDi(lon, cusp) {
    for (let i = 0; i < 12; i++) {
      const a = cusp[i], b = cusp[(i + 1) % 12];
      const w = norm(b - a), d = norm(lon - a);
      if (d < w) return i + 1;
    }
    return 1;
  }

  /* --- fuso orario: ora locale (IANA) → UTC, con le regole storiche del browser --- */
  function offsetMin(tz, ms) {
    const f = new Intl.DateTimeFormat('en-US', { timeZone: tz, hourCycle: 'h23', year: 'numeric', month: '2-digit', day: '2-digit', hour: '2-digit', minute: '2-digit', second: '2-digit' });
    const p = {}; for (const x of f.formatToParts(new Date(ms))) p[x.type] = x.value;
    const asUTC = Date.UTC(+p.year, +p.month - 1, +p.day, +p.hour % 24, +p.minute, +p.second);
    return Math.round((asUTC - ms) / 60000);
  }
  function localeUTC(y, m, d, h, mi, tz) {
    const g = Date.UTC(y, m - 1, d, h, mi);
    let off = offsetMin(tz, g), utc = g - off * 60000;
    const off2 = offsetMin(tz, utc);
    if (off2 !== off) utc = g - off2 * 60000;
    return { utc: new Date(utc), offset: offsetMin(tz, utc) };
  }

  /* --- tema natale --- */
  function tema(p) {
    // p: {data:'YYYY-MM-DD', ora:'HH:MM'|'' , lat, lon, tz}
    const [y, m, d] = p.data.split('-').map(Number);
    const oraNota = !!p.ora;
    const [h, mi] = oraNota ? p.ora.split(':').map(Number) : [12, 0];
    const { utc, offset } = localeUTC(y, m, d, h, mi, p.tz);
    const pianeti = [...CORPI.map(c => posizione(c[0], utc)), posizione('nodo', utc)];
    let ca = null;
    if (oraNota) {
      ca = case_(utc, p.lat, p.lon);
      for (const x of pianeti) x.casa = casaDi(x.lon, ca.cusp);
      pianeti.push({ k: 'asc', lon: ca.asc, segno: Math.floor(ca.asc / 30), grado: ca.asc % 30, casa: 1, vel: 0 });
      pianeti.push({ k: 'mc', lon: ca.mc, segno: Math.floor(ca.mc / 30), grado: ca.mc % 30, casa: 10, vel: 0 });
      const sole = pianeti[0], luna = pianeti[1];
      const diurno = norm(sole.lon - ca.asc) > 180; // Sole sopra l'orizzonte
      const pf = norm(diurno ? ca.asc + luna.lon - sole.lon : ca.asc + sole.lon - luna.lon);
      pianeti.push({ k: 'fortuna', lon: pf, segno: Math.floor(pf / 30), grado: pf % 30, casa: casaDi(pf, ca.cusp), vel: 0 });
      ca.diurno = diurno;
    }
    const sole = pianeti[0], luna = pianeti[1];
    const el = norm(luna.lon - sole.lon);
    return { utc, offset, oraNota, pianeti, case: ca, faseNatale: el, aspetti: aspetti(pianeti, pianeti, true) };
  }

  /* --- aspetti --- */
  const ASP = [
    { k: 'cong', ang: 0, orb: 8 }, { k: 'sest', ang: 60, orb: 4.5 }, { k: 'quad', ang: 90, orb: 7 },
    { k: 'trig', ang: 120, orb: 7 }, { k: 'quin', ang: 150, orb: 2.5 }, { k: 'opp', ang: 180, orb: 8 }
  ];
  const LUMI = new Set(['sole', 'luna']);
  const ESCLUSI = new Set(['fortuna']);

  function aspetti(A1, A2, stesso, fattore = 1) {
    const out = [];
    for (let i = 0; i < A1.length; i++) {
      for (let j = stesso ? i + 1 : 0; j < A2.length; j++) {
        const a = A1[i], b = A2[j];
        if (ESCLUSI.has(a.k) || ESCLUSI.has(b.k)) continue;
        if (stesso && ((a.k === 'asc' && b.k === 'mc') || (a.k === 'mc' && b.k === 'asc'))) continue;
        if (stesso && a.k === 'nodo' && b.k === 'nodo') continue;
        const sep = Math.abs(diff(a.lon, b.lon));
        for (const s of ASP) {
          let orb = s.orb + (LUMI.has(a.k) || LUMI.has(b.k) ? 2 : 0);
          if (['nodo', 'asc', 'mc'].includes(a.k) || ['nodo', 'asc', 'mc'].includes(b.k)) orb = Math.min(orb, s.ang % 90 === 0 ? 5 : 3);
          orb *= fattore;
          const o = Math.abs(sep - s.ang);
          if (o <= orb) {
            // applicativo se la distanza dall'esatto sta diminuendo (solo con velocità note)
            const va = a.vel || 0, vb = b.vel || 0;
            const fut = Math.abs(Math.abs(diff(a.lon + va * 0.1, b.lon + vb * 0.1)) - s.ang);
            out.push({ a: a.k, b: b.k, asp: s.k, orb: o, forza: 1 - o / orb, applicativo: fut < o });
            break;
          }
        }
      }
    }
    return out.sort((x, y) => x.orb - y.orb);
  }

  /* --- transiti del giorno sul tema natale --- */
  const ORB_TR = { luna: 5, sole: 2.5, mercurio: 2, venere: 2, marte: 2.2, giove: 1.8, saturno: 1.6, urano: 1.4, nettuno: 1.3, plutone: 1.3 };
  function cielo(date) { return CORPI.map(c => posizione(c[0], date)); }

  function transiti(natale, date) {
    const ora = cielo(date);
    const bersagli = natale.pianeti.filter(p => !['fortuna'].includes(p.k));
    const out = [];
    for (const t of ora) {
      for (const n of bersagli) {
        const sep = Math.abs(diff(t.lon, n.lon));
        for (const s of ASP) {
          if (s.k === 'quin') continue;
          const orb = ORB_TR[t.k];
          const o = Math.abs(sep - s.ang);
          if (o <= orb) {
            const fut = Math.abs(Math.abs(diff(t.lon + t.vel * 0.1, n.lon)) - s.ang);
            out.push({ t: t.k, n: n.k, asp: s.k, orb: o, forza: 1 - o / orb, applicativo: fut < o, retro: t.retro });
            break;
          }
        }
      }
    }
    const peso = { luna: 1, sole: 1.6, mercurio: 1.4, venere: 1.5, marte: 1.8, giove: 2.2, saturno: 2.6, urano: 2.6, nettuno: 2.4, plutone: 2.8 };
    const pesoN = { sole: 1.6, luna: 1.6, asc: 1.4, mc: 1.3, venere: 1.3, marte: 1.3, mercurio: 1.2 };
    out.forEach(x => x.peso = (peso[x.t] || 1) * (pesoN[x.n] || 1) * (0.45 + x.forza));
    const caseOggi = natale.case ? ora.map(t => ({ k: t.k, casa: casaDi(t.lon, natale.case.cusp) })) : [];
    return { cielo: ora, lista: out.sort((a, b) => b.peso - a.peso), caseOggi };
  }

  /* --- fase lunare --- */
  function fase(date) {
    const el = A.MoonPhase(date); // 0 nuova, 90 primo quarto, 180 piena
    const frazione = (1 - Math.cos(el * D2R)) / 2;
    const i = Math.floor(norm(el + 22.5) / 45) % 8;
    return { el, frazione, indice: i };
  }

  /* --- calendario del cielo: lunazioni, ingressi, stazioni, eclissi --- */
  function calendario(da, giorni) {
    const ev = [];
    const fine = new Date(da.getTime() + giorni * 864e5);
    // lunazioni
    let mq = A.SearchMoonQuarter(da);
    while (mq.time.date < fine) {
      const d = mq.time.date;
      ev.push({ tipo: 'fase', q: mq.quarter, data: d, lon: lonCorpo('luna', d) });
      mq = A.NextMoonQuarter(mq);
    }
    // eclissi
    try {
      const le = A.SearchLunarEclipse(da);
      if (le.peak.date < fine) ev.push({ tipo: 'eclissi', corpo: 'luna', kind: le.kind, data: le.peak.date, lon: lonCorpo('luna', le.peak.date) });
      const se = A.SearchGlobalSolarEclipse(da);
      if (se.peak.date < fine) ev.push({ tipo: 'eclissi', corpo: 'sole', kind: se.kind, data: se.peak.date, lon: lonCorpo('sole', se.peak.date) });
    } catch (e) { }
    // ingressi e stazioni (passo di 6 ore, poi bisezione)
    for (const [k] of CORPI) {
      if (k === 'luna') continue;
      const passo = 0.25 * 864e5;
      let t0 = da.getTime(), p0 = posizione(k, new Date(t0));
      for (let t = t0 + passo; t <= fine.getTime(); t += passo) {
        const p1 = posizione(k, new Date(t));
        if (p1.segno !== p0.segno) {
          let lo = t - passo, hi = t;
          for (let i = 0; i < 30; i++) { const mid = (lo + hi) / 2; if (Math.floor(lonCorpo(k, new Date(mid)) / 30) === p0.segno) lo = mid; else hi = mid; }
          ev.push({ tipo: 'ingresso', k, data: new Date(hi), segno: p1.segno, retro: p1.retro });
        }
        if (k !== 'sole' && Math.sign(p1.vel) !== Math.sign(p0.vel) && p0.vel !== 0) {
          let lo = t - passo, hi = t;
          for (let i = 0; i < 30; i++) { const mid = (lo + hi) / 2; if (Math.sign(posizione(k, new Date(mid)).vel) === Math.sign(p0.vel)) lo = mid; else hi = mid; }
          const dd = new Date(hi);
          ev.push({ tipo: 'stazione', k, data: dd, retro: p1.vel < 0, lon: lonCorpo(k, dd) });
        }
        p0 = p1;
      }
    }
    return ev.filter(e => e.data >= da && e.data < fine).sort((a, b) => a.data - b.data);
  }

  /* --- ingressi della Luna nei prossimi giorni --- */
  function ingressiLuna(da, giorni) {
    const out = []; const passo = 2 * 3600e3;
    let t = da.getTime(), s0 = Math.floor(lonCorpo('luna', da) / 30);
    const fine = t + giorni * 864e5;
    for (t += passo; t <= fine; t += passo) {
      const s1 = Math.floor(lonCorpo('luna', new Date(t)) / 30);
      if (s1 !== s0) {
        let lo = t - passo, hi = t;
        for (let i = 0; i < 24; i++) { const mid = (lo + hi) / 2; if (Math.floor(lonCorpo('luna', new Date(mid)) / 30) === s0) lo = mid; else hi = mid; }
        out.push({ data: new Date(hi), segno: s1 }); s0 = s1;
      }
    }
    return out;
  }

  window.Motore = { tema, transiti, cielo, fase, calendario, ingressiLuna, aspetti, posizione, casaDi, localeUTC, offsetMin, norm, diff };
})();

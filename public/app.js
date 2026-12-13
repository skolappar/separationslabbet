/* app.js – Separationslabbet. Filtrering, destillation, indunstning och analys,
   kemi åk 7–9 (Lgr22 KE.7-9.1.2). Allt ritas i kod, ingen bildfil och ingen
   talsyntes – bara förinspelade mp3-filer via window.__rost. */
(function () {
'use strict';
const D = window.LF;
const $ = (s) => document.querySelector(s);

const S = { niva: 0, i: 0, stjarnor: [0, 0, 0], fel: 0, klar: false, ljud: true, ratt: false };

function tala(text) {
  if (!S.ljud || !text) return;
  if (window.__rost && window.__rost(text)) return;
  console.warn('saknar mp3:', text);
}
function skicka(ev, extra) {
  if (window.skolappar && window.skolappar.event) window.skolappar.event(ev, extra);
}

/* ---------- Kotten (samma figur som i hela familjen) ---------- */
function kotten(uttryck) {
  /* Åk 7–9: no Kotten figure (skolappar's guide); only the site's home button in the corner. */
  return '';
}

/* ---------- canvas ---------- */
let duk, ctx, scen;
function layout() {
  if (!scen) return;
  const r = scen.getBoundingClientRect();
  if (!r.width || !r.height) return;
  const dpr = Math.min(window.devicePixelRatio || 1, 2);
  duk.width = Math.round(r.width * dpr);
  duk.height = Math.round(r.height * dpr);
  duk.style.width = r.width + 'px';
  duk.style.height = r.height + 'px';
  ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
  rita(r.width, r.height);
}

function rita(w, h) {
  ctx.clearRect(0, 0, w, h);
  const typ = D.nivaer[S.niva].scen;
  if (typ === 'blandning') ritaBlandning(w, h);
  else if (typ === 'verktyg') ritaVerktyg(w, h);
  else ritaAnalys(w, h);
}

function text(t, x, y, storlek, farg, justering) {
  ctx.fillStyle = farg || '#2C2A26';
  /* never smaller than 12 px, so the labels can be read on a phone too */
  ctx.font = '700 ' + Math.round(Math.max(12, storlek)) + 'px system-ui, sans-serif';
  ctx.textAlign = justering || 'center';
  ctx.textBaseline = 'middle';
  ctx.fillText(t, x, y);
}

/* Nivå 1: en bägare med sand i vatten – blandningen barnet ska dela på. */
function ritaBlandning(w, h) {
  const bw = Math.min(w * 0.26, 210), bh = Math.min(h * 0.52, 240);
  const cx = w * 0.36, bas = h * 0.84, y = bas - bh;
  ctx.fillStyle = 'rgba(255,255,255,.55)';
  ctx.beginPath();
  ctx.moveTo(cx - bw / 2, y); ctx.lineTo(cx + bw / 2, y);
  ctx.lineTo(cx + bw * 0.42, bas); ctx.lineTo(cx - bw * 0.42, bas);
  ctx.closePath(); ctx.fill();
  /* bägarens innehåll följer frågan: sand i vatten, järn och sand, grus och sand, saltvatten, olja och vatten */
  const i = S.i;
  const lager = function (top, bottom, farg) {
    const k = function (yy) { return bw * (0.5 - 0.08 * (yy - y) / bh); };
    ctx.fillStyle = farg;
    ctx.beginPath();
    ctx.moveTo(cx - k(top), top); ctx.lineTo(cx + k(top), top);
    ctx.lineTo(cx + k(bottom), bottom); ctx.lineTo(cx - k(bottom), bottom);
    ctx.closePath(); ctx.fill();
  };
  const korn = function (lista, r, farg) {
    ctx.fillStyle = farg;
    lista.forEach(function (p) {
      ctx.beginPath(); ctx.arc(cx + p[0] * bw, y + p[1] * bh, r, 0, Math.PI * 2); ctx.fill();
    });
  };
  const hog = function (farg, hojd) {
    ctx.fillStyle = farg;
    ctx.beginPath();
    ctx.moveTo(cx - bw * 0.42, bas - 4);
    ctx.quadraticCurveTo(cx, bas - bh * hojd, cx + bw * 0.42, bas - 4);
    ctx.closePath(); ctx.fill();
  };
  if (i === 1 || i === 2) {
    /* torr blandning i en hög */
    hog('#D8C08E', 0.9);
    if (i === 1) korn([[-0.18, 0.80], [0.05, 0.70], [0.20, 0.86], [-0.06, 0.88], [0.12, 0.62], [-0.25, 0.92], [0.28, 0.93], [0.0, 0.79]], Math.max(2, bw * 0.016), '#4A4F55');
    else korn([[-0.16, 0.82], [0.12, 0.74], [0.22, 0.90], [-0.02, 0.66], [-0.28, 0.93]], Math.max(5, bw * 0.045), '#8E8A82');
  } else if (i === 3) {
    lager(y + bh * 0.22, bas - 4, '#BFDDEA');
  } else if (i === 4) {
    lager(y + bh * 0.22, y + bh * 0.42, '#F1D27A');
    lager(y + bh * 0.42, bas - 4, '#BFDDEA');
  } else {
    lager(y + bh * 0.22, bas - 4, '#C9B48A');
    hog('#A98B55', 0.34);
    korn([[-0.20, 0.38], [0.10, 0.30], [0.24, 0.46], [-0.05, 0.52], [0.16, 0.60]], Math.max(2, bw * 0.014), '#8C6E3E');
  }
  ctx.strokeStyle = '#2C2A26'; ctx.lineWidth = 2.5;
  ctx.beginPath();
  ctx.moveTo(cx - bw / 2, y); ctx.lineTo(cx - bw * 0.42, bas);
  ctx.lineTo(cx + bw * 0.42, bas); ctx.lineTo(cx + bw / 2, y);
  ctx.stroke();
  text(['sand + vatten', 'järnfilspån + sand', 'grus + sand', 'saltvatten', 'olja + vatten'][i] || 'en blandning', cx, bas + 30, Math.min(w * 0.026, 21), '#2C2A26');

  /* höger sida: de tre vägarna, som ikoner utan text */
  const ix = w * 0.70, iy = h * 0.34;
  /* tratt */
  ctx.fillStyle = '#F4EBD8';
  ctx.beginPath();
  ctx.moveTo(ix - 34, iy - 40); ctx.lineTo(ix + 34, iy - 40);
  ctx.lineTo(ix + 8, iy + 6); ctx.lineTo(ix - 8, iy + 6);
  ctx.closePath(); ctx.fill();
  ctx.strokeStyle = '#2C2A26'; ctx.lineWidth = 2; ctx.stroke();
  ctx.fillRect(ix - 8, iy + 6, 16, 26);
  ctx.strokeRect(ix - 8, iy + 6, 16, 26);
  /* droppe under tratten */
  ctx.fillStyle = '#7FB6CF';
  ctx.beginPath();
  ctx.moveTo(ix, iy + 44);
  ctx.quadraticCurveTo(ix + 9, iy + 56, ix, iy + 62);
  ctx.quadraticCurveTo(ix - 9, iy + 56, ix, iy + 44);
  ctx.fill();
  /* magnet till höger */
  ctx.fillStyle = '#C0392B';
  ctx.beginPath();
  ctx.arc(ix + 54, iy + 10, 20, Math.PI, 0);
  ctx.lineWidth = 13; ctx.strokeStyle = '#C0392B'; ctx.stroke();
  ctx.fillStyle = '#2C2A26';
  ctx.fillRect(ix + 34, iy + 10, 13, 18);
  ctx.fillRect(ix + 61, iy + 10, 13, 18);
  /* kokkärl under */
  ctx.strokeStyle = '#2C2A26'; ctx.lineWidth = 2.5;
  ctx.beginPath();
  ctx.moveTo(ix - 30, iy + 86); ctx.lineTo(ix - 24, iy + 126);
  ctx.lineTo(ix + 24, iy + 126); ctx.lineTo(ix + 30, iy + 86);
  ctx.stroke();
  ctx.fillStyle = '#BFE0EE';
  ctx.fillRect(ix - 26, iy + 104, 52, 20);
  text('vilken metod?', ix + 6, iy + 158, Math.min(w * 0.024, 19), '#6B6558');
  text('En blandning', w / 2, h * 0.10, Math.min(w * 0.030, 23), '#2C2A26');
}

/* Nivå 2: filtertratten, magneten och sikten – verktygen och vad de gör. */
function ritaVerktyg(w, h) {
  const bas = h * 0.72;
  const mellan = w * 0.30;
  const x0 = (w - 2 * mellan) / 2;

  /* 1. filtertratt med papper och uppsamlad sand */
  let x = x0;
  ctx.fillStyle = '#FBF7EF';
  ctx.beginPath();
  ctx.moveTo(x - 46, bas - 150); ctx.lineTo(x + 46, bas - 150);
  ctx.lineTo(x + 9, bas - 86); ctx.lineTo(x - 9, bas - 86);
  ctx.closePath(); ctx.fill();
  ctx.strokeStyle = '#2C2A26'; ctx.lineWidth = 2.5; ctx.stroke();
  ctx.fillStyle = '#FFFDF7';
  ctx.beginPath();
  ctx.moveTo(x - 40, bas - 148); ctx.lineTo(x + 40, bas - 148);
  ctx.lineTo(x + 7, bas - 92); ctx.lineTo(x - 7, bas - 92);
  ctx.closePath(); ctx.fill();
  ctx.strokeStyle = '#B9B0A0'; ctx.lineWidth = 1.5; ctx.stroke();
  ctx.fillStyle = '#A98B55';
  ctx.beginPath();
  ctx.moveTo(x - 30, bas - 142); ctx.lineTo(x + 30, bas - 142);
  ctx.lineTo(x + 4, bas - 116); ctx.lineTo(x - 4, bas - 116);
  ctx.closePath(); ctx.fill();
  ctx.fillRect(x - 8, bas - 86, 16, 26);
  ctx.strokeStyle = '#2C2A26'; ctx.lineWidth = 2; ctx.strokeRect(x - 8, bas - 86, 16, 26);
  ctx.fillStyle = '#BFE0EE';
  ctx.fillRect(x - 30, bas - 46, 60, 34);
  ctx.strokeRect(x - 30, bas - 46, 60, 34);
  text('filtrering', x, bas + 20, Math.min(w * 0.026, 21), '#2C2A26');

  /* 2. magnet med järnfilspån */
  x = x0 + mellan;
  ctx.strokeStyle = '#C0392B'; ctx.lineWidth = 16; ctx.lineCap = 'butt';
  ctx.beginPath(); ctx.arc(x, bas - 112, 26, Math.PI, 0); ctx.stroke();
  ctx.fillStyle = '#C0392B';
  ctx.fillRect(x - 34, bas - 112, 16, 30);
  ctx.fillRect(x + 18, bas - 112, 16, 30);
  ctx.fillStyle = '#5A5A5A';
  [[-24, 22], [-8, 30], [8, 20], [22, 32], [-16, 40], [2, 44], [18, 46]].forEach(function (p) {
    ctx.save();
    ctx.translate(x + p[0], bas - 112 + 30 + p[1] * 0.3);
    ctx.rotate(p[0] * 0.1);
    ctx.fillRect(-5, -2, 10, 4);
    ctx.restore();
  });
  ctx.fillStyle = '#A98B55';
  ctx.beginPath();
  ctx.moveTo(x - 46, bas); ctx.quadraticCurveTo(x, bas - 34, x + 46, bas);
  ctx.closePath(); ctx.fill();
  text('magnet', x, bas + 20, Math.min(w * 0.026, 21), '#2C2A26');

  /* 3. sikt med grus kvar och sand under */
  x = x0 + 2 * mellan;
  ctx.strokeStyle = '#2C2A26'; ctx.lineWidth = 2.5;
  ctx.beginPath(); ctx.arc(x, bas - 100, 46, Math.PI, 0); ctx.stroke();
  ctx.beginPath(); ctx.moveTo(x - 46, bas - 100); ctx.lineTo(x + 46, bas - 100); ctx.stroke();
  ctx.strokeStyle = '#8A8377'; ctx.lineWidth = 1.2;
  for (let k = -3; k <= 3; k += 1) {
    ctx.beginPath();
    ctx.moveTo(x + k * 12, bas - 100);
    ctx.lineTo(x + k * 12, bas - 82);
    ctx.stroke();
  }
  ctx.fillStyle = '#7A6A4F';
  [[-22, -6], [-4, -10], [16, -4], [30, -12], [4, -18]].forEach(function (p) {
    ctx.beginPath(); ctx.arc(x + p[0], bas - 100 + p[1], 6, 0, Math.PI * 2); ctx.fill();
  });
  ctx.fillStyle = '#D8C49A';
  ctx.beginPath();
  ctx.moveTo(x - 34, bas); ctx.quadraticCurveTo(x, bas - 26, x + 34, bas);
  ctx.closePath(); ctx.fill();
  text('siktning', x, bas + 20, Math.min(w * 0.026, 21), '#2C2A26');

  text('Tre verktyg, tre sätt att skilja', w / 2, h * 0.12, Math.min(w * 0.028, 21), '#2C2A26');
}

/* Nivå 3: tre provrör – vit fällning, klart filtrat och en kromatografiremsa. */
function ritaAnalys(w, h) {
  const bas = h * 0.76;
  const mellan = w * 0.24;
  const x0 = (w - 2 * mellan) / 2;
  function ror(x, farg, grumlig) {
    const rw = Math.min(w * 0.07, 46), rh = Math.min(h * 0.44, 190);
    ctx.fillStyle = 'rgba(255,255,255,.6)';
    ctx.beginPath();
    ctx.roundRect(x - rw / 2, bas - rh, rw, rh, rw / 2);
    ctx.fill();
    ctx.strokeStyle = '#2C2A26'; ctx.lineWidth = 2.5; ctx.stroke();
    ctx.fillStyle = farg;
    ctx.beginPath();
    ctx.roundRect(x - rw / 2 + 4, bas - rh * 0.62, rw - 8, rh * 0.62 - 8, (rw - 8) / 2);
    ctx.fill();
    if (grumlig) {
      ctx.fillStyle = '#FFFFFF';
      for (let k = 0; k < 9; k += 1) {
        ctx.beginPath();
        ctx.arc(x - rw * 0.25 + (k % 3) * rw * 0.22, bas - rh * 0.42 + Math.floor(k / 3) * 14,
          rw * 0.10, 0, Math.PI * 2);
        ctx.fill();
      }
    }
  }
  ror(x0, '#D9D2C2', true);
  text('vit fällning', x0, bas + 26, Math.min(w * 0.024, 19), '#2C2A26');
  ror(x0 + mellan, '#BFE0EE', false);
  text('klart filtrat', x0 + mellan, bas + 26, Math.min(w * 0.024, 19), '#2C2A26');

  /* kromatografiremsa med färgband */
  const x = x0 + 2 * mellan, rw = Math.min(w * 0.10, 66), rh = Math.min(h * 0.52, 220);
  ctx.fillStyle = '#FFFDF7';
  ctx.fillRect(x - rw / 2, bas - rh, rw, rh);
  ctx.strokeStyle = '#2C2A26'; ctx.lineWidth = 2; ctx.strokeRect(x - rw / 2, bas - rh, rw, rh);
  const band = [['#C0392B', 0.18], ['#E67E22', 0.34], ['#2E86AB', 0.52], ['#7FB069', 0.70]];
  band.forEach(function (b) {
    ctx.fillStyle = b[0];
    ctx.beginPath();
    ctx.ellipse(x, bas - rh + rh * b[1], rw * 0.34, rh * 0.045, 0, 0, Math.PI * 2);
    ctx.fill();
  });
  ctx.fillStyle = '#BFE0EE';
  ctx.fillRect(x - rw / 2, bas - rh * 0.10, rw, rh * 0.10);
  text('kromatografi', x, bas + 26, Math.min(w * 0.024, 19), '#2C2A26');
  text('Vad säger provet?', w / 2, h * 0.12, Math.min(w * 0.030, 23), '#2C2A26');
}

/* ---------- spel ---------- */
function niva() { return D.nivaer[S.niva]; }
function uppgift() { return niva().uppgifter[S.i]; }

function visaPrickar() {
  const box = $('#prickar');
  box.innerHTML = '';
  niva().uppgifter.forEach(function (_, k) {
    const i = document.createElement('i');
    if (k < S.i || (k === S.i && S.klar)) i.className = 'gjord';
    else if (k === S.i) i.className = 'nu';
    box.appendChild(i);
  });
}

function startaBild(tyst) {
  const u = uppgift();
  S.fel = 0; S.klar = false; S.ratt = false;
  $('#fragText').textContent = u.q;
  $('#svarText').textContent = '';
  $('#svarText').className = '';
  $('#nastarad').hidden = true;
  const kk = $('#kotte');
  kk.innerHTML = kotten('tanker');
  kk.className = '';
  const rad = $('#svar');
  rad.innerHTML = '';
  /* the cards in a new order every time: in data.js the right answer is often the first */
  const ordning = u.svar.map(function (_, k) { return k; });
  for (let j = ordning.length - 1; j > 0; j--) {
    const r = Math.floor(Math.random() * (j + 1)); const t = ordning[j]; ordning[j] = ordning[r]; ordning[r] = t;
  }
  ordning.forEach(function (k) {
    const text = u.svar[k];
    const b = document.createElement('button');
    b.type = 'button';
    b.className = 'svar';
    b.dataset.k = String(k);
    b.textContent = text;
    b.addEventListener('click', function () { tryck(k, b); });
    rad.appendChild(b);
  });
  visaPrickar();
  layout();
  if (!tyst) tala(u.q);
}

function startaNiva(nr, tyst) {
  S.niva = nr; S.i = 0;
  skicka('level', nr + 1);
  $('#nivaKnapp').textContent = niva().namn;
  $('#ruta').hidden = true;
  $('#stjarnText').textContent = S.stjarnor[nr];
  startaBild(tyst);
  if (!tyst) tala(niva().intro);
}

function tryck(k, b) {
  if (S.klar) return;
  const u = uppgift();
  if (k === u.ratt) {
    S.klar = true; S.ratt = true;
    if (S.fel === 0) {
      S.stjarnor[S.niva] += 1;
      $('#stjarnText').textContent = S.stjarnor[S.niva];
    }
    b.classList.add('ratt');
    $('#svarText').textContent = u.bra;
    $('#svarText').className = 'ratt';
    const kk = $('#kotte');
    kk.innerHTML = kotten('firar'); kk.className = 'hopp';
    tala(u.bra);
    skicka('round_done', Math.round(((S.niva * 5 + S.i + 1) / D.ANTAL) * 100));
    visaPrickar();
    layout();
    visaNasta();
    return;
  }
  S.fel += 1;
  b.classList.add('felval');
  setTimeout(function () { b.classList.remove('felval'); }, 600);
  if (S.fel === 1) {
    $('#svarText').textContent = niva().fel1;
    $('#svarText').className = '';
    tala(niva().fel1);
    return;
  }
  S.klar = true;
  $('#svarText').textContent = u.fel2;
  $('#svarText').className = '';
  tala(u.fel2);
  skicka('hint');
  Array.prototype.forEach.call(document.querySelectorAll('.svar'), function (x) { x.disabled = true; });
  const ratt = document.querySelector('.svar[data-k="' + u.ratt + '"]');
  if (ratt) ratt.classList.add('pulse');
  visaPrickar();
  layout();
  visaNasta();
}

/* Nästa: rösten får läsa klart förklaringen tills eleven trycker. Ingen klocka går vidare. */
function visaNasta() {
  $('#nastarad').hidden = false;
  layout();
  $('#nasta').scrollIntoView({ block: 'nearest' });
}

function stegaVidare() {
  S.i += 1;
  if (S.i >= niva().uppgifter.length) return klartNiva();
  startaBild();
}

function klartNiva() {
  const sista = S.niva === D.nivaer.length - 1;
  $('#ruta').hidden = false;
  $('#rutaKotte').innerHTML = kotten(sista ? 'firar' : 'hejar');
  $('#rutaText').textContent = sista ? D.FRASER.klar : D.FRASER.klarniva;
  $('#rutaSiffra').textContent =
    'Du har ' + S.stjarnor.reduce(function (a, b) { return a + b; }, 0) + ' av ' + D.ANTAL + ' stjärnor';
  $('#rutaKnapp').textContent = sista ? '↺' : '▶';
  tala(sista ? D.FRASER.klar : D.FRASER.klarniva);
}

function starta() {
  $('#startskarm').hidden = true;
  $('#hud').hidden = false;
  $('#spel').hidden = false;
  startaNiva(0);
  layout();
  tala(D.FRASER.start);
  skicka('round_start');
}

function init() {
  duk = $('#duk'); ctx = duk.getContext('2d'); scen = $('#scen');
  $('#startkotte').innerHTML = kotten('glad');
  $('#spela').addEventListener('click', starta);
  $('#nasta').addEventListener('click', function () {
    if (!S.klar || $('#nastarad').hidden) return;
    $('#nastarad').hidden = true;
    stegaVidare();
  });
  $('#ljud').addEventListener('click', function () {
    S.ljud = !S.ljud;
    this.textContent = S.ljud ? '🔊' : '🔇';
    this.setAttribute('aria-pressed', S.ljud ? 'true' : 'false');
    this.setAttribute('aria-label', S.ljud ? 'Stäng av ljudet' : 'Sätt på ljudet');
    if (!S.ljud) { if (window.__rostStopp) window.__rostStopp(); skicka('sound_off'); }
  });
  $('#rutaKnapp').addEventListener('click', function () {
    const sista = S.niva === D.nivaer.length - 1;
    if (sista) {
      S.stjarnor = [0, 0, 0];
      startaNiva(0);
    } else {
      startaNiva(S.niva + 1);
    }
  });
  $('#nivaKnapp').addEventListener('click', function () {
    startaNiva((S.niva + 1) % D.nivaer.length);
  });
  window.addEventListener('resize', layout);
  window.__game = { S: S, startaNiva: startaNiva, tryck: tryck, niva: niva, uppgift: uppgift, layout: layout };
  if (document.fonts && document.fonts.ready) document.fonts.ready.then(layout);
  layout();
}
document.addEventListener('DOMContentLoaded', init);
})();

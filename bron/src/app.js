const APP = document.getElementById('app'), $ = (s, r = document) => r.querySelector(s);
const esc = s => String(s == null ? '' : s).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
const euro = n => '€ ' + (Number.isInteger(n) ? n : n.toFixed(2).replace('.', ','));
/* ---------- datum ---------- */
const iso = d => d.getFullYear() + '-' + String(d.getMonth() + 1).padStart(2, '0') + '-' + String(d.getDate()).padStart(2, '0');
const nu = () => new Date(Date.now() + (window.__dag || 0) * 864e5), vandaag = () => iso(nu());
const uit = s => { const [y, m, d] = s.split('-').map(Number); return new Date(y, m - 1, d, 12); };
const plus = (s, n) => { const d = uit(s); d.setDate(d.getDate() + n); return iso(d); };
const mooi = s => uit(s).toLocaleDateString('nl-BE', { weekday: 'long', day: 'numeric', month: 'long' });
/* ---------- opslag ---------- */
const KEY = 'veerkracht1', LEEG = () => ({ v: 1, naam: '', start: false, gezond: null, ok: false, doel: null, pot: 0, behaald: [], sessies: [], beloond: [], oef: {}, geluid: true, stem: true, gezien: {}, live: null });
let D = LEEG();
try { const r = localStorage.getItem(KEY); if (r) D = Object.assign(LEEG(), JSON.parse(r)); } catch (e) { }
function bewaar() { try { localStorage.setItem(KEY, JSON.stringify(D)); return true; } catch (e) { return false; } }
const oefD = k => D.oef[k] || (D.oef[k] = { s: 1, keer: 0, pijn: 0, zone: '' });
/* ---------- geluid, stem, scherm aan ---------- */
let AC;
function geluidAan() { try { AC = AC || new (window.AudioContext || window.webkitAudioContext)(); if (AC.state !== 'running') AC.resume(); } catch (e) { } }
function piep(f = 660, d = .16, w = 0, v = .35) { if (!D.geluid || !AC) return; try { const t = AC.currentTime + w, o = AC.createOscillator(), g = AC.createGain(); o.frequency.value = f; o.type = 'sine'; g.gain.setValueAtTime(0, t); g.gain.linearRampToValueAtTime(v, t + .015); g.gain.exponentialRampToValueAtTime(.001, t + d); o.connect(g).connect(AC.destination); o.start(t); o.stop(t + d + .03); } catch (e) { } }
const gong = () => { piep(523, .5); piep(784, .7, .14); }, klaar = () => { piep(784, .3); piep(523, .6, .16); }, fanfare = () => [523, 659, 784, 1047].forEach((f, i) => piep(f, .5, i * .13));
function stemKeuze() { try { const v = speechSynthesis.getVoices().filter(v => /^nl/i.test(v.lang)); const p = v => (/be/i.test(v.lang.slice(2)) ? 4 : 0) + (/premium|enhanced|verbeterd/i.test(v.name + v.voiceURI) ? 5 : 0) + (v.localService ? 1 : 0); return v.sort((a, b) => p(b) - p(a))[0]; } catch (e) { } }
function zeg(t, zacht) { if (!D.stem || !('speechSynthesis' in window)) return; try { if (zacht && (speechSynthesis.speaking || speechSynthesis.pending)) return; if (!zacht) speechSynthesis.cancel(); const u = new SpeechSynthesisUtterance(t), v = stemKeuze(); if (v) u.voice = v; u.lang = v ? v.lang : 'nl-BE'; u.rate = .95; speechSynthesis.speak(u); (window.__gezegd = window.__gezegd || []).push(t); } catch (e) { } }
const stil = () => { try { speechSynthesis.cancel(); } catch (e) { } };
let slot, vid, wilAan = false;
async function schermAan() {
  wilAan = true;
  try { if (navigator.wakeLock && (!slot || slot.released)) slot = await navigator.wakeLock.request('screen'); } catch (e) { }
  const m = navigator.userAgent.match(/Version\/(\d+)\.(\d+)/), oud = m && +m[1] + m[2] / 10 < 18.4; // fout in oudere beginscherm-apps
  if (!navigator.wakeLock || oud) { try { if (!vid) { vid = document.createElement('video'); vid.setAttribute('playsinline', ''); vid.loop = true; vid.title = 'Veerkracht'; vid.src = window.STILVIDEO; vid.addEventListener('timeupdate', () => { if (vid.currentTime > .5) vid.currentTime = Math.random() * .3; }); } vid.play().catch(() => { }); } catch (e) { } }
}
function schermUit() { wilAan = false; try { slot && slot.release(); } catch (e) { } slot = null; vid && vid.pause(); }
/* ---------- figuur in een kader ---------- */
let figs = [];
function fig(el, v, o = {}) { if (!el) return; el.innerHTML = '<svg role="img" aria-label="Voorbeeld van de beweging" preserveAspectRatio="xMidYMid meet" style="overflow:visible"></svg>'; const F = { el: el.firstChild, v, o, t: 0, i: -1 }; const t = tijd => { const s = FIG.svg(v, tijd, o); if (F.vb !== s.vb) F.el.setAttribute('viewBox', F.vb = s.vb); F.el.innerHTML = s.g; F.i = s.i; }; F.teken = t; t(o.t0 || 0); figs.push(F); return F; }
let vorige = 0;
function lus(ts) { const dt = Math.min(.25, (ts - vorige) / 1000) * (window.__snel || 1); vorige = ts; if (S && S.scherm) tik(dt); else for (const F of figs) if (F.o.loop) F.teken(F.t += dt); requestAnimationFrame(lus); }
function toon(html) { figs = []; APP.innerHTML = html; const o = $('.over'); o && o.remove(); }
function vraag(html, knoppen) { const o = document.createElement('div'); o.className = 'over'; o.innerHTML = `<div role="dialog" aria-modal="true">${html}<div class="pag" style="height:auto"></div></div>`; const b = $('.pag', o); for (const [t, k, fn] of knoppen) { const e = document.createElement('button'); e.className = k; e.textContent = t; e.onclick = () => { o.remove(); fn && fn(); }; b.append(e); } document.body.append(o); return o; }
const klik = m => { for (const s in m) document.querySelectorAll(s).forEach(e => e.onclick = ev => m[s](e, ev)); };

/* ---------- schema ---------- */
const laatste = () => D.sessies.length ? D.sessies[D.sessies.length - 1].d : null;
const volgende = () => { const l = laatste(); if (!l) return vandaag(); const v = plus(l, 2); return v < vandaag() ? vandaag() : v; };
const typeNu = () => 'ABC'[D.sessies.length % 3];
/* ---------- moeilijkheid: 0 makkelijk, 1 basis, 2 basis met gewicht/elastiek, 3 meer herhalingen, 4 trager, 5 zwaarder, 6 zwaarder + meer ---------- */
const ladder = k => { const o = OEF[k]; return [0, 1, ...(o.load ? [2] : []), 3, ...(o.hou ? [] : [4]), 5, 6]; };
const lichter = (k, s) => s >= 5 ? 3 : s >= 2 ? 1 : s === 1 ? 0 : null;
const NIV = ['makkelijke versie', 'basis', 'basis', 'basis, meer herhalingen', 'basis, traag', 'moeilijke versie', 'moeilijke versie, meer herhalingen'];
function los(st, lv) { // stap -> alles wat het scherm nodig heeft
  const bieb = st.k === 'work' && !st.alt ? null : WARM[st.ex] || STRETCH[st.ex];
  if (bieb) { const v = bieb.v1, k = bieb.kant, i = st.kant || 0; const c = FIG.cyc(v.fr), hou = st.k === 'stretch', d = hou ? 33 : st.alt ? 35 : 27;
    return { o: bieb, v, naam: bieb.naam, w: false, hou, duur: hou ? d : Math.round(d / c) * c, cyc: c, kant: k ? k[i] + (bieb.kantTxt ? ' ' + bieb.kantTxt : '') : '', m: k && i === 1, stap: v.stap, fout: v.fout }; }
  const o = OEF[st.ex], s = lv[st.ex], n = s === 0 ? 0 : s >= 5 ? 2 : 1, b = o.v[n], w = !!(o.load && s >= 2), sec = [35, 35, 35, 45, 45, 35, 45][s];
  let fr = w && b.wfr ? b.wfr : b.fr; if (s === 4) fr = fr.map(f => Object.assign({}, f, { d: f.d * 1.5 }));
  const v = Object.assign({}, b, { fr }), c = FIG.cyc(fr), k = b.kant || (o.kant && (!o.kantV || o.kantV.includes(n)) ? o.kant : null);
  const reps = o.hou ? 0 : Math.max(2, Math.round(sec / c));
  return { o, v, naam: b.naam, w, hou: !!o.hou, duur: o.hou ? sec : reps * c, cyc: c, reps, kant: k ? k[st.set] + (o.kantTxt ? ' ' + o.kantTxt : '') : '', m: k && st.set === 1, stap: b.stap, fout: b.fout, badge: w ? o.loadTxt : o.load && s < 2 ? 'Zonder ' + o.load : '' };
}
function maakSessie(type) {
  const lv = {}, steps = []; Object.keys(WARM).forEach(ex => steps.push({ k: 'warm', deel: 'warm', ex }));
  const alts = [];
  for (const k of SESSIES[type].oef) { const q = oefD(k); lv[k] = q.s; let st = { k: 'work', ex: k };
    if (q.pijn >= 2) { const a = VERVANG[q.zone || 'anders'].find(x => !alts.includes(x)) || VERVANG[q.zone || 'anders'][0]; alts.push(a); st = { k: 'work', ex: a, alt: k }; }
    for (let s = 0; s < 2; s++) steps.push(Object.assign({ set: s, deel: 'work' }, st)); }
  SESSIES[type].stretch.forEach(([ex, kant]) => steps.push({ k: 'stretch', deel: 'stretch', ex, kant }));
  return { type, steps, lv, i: 0, hard: {}, pijn: {}, d: vandaag() };
}
const deel = st => st.deel || st.k, nieuwDeel = (a, i) => !i || deel(a[i - 1]) !== deel(a[i]);
const DEEL = { warm: ['Opwarming', 'Eerst opwarmen', 'Rustige bewegingen om je lijf los te maken. De echte oefeningen komen hierna.', 'Start de opwarming'], work: ['Oefeningen', 'Nu de echte oefeningen', 'Je bent opgewarmd. Je doet elke oefening 2 keer, met rust ertussen.', 'Start de oefeningen'], stretch: ['Stretchen', 'Tot slot stretchen', 'Het zware werk zit erop. Rek rustig en adem door.', 'Start het stretchen'] };
const prepTijd = (st, i, a) => st.k === 'warm' ? (i ? 6 : 12) : st.k === 'stretch' ? 8 : a[i - 1] && deel(a[i - 1]) === 'warm' ? 15 : 30;
const totaal = s => s.steps.reduce((t, st, i) => t + (i && nieuwDeel(s.steps, i) ? 10 : 0) + prepTijd(st, i, s.steps) + los(st, s.lv).duur, 0);
function spullen(s) { const m = []; for (const st of s.steps) { if (st.k !== 'work' || st.alt) continue; const o = OEF[st.ex], n = s.lv[st.ex], b = o.v[n === 0 ? 0 : n >= 5 ? 2 : 1]; for (const p of b.props || []) { if (p.k === 'stoel') m.push('stoel'); if (p.k === 'roller') m.push('foamroller'); } if (o.load && n >= 2) m.push(o.load); } return [...new Set(m)]; }

/* ---------- plaatjes ---------- */
const IC = {
  mat: '<svg viewBox="0 0 120 90"><path d="M12 62L40 34H112L86 62Z" fill="#7FA08A"/><circle cx="26" cy="52" r="16" fill="#5E8370"/><circle cx="26" cy="52" r="7" fill="#A9C2AF"/></svg>',
  stoel: '<svg viewBox="0 0 120 180"><g stroke-linecap="round" fill="none"><path d="M30 105L26 172M92 105L96 172" stroke="#80522B" stroke-width="9"/><path d="M30 105L24 14" stroke="#A9713F" stroke-width="10"/><path d="M27 60L24 14" stroke="#A9713F" stroke-width="18"/><path d="M28 104H94" stroke="#A9713F" stroke-width="14"/></g></svg>',
  gewicht: '<svg viewBox="0 0 160 90"><g fill="#2B1B33"><rect x="30" y="38" width="100" height="13" rx="6"/><rect x="14" y="14" width="26" height="62" rx="10"/><rect x="120" y="14" width="26" height="62" rx="10"/></g><text x="80" y="30" text-anchor="middle" font-size="22" font-weight="800" fill="#2B1B33">3 kg</text></svg>',
  elastiek: '<svg viewBox="0 0 160 90"><path d="M20 45C20 5 140 5 140 45S20 85 20 45Z" fill="none" stroke="#E0245E" stroke-width="13"/></svg>',
  foamroller: '<svg viewBox="0 0 160 90"><path d="M34 18H128V72H34Z" fill="#3B78C4"/><ellipse cx="128" cy="45" rx="13" ry="27" fill="#3B78C4"/><ellipse cx="34" cy="45" rx="13" ry="27" fill="#8FB7E8"/><ellipse cx="34" cy="45" rx="6" ry="12" fill="#2B1B33"/></svg>' };
const STANDAARDFOTO = '<svg viewBox="0 0 400 220" preserveAspectRatio="xMidYMid slice"><rect width="400" height="220" fill="#FFD79B"/><circle cx="285" cy="82" r="38" fill="#F29A2E"/><path d="M0 150Q90 70 190 140T400 110V220H0Z" fill="#4E9A8F"/><path d="M0 185Q130 120 250 175T400 165V220H0Z" fill="#0F5F5B"/></svg>';
const foto = (d, id) => d && d.foto ? `<div class="foto" ${id || ''} style="background-image:url('${esc(d.foto)}')"></div>` : `<div class="foto" ${id || ''}>${STANDAARDFOTO}</div>`;
const nog = d => Math.max(0, Math.ceil((d.bedrag - d.saldo) / 5)), nogTxt = d => nog(d) === 1 ? 'nog 1 sessie te gaan' : `nog ${nog(d)} sessies te gaan`, pct = d => Math.min(100, d.saldo / d.bedrag * 100);
const balk = d => `<div class="balk"><i style="width:${pct(d)}%"></i></div>`;

/* ---------- startscherm ---------- */
function home() {
  S = null; schermUit(); stil();
  if (!D.start) return welkom();
  if (D.live && D.live.d !== vandaag()) { D.live = null; bewaar(); }
  const rust = volgende() > vandaag(), t = typeNu(), d = D.doel; let L;
  if (!D.ok) L = `<h2>Eerst even overleggen</h2><p>${D.alarm ? 'Je kreeg klachten tijdens een sessie.' : 'Je gaf een gezondheidspunt aan.'} Bespreek het eerst met je huisarts of kinesist.</p><div style="flex:1"></div><button class="pri groot" id="okk">Ik heb overlegd en mag starten</button>`;
  else if (rust) L = `<h1>Vandaag rust</h1><p>Goed gedaan. Je spieren worden sterker terwijl je rust.</p><div class="fig" id="f"></div><div class="kaart"><span class="s">Volgende sessie</span><h2>${mooi(volgende())}</h2></div>`;
  else { const s = maakSessie(t), n = SESSIES[t].oef.map(k => OEF[k].groep.split(' ')[0].toLowerCase());
    L = `<div><span class="s">Vandaag</span><h1>Sessie ${t}</h1><p>${Math.round(totaal(s) / 60)} minuten: opwarmen, oefenen, stretchen</p></div><div class="fig" id="f"></div><button class="pri groot" id="go">${D.live ? 'Ga verder' : 'Start'}</button>`; }
  toon(`<div class="pag"><div class="kop"><h2>Dag${D.naam ? ' ' + esc(D.naam) : ''}</h2><span class="s">${mooi(vandaag())}</span></div><div class="home"><section class="kaart van">${L}</section>
  <section class="kaart">${d ? `<div class="tussen"><h2>${esc(d.naam)}</h2></div>${foto(d)}${balk(d)}<div class="tussen num"><b>${euro(d.saldo)} van ${euro(d.bedrag)}</b><span class="s">${d.saldo >= d.bedrag ? 'Doel bereikt!' : nogTxt(d)}</span></div>${d.saldo >= d.bedrag ? '<button class="geel" id="bereikt">Bekijk je beloning</button>' : ''}` : `<h2>Waar spaar je voor?</h2>${foto()}<p>${D.pot ? `Er staat al ${euro(D.pot)} klaar.` : 'Elke sessie levert 5 euro op.'}</p><button class="geel" id="nieuw">Kies een spaardoel</button>`}</section></div>
  <div class="nav"><button id="kal">Kalender</button><button id="oef">Oefeningen</button><button id="ins">Instellingen</button></div></div>`);
  const toonK = rust ? 'katkoe' : SESSIES[t].oef[0]; fig($('#f'), OEF[toonK].v[1], { loop: 1, still: 1 });
  setTimeout(ververs, 0);
  klik({ '#go': () => { geluidAan(); D.live ? hervat() : klaarleggen(t); }, '#okk': () => { D.ok = true; D.alarm = false; bewaar(); home(); }, '#kal': () => kalender(), '#oef': lijst, '#ins': instel, '#nieuw': () => doelForm(), '#bereikt': bereikt });
}
/* ---------- eerste start ---------- */
function welkom() {
  toon(`<div class="midden"><h1>Sterk, soepel en stabiel</h1><p>Om de twee dagen een kwartiertje bewegen. Een getekende vrouw doet elke oefening voor en een stem telt mee. Elke sessie levert 5 euro op voor iets leuks.</p><label>Hoe heet je? <input type="text" id="n" maxlength="24" autocomplete="off" value="${esc(D.naam)}"></label><button class="pri groot" id="v">Beginnen</button><button id="imp">Ik heb een back-up</button></div>`);
  klik({ '#v': () => { D.naam = $('#n').value.trim(); bewaar(); geluidAan(); gezond(); }, '#imp': importeer });
}
const VR = ['Heb je nu pijn of andere klachten?', 'Ben je ooit geopereerd aan je rug, een gewricht, je buik of je hart?', 'Heb je osteoporose of broze botten?', 'Heb je een hartprobleem of hoge bloeddruk?', 'Heb je last van duizeligheid of evenwichtsproblemen?'];
function gezond() {
  const a = VR.map(() => null);
  toon(`<div class="pag"><h2>Even checken of je veilig kunt starten</h2><div class="scroll kaart">${VR.map((q, i) => `<div class="vraag"><span>${q}</span><button data-i="${i}" data-w="1">Ja</button><button data-i="${i}" data-w="0">Nee</button></div>`).join('')}</div><button class="pri" id="v" disabled style="opacity:.45">Beantwoord alle vragen</button></div>`);
  klik({ '[data-i]': e => { a[+e.dataset.i] = e.dataset.w === '1'; document.querySelectorAll(`[data-i="${e.dataset.i}"]`).forEach(b => b.classList.toggle('aan', b === e)); if (!a.includes(null)) { const v = $('#v'); v.disabled = false; v.style.opacity = 1; v.textContent = 'Verder'; } },
    '#v': () => { D.gezond = a; D.ok = !a.includes(true); bewaar(); if (D.ok) return veilig();
      toon(`<div class="midden"><h1>Overleg eerst even</h1><p>Je antwoordde ja op minstens één vraag. Laat je huisarts of kinesist deze oefeningen bekijken voor je begint. Onder Oefeningen kun je ze allemaal tonen.</p><button class="pri groot" id="a">Ik heb overlegd en mag starten</button><button id="b">Ik overleg eerst</button></div>`);
      klik({ '#a': () => { D.ok = true; D.alarm = false; bewaar(); veilig(); }, '#b': veilig }); } });
}
function veilig() {
  toon(`<div class="midden"><h1>Wanneer stop je meteen?</h1><div class="kaart"><p><b>Bel 112</b> bij pijn op de borst, flauwvallen of plotse benauwdheid.</p><p style="margin-top:.6em"><b>Stop en bel je huisarts</b> bij pijn die uitstraalt of gevoelloosheid in een been.</p></div><p>Spieren mogen werken en licht trekken. Scherpe pijn is nooit de bedoeling.</p><button class="pri groot" id="v">Begrepen</button></div>`);
  klik({ '#v': () => { if (!D.start && !D.doel) doelForm(true); else { D.start = true; bewaar(); home(); } } });
}
/* ---------- spaardoel ---------- */
function doelForm(eerste, wijzig) {
  let f = wijzig ? D.doel.foto : ''; const d = wijzig ? D.doel : null;
  toon(`<div class="pag"><h1>${wijzig ? 'Spaardoel aanpassen' : 'Waar spaar je voor?'}</h1><div class="scroll pag"><label>Naam <input type="text" id="n" maxlength="40" placeholder="Weekendje weg" value="${esc(d ? d.naam : '')}"></label><label>Bedrag in euro <input type="number" id="b" inputmode="decimal" min="5" max="99999" placeholder="250" value="${d ? d.bedrag : ''}"></label><div id="ft">${foto({ foto: f }, 'style="height:22vh"').replace('class="foto"', 'class="foto" data-f')}</div><input type="file" id="ff" accept="image/*" hidden><button id="kf">Kies een foto</button><p id="err" role="alert" style="color:var(--rood);font-weight:700"></p></div><button class="pri" id="v">Bewaren</button>${eerste ? '<button id="l">Later kiezen</button>' : wijzig ? '<button id="t">Terug</button>' : ''}</div>`);
  const zet = () => { const e = $('#ft'); e.innerHTML = f ? `<div class="foto" style="height:24vh;background-image:url('${esc(f)}')"></div>` : `<div class="foto" style="height:24vh">${STANDAARDFOTO}</div>`; }; zet();
  $('#ff').onchange = async e => { const x = e.target.files[0]; if (!x) return; try { f = await klein(x); zet(); } catch (_) { $('#err').textContent = 'Deze foto lukt niet. Kies een andere.'; } };
  const door = () => { D.start = true; bewaar(); home(); };
  klik({ '#kf': () => $('#ff').click(), '#l': door, '#t': instel, '#v': () => {
    const n = $('#n').value.trim(), b = Math.round(parseFloat($('#b').value.replace(',', '.')) * 100) / 100; if (!n) return $('#err').textContent = 'Geef je doel een naam.'; if (!(b >= 5 && b <= 99999)) return $('#err').textContent = 'Vul een bedrag in vanaf 5 euro.';
    const oud = JSON.stringify(D); if (wijzig) Object.assign(D.doel, { naam: n, bedrag: b, foto: f }); else { D.doel = { naam: n, bedrag: b, foto: f, saldo: D.pot, sinds: vandaag() }; D.pot = 0; } D.start = true;
    if (!bewaar()) { D = JSON.parse(oud); $('#err').textContent = 'De foto is te groot om te bewaren. Kies een andere.'; return; } home(); } });
}
function klein(file) { return new Promise((ok, no) => { const u = URL.createObjectURL(file), i = new Image(); i.onload = () => { const k = Math.min(1, 1000 / Math.max(i.width, i.height)), c = document.createElement('canvas'); c.width = i.width * k; c.height = i.height * k; c.getContext('2d').drawImage(i, 0, 0, c.width, c.height); URL.revokeObjectURL(u); ok(c.toDataURL('image/jpeg', .8)); }; i.onerror = no; i.src = u; }); }

/* ---------- sessie ---------- */
let S = null;
function klaarleggen(t) {
  const s = maakSessie(t), m = spullen(s); const T_ = { stoel: 'Stevige stoel', gewicht: 'Gewichten van 3 kg', elastiek: 'Elastiek', foamroller: 'Foamroller' };
  const muur = s.steps.some(x => x.ex === 'tandem' || x.ex === 'kuit' || x.ex === 'hielen');
  toon(`<div class="pag"><h1>Leg dit klaar</h1><div class="mat"><div class="kaart">${IC.mat}Mat</div>${m.map(k => `<div class="kaart">${IC[k]}${T_[k]}</div>`).join('')}</div><p class="s">${m.includes('stoel') ? 'Zet de stoel met de leuning tegen de muur. ' : ''}${muur ? 'Kies een plek naast een vrije muur. ' : ''}Zet de iPad rechtop naast je mat en zet het geluid aan.</p><div class="rij"><button id="t">Terug</button><button class="pri groot" id="v" style="flex:2">Alles ligt klaar</button></div></div>`);
  zeg('Leg klaar: een mat' + (m.length ? ', ' + m.map(k => ({ stoel: 'een stevige stoel', gewicht: 'je gewichten', elastiek: 'je elastiek', foamroller: 'je foamroller' }[k])).join(' en ') : '') + '.');
  klik({ '#t': home, '#v': () => { S = s; D.live = s; geluidAan(); schermAan(); stap(); } });
}
function hervat() { S = D.live; schermAan(); stap(); }
function stap(eerst) { S.scherm = null; if (S.i >= S.steps.length) return einde(); D.live = { type: S.type, steps: S.steps, lv: S.lv, i: S.i, hard: S.hard, pijn: S.pijn, d: S.d }; bewaar(); nieuwDeel(S.steps, S.i) ? deelScherm() : voor(false); }
const kopje = () => { const n = deel(S.steps[S.i]); return `<div class="top"><div class="delen">${Object.keys(DEEL).map((k, q) => `<div class="${k === n ? 'nu' : ''}"><b>${q + 1}. ${DEEL[k][0]}</b><div class="stip">${S.steps.map((s, i) => deel(s) === k ? `<i class="${i < S.i ? 'k' : i === S.i ? 'n' : ''}"></i>` : '').join('')}</div></div>`).join('')}</div><button id="x">Stop</button></div>`; };
function deelScherm() {
  const k = deel(S.steps[S.i]), d = DEEL[k], n = Object.keys(DEEL).indexOf(k) + 1; S.fase = 'deel'; S.t = 0; S.duur = 10; S.wacht = n === 1; S.pauze = false; S.r = null;
  toon(`<div class="pag">${kopje()}<div class="midden" style="flex:1;height:auto;width:100%;text-align:center"><p class="s">Deel ${n} van 3</p><h1 class="reus">${d[1]}</h1><p>${d[2]}</p><button class="pri groot" id="go">${d[3]}</button><button id="pz">Pauze</button><p class="s">${n === 1 ? '&nbsp;' : 'Gaat vanzelf verder.'}</p></div></div>`);
  S.scherm = 'deel'; zeg(`${d[1]}. ${d[2]}`); klik({ '#go': () => voor(false), '#pz': pauze, '#x': stopVraag });
}
/* vaste, rustige instructie: eerst de beweging, dan de weg terug */
const kern = (v, hou) => v.kort || (hou ? v.fr[1].cue : [...new Set([v.fr[1].cue, v.fr[0].cue])].join(', dan ').replace(/, dan (.)/g, (m, c) => ', dan ' + c.toLowerCase()));
const merk = (r, set) => `<div class="merk">${r.kant ? `<span class="g">${r.kant}</span>` : ''}${r.badge ? `<span>${r.badge}</span>` : ''}${r.o.boven ? '<span>Van bovenaf gezien</span>' : ''}</div>`;
/* voorbereiding = rust + voordoen */
const plaats = st => { const g = S.steps.filter(x => deel(x) === deel(st)); return `${DEEL[deel(st)][0]}, ${g.indexOf(st) + 1} van ${g.length}`; };
function voor(nieuw) {
  const st = S.steps[S.i], r = los(st, S.lv), id = st.ex + (S.lv[st.ex] ?? ''), her = st.set === 1 && !nieuw, onbekend = !D.gezien[id] && !her, vorig = S.steps[S.i - 1], rust = vorig && vorig.k === 'work' && deel(vorig) === deel(st) && !nieuw;
  S.r = r; S.fase = 'voor'; S.t = 0; S.duur = nieuw ? 20 : prepTijd(st, S.i, S.steps); S.wacht = onbekend || nieuw; S.pauze = false; S.piep = 9; S.laatste = -1;
  toon(`<div class="ses">${kopje()}<div class="pod">${merk(r)}<div class="fig" id="f"></div><div class="voet"><p class="fout"><b>${st.k === 'work' && !st.alt ? 'Vaak fout' : 'Let op'}:</b> ${r.fout}</p>${r.o.feel ? `<p class="s">Je voelt dit in: ${r.o.feel}.</p>` : ''}</div></div><div class="kant"><div class="info"><div class="klok"><span id="kt">${rust ? 'Rust' : 'Maak je klaar'}</span><b class="num" id="tijd"></b></div>
  <div><span class="s">${st.k === 'work' ? `${st.alt ? 'In de plaats' : r.o.groep}, reeks ${st.set + 1} van 2` : plaats(st)}</span><h2>${r.naam}</h2></div><ol class="st">${r.stap.map((x, i) => `<li><b>${i + 1}</b><span>${x}</span></li>`).join('')}</ol></div>
  <button class="pri" id="go">Ik ben klaar, start</button><div class="twee"><button id="uitleg">Uitleg horen</button><button id="pz">Pauze</button>${st.k === 'work' ? '<button id="tm">Te moeilijk</button><button class="pijn" id="pn">Dit doet pijn</button>' : ''}</div></div></div>`);
  S.F = fig($('#f'), r.v, { w: r.w, m: r.m }); S.scherm = 'voor';
  const kort = st.k !== 'work'; S.tekst = `${r.naam}. ${r.kant ? r.kant + '. ' : ''}${r.w ? r.badge + '. ' : ''}${r.stap.join(' ')}${kort ? '' : ' Vaak fout: ' + r.fout}`;
  const spreek = () => { D.gezien[id] = (D.gezien[id] || 0) + 1; zeg((nieuw ? 'Hier is een andere versie. ' : rust ? 'Rust even. Straks: ' : '') + S.tekst); };
  if (her) zeg(r.kant ? `Rust even. Straks de andere kant: ${r.kant}.` : 'Rust even. Straks nog een reeks.'); else spreek();
  klik({ '#go': werk, '#uitleg': () => zeg(S.tekst), '#pz': pauze, '#x': stopVraag, '#tm': teMoeilijk, '#pn': pijn });
}
function werk() {
  const st = S.steps[S.i], r = S.r; S.fase = 'werk'; S.t = 0; S.duur = r.duur; S.pauze = false; S.piep = 9; S.laatste = -1; S.half = false; S.cue = '';
  toon(`<div class="ses werk">${kopje()}<div class="pod">${merk(r)}<div class="fig" id="f"></div><div class="cue">${kern(r.v, r.hou)}</div></div><div class="kant"><div class="info" style="justify-content:center"><h2 style="text-align:center">${r.naam}</h2><div class="kl"><div class="tijd num" id="tijd"></div><div class="tel num" id="tel"></div></div><p class="fout"><b>${st.k === 'work' && !st.alt ? 'Vaak fout' : 'Let op'}:</b> ${r.fout}</p></div>
  <button class="pri groot" id="pz">Pauze</button><div class="twee"><button id="tm">Te moeilijk</button><button class="pijn" id="pn">Dit doet pijn</button></div></div></div>`);
  S.F = fig($('#f'), r.v, { w: r.w, m: r.m }); S.scherm = 'werk'; gong(); if (st.k === 'work') zeg('Start.'); schermAan();
  klik({ '#pz': pauze, '#x': stopVraag, '#tm': teMoeilijk, '#pn': pijn });
}
function tik(dt) {
  if (S.pauze) return; const r = S.r, fr = r && r.v.fr; S.t += dt;
  if (S.fase === 'deel') { if (!S.wacht && S.t >= S.duur) voor(false); return; }
  const rest = Math.max(0, S.duur - S.t), sec = Math.ceil(rest);
  if (S.fase === 'voor') {
    S.F.teken(S.t);
    const w = S.wacht && rest <= 0, e = $('#tijd'); if (e.textContent !== (w ? '' : sec + '')) { e.textContent = w ? '' : sec; if (w) $('#kt').textContent = 'Tik op start als je klaar bent'; }
    if (!S.wacht && sec <= 3 && sec > 0 && sec < S.piep) { S.piep = sec; piep(440, .12); }
    if (rest <= 0 && !S.wacht) werk(); return;
  }
  const st = S.steps[S.i]; let t = S.t; if (r.hou) { const f0 = fr[0].d + fr[0].hold; t = Math.min(S.t + f0 - .8, f0 + fr[1].d + .3); }
  S.F.teken(t); const c = fr[S.F.i].cue; if (c !== S.cue) { S.cue = c; if (st.k !== 'warm' && S.t < Math.max(r.cyc * 2, 7) && (S.t > 1.2 || r.hou)) zeg(c, true); }
  const e = $('#tijd'); if (e.textContent !== sec + '') e.textContent = sec;
  const tel = r.reps ? `${Math.min(r.reps, Math.floor(S.t / r.cyc) + 1)} van ${r.reps}` : r.hou ? 'Adem rustig door' : ''; if ($('#tel').textContent !== tel) { $('#tel').textContent = tel; if (r.reps && Math.floor(S.t / r.cyc) + 1 === r.reps) zeg('Nog één keer.', true); }
  if (!S.half && S.t > S.duur / 2 && S.duur > 20) { S.half = true; if (r.hou) zeg('Halverwege. Blijf ademen.'); }
  if (sec <= 3 && sec > 0 && sec < S.piep) { S.piep = sec; piep(440, .12); }
  if (rest <= 0) { klaar(); S.i++; stap(); }
}
function pauze() { S.pauze = true; stil(); piep(330, .2); const o = vraag('<h1>Pauze</h1><p>Neem je tijd. Drink gerust een slok water.</p>', [['Ga verder', 'pri groot', () => { S.pauze = false; geluidAan(); schermAan(); }]]); return o; }
function stopVraag() { S.pauze = true; stil(); vraag('<h2>Wil je stoppen?</h2><p>Vandaag kun je nog verdergaan waar je gebleven was.</p>', [['Verder oefenen', 'pri groot', () => { S.pauze = false; }], ['Stoppen', '', home]]); }
function teMoeilijk() {
  const st = S.steps[S.i], z = st.k === 'work' && !st.alt ? lichter(st.ex, S.lv[st.ex]) : null;
  if (z == null) { S.pauze = true; vraag('<h2>Dit is al de makkelijkste versie</h2><p>Beweeg kleiner en trager, of sla deze over. Je sessie telt gewoon volledig mee.</p>', [['Ik probeer het rustig', 'pri', () => { S.pauze = false; }], ['Sla over', '', () => { S.steps = S.steps.filter((x, i) => !(i > S.i && x.ex === st.ex && x.k === st.k)); S.i++; stap(); }]]); return; }
  S.lv[st.ex] = z; S.hard[st.ex] = 1; D.live && (D.live.lv = S.lv, D.live.hard = S.hard); bewaar(); voor(true);
}
function pijn() {
  S.pauze = true; stil(); const st = S.steps[S.i];
  const kies = z => () => { const orig = st.alt || (st.k === 'work' ? st.ex : null), gebruikt = S.steps.filter(x => x.alt).map(x => x.ex).concat(st.ex), a = VERVANG[z].find(x => !gebruikt.includes(x)) || VERVANG[z].find(x => x !== st.ex);
    if (orig) S.pijn[orig] = z; S.steps.forEach((x, i) => { if (i >= S.i && x.k === st.k && x.ex === st.ex && (x.alt || null) === (st.alt || null)) S.steps[i] = { k: 'work', deel: deel(x), ex: a, alt: orig || st.ex, set: x.set || 0 }; });
    S.steps = S.steps.filter((x, i) => !(i > S.i && st.k !== 'work' && x.ex === a && x.alt === st.ex)); D.live.steps = S.steps; D.live.pijn = S.pijn; bewaar();
    const n = los(S.steps[S.i], S.lv).naam; zeg('Goed dat je stopt. We doen iets anders.'); vraag(`<h2>Goed dat je stopt</h2><p>Probeer in de plaats: <b>${n}</b>. Doet dat ook pijn, sla het dan over. Je sessie telt volledig mee.</p>`, [['Toon de andere oefening', 'pri groot', () => voor(true)], ['Sla over', '', () => { const e = S.steps[S.i].ex; S.steps = S.steps.filter((x, i) => !(i > S.i && x.ex === e && x.alt)); S.i++; stap(); }]]); };
  vraag('<h2>Stop met deze oefening. Waar doet het pijn?</h2>', [['Rug of nek', '', kies('rug')], ['Heup, knie of voet', '', kies('been')], ['Schouder, arm of pols', '', kies('arm')], ['Ergens anders', '', kies('anders')], ['Borst, uitstralend of gevoelloos been, of flauw', 'pijn', alarm], ['Toch geen pijn, ga verder', '', () => { S.pauze = false; }]]);
}
function alarm() {
  D.ok = false; D.alarm = true; D.live = null; S = null; schermUit(); bewaar(); zeg('Stop met oefenen en zoek hulp.');
  toon(`<div class="midden"><h1 style="color:var(--rood)">Stop en zoek hulp</h1><div class="kaart"><p><b>Bel 112</b> bij pijn op de borst, benauwdheid of als je flauwvalt of bijna flauwvalt.</p><p style="margin-top:.6em"><b>Bel ook 112</b> bij krachtverlies in je benen, gevoelloosheid rond je zitvlak of als plassen plots niet lukt.</p><p style="margin-top:.6em"><b>Bel vandaag je huisarts</b> bij pijn die uitstraalt of gevoelloosheid in een been. Buiten de uren bel je 1733.</p></div><button id="h">Naar het startscherm</button></div>`);
  klik({ '#h': home });
}
/* ---------- einde en beloning ---------- */
function schuif(k, r) { const L = ladder(k), q = oefD(k), i = Math.max(0, L.indexOf(q.s)), n = Math.max(0, Math.min(L.length - 1, i + r)); if (L[n] !== q.s) { q.s = L[n]; q.keer = 0; } }
function einde() {
  const s = S, d = vandaag(); S = null; schermUit(); D.live = null;
  const al = D.sessies.some(x => x.d === d), van = D.doel ? D.doel.saldo : D.pot; const oefn = SESSIES[s.type].oef;
  if (!al) {
    D.sessies.push({ d, t: s.type });
    for (const k of oefn) { const q = oefD(k); if (s.pijn[k]) { q.pijn++; q.zone = s.pijn[k]; q.s = 0; q.keer = 0; } else if (s.hard[k]) { q.s = s.lv[k]; q.keer = 0; } else if (q.pijn < 2) { q.keer++; q.pijn = 0; } }
    if (!D.beloond.includes(d)) { D.beloond.push(d); if (D.doel) D.doel.saldo += 5; else D.pot += 5; }
  }
  bewaar(); klaar(); zeg('Klaar! Mooi gewerkt. Hoe voelde deze sessie?');
  toon(`<div class="midden"><h1>Klaar! Mooi gewerkt.</h1><p>Hoe voelde deze sessie?</p><button class="groot" data-r="licht">Te licht</button><button class="groot pri" data-r="goed">Goed</button><button class="groot" data-r="zwaar">Te zwaar</button></div>`);
  klik({ '[data-r]': e => { const r = e.dataset.r; if (!al) { D.sessies[D.sessies.length - 1].r = r;
    for (const k of oefn) { const q = oefD(k); if (s.pijn[k] || s.hard[k] || q.pijn >= 2) continue;
      if (r === 'zwaar') { schuif(k, -1); q.keer = 0; } else if (q.keer >= 2 || (r === 'licht' && !(OEF[k].load && q.s === 1))) schuif(k, 1); }
    bewaar(); } al ? home() : beloning(van); } });
}
function confetti(n) { let h = ''; for (let i = 0; i < n; i++) h += `<i class="conf" style="left:${Math.random() * 100}%;background:${['#F6B23C', '#0F5F5B', '#E0245E', '#3B78C4', '#fff'][i % 5]};animation-delay:${(-Math.random() * 3.4).toFixed(2)}s;animation-duration:${(2.6 + Math.random() * 2).toFixed(2)}s"></i>`; return h; }
function beloning(van) {
  const d = D.doel, doel = d ? d.bedrag : 0;
  toon(`<div class="feest">${confetti(26)}<div class="kaart"><h1>5 euro erbij!</h1>${foto(d, 'id="ft"')}<h2>${d ? esc(d.naam) : 'Je spaarpot'}</h2>${d ? `<div class="balk"><i id="bk" style="width:${Math.min(100, van / doel * 100)}%"></i></div>` : ''}<div class="tel num" id="bd">${euro(van)}</div><p class="s" id="ng">${d ? 'Komt eraan...' : ''}</p><button class="pri" id="v">Verder</button></div></div>`);
  zeg('Vijf euro erbij' + (d ? ' voor ' + d.naam : '') + '!');
  for (let i = 0; i < 5; i++) { const m = document.createElement('div'); m.className = 'munt'; m.textContent = '€ 1'; m.style.cssText = `--x:${[-260, 190, -120, 280, 0][i]}px;--y:46vh;animation-delay:${.35 + i * .32}s`; $('.feest').append(m);
    setTimeout(() => { const e = $('#bd'); if (!e) return; const n = van + i + 1; e.textContent = d ? `${euro(n)} van ${euro(doel)}` : euro(n); e.classList.remove('tik'); void e.offsetWidth; e.classList.add('tik'); if (d) $('#bk').style.width = Math.min(100, n / doel * 100) + '%'; piep(700 + i * 90, .18); if (i === 4) { fanfare(); $('#ng').textContent = d ? (d.saldo >= doel ? 'Doel bereikt!' : nogTxt(d)) : 'Kies een spaardoel op het startscherm.'; } }, 350 + i * 320 + 860); }
  const door = () => d && d.saldo >= doel ? bereikt() : home(); klik({ '#v': door });
  if (d && d.saldo >= doel) setTimeout(() => { if ($('#ng')) bereikt(); }, 4600);
}
function bereikt() {
  const d = D.doel; toon(`<div class="feest" style="background:var(--geel);margin:-24px;height:calc(100% + 48px)">${confetti(70)}<div class="kaart"><h1>Je hebt het gehaald!</h1>${foto(d)}<h2>${esc(d.naam)}</h2><p>Je spaarde ${euro(d.bedrag)} bij elkaar, sessie na sessie. Tijd om te genieten.</p><button class="pri groot" id="u">Uitbetaald</button><button id="l">Later</button></div></div>`);
  fanfare(); zeg(`Proficiat! Je hebt je doel gehaald: ${d.naam}.`);
  klik({ '#l': home, '#u': () => { D.behaald.push({ naam: d.naam, bedrag: d.bedrag, foto: d.foto, sinds: d.sinds, op: vandaag() }); D.pot += Math.round((d.saldo - d.bedrag) * 100) / 100; D.doel = null; bewaar(); doelForm(true); } });
}
/* ---------- kalender ---------- */
function kalender(o = 0) {
  const n = nu(), m = new Date(n.getFullYear(), n.getMonth() + o, 1, 12), aant = new Date(m.getFullYear(), m.getMonth() + 1, 0).getDate(), leeg = (m.getDay() + 6) % 7, ok = new Set(D.sessies.map(s => s.d)), v = volgende(); let c = ['ma', 'di', 'wo', 'do', 'vr', 'za', 'zo'].map(x => `<div class="d">${x}</div>`).join('') + '<div class="leeg"></div>'.repeat(leeg);
  for (let i = 1; i <= aant; i++) { const s = iso(new Date(m.getFullYear(), m.getMonth(), i, 12)); c += `<div class="${ok.has(s) ? 'ok' : s === v ? 'plan' : ''} ${s === vandaag() ? 'nu' : ''}" aria-label="${mooi(s)}${ok.has(s) ? ', sessie gedaan' : s === v ? ', volgende sessie' : ''}">${i}${ok.has(s) ? ' ✓' : ''}</div>`; }
  toon(`<div class="pag"><div class="kop"><button id="p" aria-label="Vorige maand">‹</button><h2 style="text-transform:capitalize">${m.toLocaleDateString('nl-BE', { month: 'long', year: 'numeric' })}</h2><button id="q" aria-label="Volgende maand">›</button></div><div class="kal">${c}</div><p class="s">Groen: sessie gedaan. Geel: volgende sessie. In totaal ${D.sessies.length} ${D.sessies.length === 1 ? 'sessie' : 'sessies'}.</p><div class="rij"><button id="bh">Behaalde doelen (${D.behaald.length})</button><button class="pri" id="t">Terug</button></div></div>`);
  klik({ '#p': () => kalender(o - 1), '#q': () => kalender(o + 1), '#t': home, '#bh': behaald });
}
function behaald() { toon(`<div class="pag"><h1>Behaalde doelen</h1><div class="scroll pag">${D.behaald.length ? D.behaald.slice().reverse().map(d => `<div class="doelrij">${foto(d)}<div><h2>${esc(d.naam)}</h2><p>${euro(d.bedrag)}, uitbetaald op ${mooi(d.op)}</p></div></div>`).join('') : '<p>Hier komen je behaalde doelen. Je eerste is onderweg.</p>'}</div><button class="pri" id="t">Terug</button></div>`); klik({ '#t': () => kalender() }); }
/* ---------- oefeningen bekijken ---------- */
function lijst() {
  const a = Object.keys(OEF); toon(`<div class="pag"><div class="kop"><h1>Oefeningen</h1><button class="pri" id="t">Terug</button></div><div class="scroll"><div class="lijst">${a.map(k => `<button data-k="${k}"><div class="fig"></div><span>${OEF[k].naam}</span></button>`).join('')}</div></div></div>`);
  document.querySelectorAll('[data-k]').forEach(e => { const v = OEF[e.dataset.k].v[1]; fig($('.fig', e), v, { t0: v.fr.length > 2 ? v.fr[0].d + v.fr[0].hold + v.fr[1].d : FIG.cyc(v.fr) - .05, still: 1 }); }); klik({ '#t': home, '[data-k]': e => bekijk(e.dataset.k, 1) });
}
function bekijk(k, n) {
  const o = OEF[k], b = o.v[n], w = !!o.load && n > 0; toon(`<div class="ses"><div class="top"><button id="t">Terug</button><h2 style="flex:1">${o.naam}</h2></div><div class="pod"><div class="merk">${w ? `<span>${o.loadTxt}</span>` : ''}${o.boven ? '<span>Van bovenaf gezien</span>' : ''}</div><div class="fig" id="f"></div><div class="cue">${kern(b, o.hou)}</div></div><div class="kant"><div class="info"><h2>${b.naam}</h2><ol class="st">${b.stap.map((x, i) => `<li><b>${i + 1}</b><span>${x}</span></li>`).join('')}</ol><p class="fout"><b>Vaak fout:</b> ${b.fout}</p><p class="s">Je voelt dit in: ${o.feel}.${o.tip ? ' ' + o.tip : ''}</p></div><div class="rij">${['Makkelijker', 'Basis', 'Moeilijker'].map((x, i) => `<button data-n="${i}" class="${i === n ? 'aan' : ''}" style="font-size:var(--f4);padding:.2em">${x}</button>`).join('')}</div><button id="uitleg">Uitleg horen</button></div></div>`);
  const v = w && b.wfr ? Object.assign({}, b, { fr: b.wfr }) : b; fig($('#f'), v, { loop: 1, w });
  klik({ '#t': () => { stil(); lijst(); }, '[data-n]': e => { stil(); bekijk(k, +e.dataset.n); }, '#uitleg': () => { geluidAan(); zeg(b.naam + '. ' + b.stap.join(' ') + ' Vaak fout: ' + b.fout); } });
}
/* ---------- instellingen ---------- */
function instel() {
  const p = Object.keys(D.oef).filter(k => D.oef[k].pijn >= 2);
  toon(`<div class="pag"><div class="kop"><h1>Instellingen</h1><button class="pri" id="t">Terug</button></div><div class="scroll pag"><div class="rij"><button id="g" class="${D.geluid ? 'aan' : ''}">Geluid ${D.geluid ? 'aan' : 'uit'}</button><button id="s" class="${D.stem ? 'aan' : ''}">Stem ${D.stem ? 'aan' : 'uit'}</button><button id="test">Test geluid</button></div><p class="s" id="sn"></p>
  ${D.doel ? '<button id="d">Spaardoel aanpassen</button>' : ''}<div class="rij"><button id="ex">Back-up maken</button><button id="im">Back-up terugzetten</button></div><button id="gz">Er is iets veranderd aan mijn gezondheid</button><button id="al">Wanneer stop ik meteen?</button>${p.map(k => `<button data-p="${k}">${OEF[k].naam} opnieuw proberen (overgeslagen wegens pijn)</button>`).join('')}<button id="w" class="pijn">Alles wissen</button><p class="s">Versie ${window.VERSIE}. Alles blijft op deze iPad. Nieuwe versies komen vanzelf binnen als er wifi is.</p></div></div>`);
  klik({ '#t': home, '#g': () => { D.geluid = !D.geluid; bewaar(); instel(); }, '#s': () => { D.stem = !D.stem; stil(); bewaar(); instel(); }, '#test': () => { geluidAan(); gong(); zeg('Hallo, zo klink ik tijdens je sessie.'); const v = stemKeuze(); $('#sn').textContent = v ? 'Stem: ' + v.name : 'Geen Nederlandse stem gevonden. Voeg er een toe bij Instellingen, Toegankelijkheid, Gesproken materiaal.'; },
    '#d': () => doelForm(false, true), '#ex': exporteer, '#im': importeer, '#gz': gezond, '#al': veilig, '[data-p]': e => { Object.assign(D.oef[e.dataset.p], { pijn: 0, s: 0, keer: 0 }); bewaar(); instel(); },
    '#w': () => vraag('<h2>Alles wissen?</h2><p>Je sessies, spaardoel en instellingen verdwijnen. Maak eerst een back-up als je ze wilt bewaren.</p>', [['Niet wissen', 'pri', null], ['Ja, alles wissen', 'pijn', () => { D = LEEG(); bewaar(); home(); }]]) });
}
async function exporteer() {
  const n = `veerkracht-backup-${vandaag()}.json`, b = new Blob([JSON.stringify(Object.assign({ app: 'veerkracht' }, D))], { type: 'application/json' });
  try { const f = new File([b], n, { type: 'application/json' }); if (/iPad|iPhone|Macintosh/.test(navigator.userAgent) && navigator.canShare && navigator.canShare({ files: [f] })) { await navigator.share({ files: [f] }); return; } } catch (e) { if (e.name === 'AbortError') return; }
  const a = document.createElement('a'); a.href = URL.createObjectURL(b); a.download = n; document.body.append(a); a.click(); a.remove();
}
function geldig(j) {
  const o = x => x && typeof x === 'object' && !Array.isArray(x), num = x => typeof x === 'number' && isFinite(x) && x >= 0, dat = x => /^\d{4}-\d\d-\d\d$/.test(x), ft = x => !x || /^data:image\/[a-z+.-]+;base64,[A-Za-z0-9+/=]+$/.test(x);
  if (!o(j) || j.app !== 'veerkracht' || !Array.isArray(j.sessies) || !j.sessies.every(s => o(s) && dat(s.d) && 'ABC'.includes(s.t))) return null;
  if (!Array.isArray(j.beloond) || !j.beloond.every(dat) || !Array.isArray(j.behaald) || !j.behaald.every(d => o(d) && num(d.bedrag) && dat(d.op) && ft(d.foto)) || !num(j.pot)) return null;
  if (j.doel && !(num(j.doel.bedrag) && j.doel.bedrag >= 5 && num(j.doel.saldo) && ft(j.doel.foto))) return null;
  const q = {}; for (const k in j.oef || {}) if (OEF[k] && ladder(k).includes(j.oef[k].s)) q[k] = { s: j.oef[k].s, keer: +j.oef[k].keer || 0, pijn: +j.oef[k].pijn || 0, zone: VERVANG[j.oef[k].zone] ? j.oef[k].zone : '' };
  const r = LEEG(); for (const k in r) if (k in j) r[k] = j[k]; r.alarm = !!j.alarm; r.oef = q; r.live = null; r.gezien = o(j.gezien) ? j.gezien : {}; r.ok = j.ok === true; return r;
}
function importeer() {
  const i = document.createElement('input'); i.type = 'file'; i.accept = '.json,application/json'; i.id = 'impf'; i.hidden = true; document.body.append(i);
  i.onchange = async () => { let r = null; try { r = geldig(JSON.parse(await i.files[0].text())); } catch (e) { } i.remove(); if (!r) return vraag('<h2>Dit is geen back-up van Veerkracht</h2><p>Kies het bestand dat begint met veerkracht-backup.</p>', [['Oké', 'pri', null]]);
    vraag(`<h2>Back-up terugzetten?</h2><p>${r.sessies.length} sessies. Dit vervangt wat nu op deze iPad staat.</p>`, [['Terugzetten', 'pri', () => { const oud = D; D = r; if (!bewaar()) { D = oud; bewaar(); return vraag('<h2>Terugzetten is niet gelukt</h2><p>Er is te weinig opslagruimte. Je huidige gegevens zijn ongewijzigd.</p>', [['Oké', 'pri', null]]); } home(); }], ['Annuleren', '', null]]); }; i.click();
}
/* ---------- start ---------- */
document.addEventListener('visibilitychange', () => {
  if (document.hidden) { if (S && S.scherm && !S.pauze) pauze(); } else { if (wilAan) schermAan(); if (AC && AC.state !== 'running') AC.resume().catch(() => { }); if (!S && $('.home')) home(); }
});
document.addEventListener('gesturestart', e => e.preventDefault());
try { speechSynthesis.getVoices(); speechSynthesis.onvoiceschanged = () => { }; } catch (e) { }
try { navigator.storage && navigator.storage.persist && navigator.storage.persist().catch(() => { }); } catch (e) { }
/* ---------- automatisch bijwerken: nooit tijdens een sessie of terwijl ze iets invult ---------- */
let nieuweVersie = false;
const leegWelkom = () => { const n = $('#n'); return !!$('#imp') && !!n && !n.value && document.activeElement !== n; };
const rustig = () => !S && (!!$('.home') || leegWelkom()) && !$('.over') && !$('#impf');
function ververs() { if (nieuweVersie && rustig()) location.reload(); }
if ('serviceWorker' in navigator && location.protocol.startsWith('http')) {
  let had = !!navigator.serviceWorker.controller, reg;
  navigator.serviceWorker.register('sw.js', { updateViaCache: 'none' }).then(r => { reg = r; r.update().catch(() => { }); }).catch(() => { });
  navigator.serviceWorker.addEventListener('controllerchange', () => { if (had) { nieuweVersie = true; ververs(); } had = true; });
  const kijk = () => { if (reg && navigator.onLine) reg.update().catch(() => { }); };
  document.addEventListener('visibilitychange', () => { if (!document.hidden) kijk(); }); window.addEventListener('online', kijk); setInterval(kijk, 15 * 6e4);
}
home(); requestAnimationFrame(t => { vorige = t; lus(t); });

import { CONFIG, abschnittszeiten } from './config.js';
import { ladeDaten, neuesKind, alleBilder, tierNamen, waehleReise, SPEICHER_KEY } from './store.js';
import { tier, symbol, motiv, motivName, mundBild, landschaft } from './grafik.js';
import { Klang } from './audio.js';
import { putzSignal } from './signal.js';

const app = document.querySelector('#app');
const geladen = ladeDaten();
const daten = geladen.daten;
const klang = new Klang(daten.ton);
const tempo = new URLSearchParams(location.search).get('schnell') === '1' ? 10 : 1;
let kindId = daten.kinder[0].id, ansicht = 'start', lauf = null, wake = null, letzterFrame = performance.now();
let letzteZeichnung = 0, letzterZahn = -1, offlineBereit = false;
const esc = s => String(s).replace(/[&<>"']/g, c => ({ '&':'&amp;', '<':'&lt;', '>':'&gt;', '"':'&quot;', "'":'&#39;' })[c]);
const kind = () => daten.kinder.find(k => k.id === kindId) || daten.kinder[0];
const knopf = (aktion, bild, text, klasse = '', attribute = '') => `<button class="bildknopf ${klasse}" data-action="${aktion}" aria-label="${esc(text)}" ${attribute}>${bild}<span>${esc(text)}</span></button>`;
function hinweis(text) { const el = document.querySelector('#notice'); el.textContent = text; el.hidden = !text; }
function speichern() {
  if (geladen.geschuetzt) return false;
  try { localStorage.setItem(SPEICHER_KEY, JSON.stringify(daten)); return true; }
  catch { hinweis('Der Browser kann gerade nicht speichern. Bitte Daten im Elternbereich exportieren.'); return false; }
}
function kopf(titel, untertitel, zurueck = '') {
  return `<header class="kopf"><div class="marke">${symbol('brosse')}<span>KLEINE PUTZFREUNDE</span></div>${zurueck ? knopf(zurueck, symbol('zurueck'), 'Zurück', 'navknopf') : `<button class="elterntor halteknopf" data-hold="eltern" aria-label="Elternbereich: drei Sekunden gedrückt halten" style="--hold:0">${symbol('zahnrad')}<span class="halterand"></span></button>`}<h1>${titel}</h1><p>${untertitel}</p></header>`;
}
function fuss() { return `<footer><span class="statuspunkt ${offlineBereit ? 'bereit' : ''}"></span><span id="offline-status">${offlineBereit ? 'Bereit fürs Offline-Abenteuer' : 'Alles bleibt auf diesem Gerät'}</span>${tempo === 10 ? '<b class="testbadge">Schnellmodus ×10</b>' : ''}</footer>`; }
function zeigeStart() {
  ansicht = 'start';
  app.innerHTML = `${kopf('Wer putzt heute?', 'Deine Putzfreunde warten schon.')}<section class="kinder" aria-label="Kind auswählen">${daten.kinder.map((k, i) => `<button class="kindkarte" style="--kindfarbe:${k.farbe};--verzoegerung:${i * .08}s" data-action="kind" data-id="${k.id}" aria-label="${esc(k.name || tierNamen[k.tier])} auswählen"><div class="tierkreis">${tier(k.tier)}</div><span class="kindname">${esc(k.name || tierNamen[k.tier])}</span><div class="sternglas">${symbol('glas', '', Math.min(k.sterne, 10) / 10)}<span>${k.sterne} ${symbol('stern')}</span><div class="glasfuellung" style="--fuellung:${Math.min(k.sterne, 10) * 10}%"></div></div><span class="loskreis">${symbol('weiter')}</span></button>`).join('')}</section><div class="startdeko">${symbol('sonne')}<span>Ein kleines Ritual.<br>Ein strahlendes Lächeln.</span>${symbol('blume')}</div>${fuss()}`;
}
function zeigeSpiele() {
  ansicht = 'spiele'; const k = kind();
  app.innerHTML = `${kopf(`Hallo, ${esc(k.name || tierNamen[k.tier])}!`, 'Womit möchtest du heute putzen?', 'start')}<div class="profilzeile" style="--kindfarbe:${k.farbe}">${tier(k.tier)}<span>${symbol('stern')} ${k.sterne}</span><span>${k.dauer_s} Sekunden</span></div><section class="spiele" aria-label="Spiel auswählen">${knopf('spiel-a', tier(k.tier, { putzt:true, abschnitt:CONFIG.abschnitte[0] }), 'Putz-Freund', 'spielkarte freund', 'data-spiel="a"')}${knopf('spiel-b', tier('sonne', { schlafend:true }), 'Glitzerzähne', 'spielkarte glitzer', 'data-spiel="b"')}${knopf('spiel-c', motiv('rakete'), 'Putz-Reise', 'spielkarte reise', 'data-spiel="c"')}</section><div class="menue-unten">${knopf('album', symbol('album'), 'Mein Album', 'albumknopf')}${knopf('ton', symbol(daten.ton ? 'ton' : 'stumm'), daten.ton ? 'Ton an' : 'Ton aus', 'tonknopf')}</div>${fuss()}`;
}
function zeigeAlbum() {
  ansicht = 'album'; const k = kind();
  const rest = 10 - k.album.length % 10;
  app.innerHTML = `${kopf('Dein Bilderalbum', `${k.album.length} von ${alleBilder.length} kleinen Entdeckungen`, 'spiele')}<p class="albuminfo">${Math.floor(k.album.length / 10) > k.ueberraschungen ? 'Die nächste Putz-Reise ist eine Überraschung!' : `Noch ${rest} neue Bilder bis zur nächsten Überraschungsreise.`}</p><section class="albumraster" aria-label="Sammelbilder">${alleBilder.map(b => { const da = k.album.includes(b.id); return `<figure class="sammelkarte ${da ? 'gesammelt' : 'fehlt'}" aria-label="${da ? esc(motivName(b.motiv)) : 'Noch nicht entdeckt'}">${motiv(b.motiv)}<figcaption>${da ? esc(motivName(b.motiv)) : '· · ·'}</figcaption></figure>`; }).join('')}</section>${fuss()}`;
}
function zeigeEltern() {
  ansicht = 'eltern';
  app.innerHTML = `${kopf('Für die Großen', 'Einstellungen bleiben auf diesem Gerät.', 'start')}<section class="elternbereich"><p class="elternnotiz">Bitte gemeinsam putzen und als Elternteil nachputzen. Die Spiele geben eine zeitliche Orientierung.</p>${daten.kinder.map(k => `<fieldset data-kind="${k.id}"><legend>${tier(k.tier)} ${esc(k.name || tierNamen[k.tier])}</legend><label>Name (freiwillig)<input data-feld="name" value="${esc(k.name)}" maxlength="30" autocomplete="off" placeholder="Tierbild genügt"></label><p class="feldtitel">Putzfreund</p><div class="tierwahl">${CONFIG.tiere.map(t => knopf('tierwahl', tier(t), tierNamen[t], k.tier === t ? 'ausgewaehlt' : '', `data-tier="${t}" aria-pressed="${k.tier === t}"`)).join('')}</div><p class="feldtitel">Lieblingsfarbe</p><div class="farbwahl">${CONFIG.farben.map((f, i) => knopf('farbe', `<span class="farbpunkt" style="background:${f}">${k.farbe === f ? '✓' : ''}</span>`, `Farbe ${i + 1}`, '', `data-farbe="${f}" aria-pressed="${k.farbe === f}"`)).join('')}</div><label>Dauer<select data-feld="dauer_s"><option value="${CONFIG.dauer_s}" ${k.dauer_s === CONFIG.dauer_s ? 'selected' : ''}>${CONFIG.dauer_s} Sekunden</option><option value="${CONFIG.kurz_s}" ${k.dauer_s === CONFIG.kurz_s ? 'selected' : ''}>${CONFIG.kurz_s} Sekunden · kurz</option></select></label><div class="elternaktionen">${knopf('reset', symbol('stern'), 'Sterne & Album zurücksetzen')}${knopf('entfernen', symbol('hase'), 'Kind entfernen', '', daten.kinder.length === 1 ? 'disabled' : '')}</div></fieldset>`).join('')}<div class="elternaktionen">${knopf('hinzufuegen', symbol('plus'), 'Kind hinzufügen')}${knopf('ton', symbol(daten.ton ? 'ton' : 'stumm'), daten.ton ? 'Ton an' : 'Ton aus')}${knopf('export', symbol('album'), 'Daten exportieren')}</div><p class="elternnotiz">Die Zahnrad-Taste öffnet sich nach 3 Sekunden. Im Spiel führt die Haustaste nach 2 Sekunden zurück. Bei Bildschirmwechsel pausiert das Spiel automatisch. Sprache nur mit einer lokalen deutschen Stimme.</p></section>${fuss()}`;
}
async function wachHalten() {
  if (!lauf || putzSignal.pause || document.hidden || wake || !navigator.wakeLock) return;
  try {
    const lock = await navigator.wakeLock.request('screen');
    if (!lauf || putzSignal.pause || document.hidden) { await lock.release(); return; }
    wake = lock; lock.addEventListener('release', () => { if (wake === lock) wake = null; });
  } catch { /* Bildschirm-Wachhalten ist optional. */ }
}
function wachFreigeben() { const lock = wake; wake = null; if (lock) lock.release().catch(() => {}); }
function starteSpiel(spiel) {
  const k = kind(), start = new Date().toISOString();
  const eintrag = { kind_id:k.id, spiel, start, dauer_s:0, abgeschlossen:false, pausen_s:0, sammelbild_id:null };
  daten.verlauf.push(eintrag); speichern();
  lauf = { spiel, kind:k, start, eintrag, elapsed:0, pausen:0, zeiten:abschnittszeiten(k.dauer_s), index:0, fortschritte:{}, reise:spiel === 'c' ? waehleReise(k) : null };
  putzSignal.pause = false; letzterFrame = performance.now(); letzterZahn = -1; letzteZeichnung = 0;
  ansicht = 'spiel';
  app.innerHTML = `<section class="spielschirm" style="--abschnitt:${CONFIG.abschnitte[0].farbe}"><div class="spielkopf"><div class="punkte" aria-label="Putzfortschritt">${CONFIG.abschnitte.map((a, i) => `<span class="punkt" data-punkt="${i}" style="--punktfarbe:${a.farbe}">${symbol(a.symbol)}</span>`).join('')}</div><span id="restzeit" class="restzeit"></span></div><div class="buehne" id="buehne"></div><div class="bereichband" id="bereichband"></div><div class="spielsteuerung">${knopf('pause', symbol('pause'), 'Pause', 'pauseknopf', 'aria-pressed="false"')}${knopf('ton', symbol(daten.ton ? 'ton' : 'stumm'), daten.ton ? 'Ton an' : 'Ton aus', 'tonknopf')}<button class="bildknopf halteknopf heimknopf" data-hold="menue" aria-label="Zum Menü: zwei Sekunden gedrückt halten" style="--hold:0">${symbol('heim')}<span>Gedrückt halten</span><span class="halterand"></span></button></div><p class="spielhinweis" id="spielhinweis">Immer schön zusammen putzen.</p></section>`;
  zeichneAbschnitt(); klang.starten().then(() => { if (lauf && !putzSignal.pause) klang.abschnitt(CONFIG.abschnitte[lauf.index], spiel === 'c'); }); wachHalten();
}
function zeichneAbschnitt() {
  if (!lauf) return;
  const a = CONFIG.abschnitte[lauf.index], k = lauf.kind, buehne = document.querySelector('#buehne');
  document.querySelector('.spielschirm').style.setProperty('--abschnitt', a.farbe);
  document.querySelectorAll('[data-punkt]').forEach((p, i) => { p.classList.toggle('aktuell', i === lauf.index); p.classList.toggle('erledigt', i < lauf.index); });
  document.querySelector('#bereichband').innerHTML = `<div class="bereichsymbol">${symbol(a.symbol)}</div>${mundBild(a)}<div class="bereichtext"><strong>${esc(a.bereich)}</strong><span>Jetzt die ${esc(a.wort)} Zähne!</span></div>`;
  if (lauf.spiel === 'a') buehne.innerHTML = `<div class="freundfigur">${tier(k.tier, { abschnitt:a, putzt:true })}<span class="zeigesymbol" style="color:${a.farbe}">${symbol(a.symbol)}</span></div><div class="bodenfleck"></div>`;
  if (lauf.spiel === 'b') buehne.innerHTML = `<div class="freundfigur">${tier('sonne', { abschnitt:a, fortschritte:lauf.fortschritte, schlafend:true, putzt:true })}<span class="zeigesymbol" style="color:${a.farbe}">${symbol(a.symbol)}</span></div><div class="funkenspuren">${symbol('funke')}${symbol('funke')}</div>`;
  if (lauf.spiel === 'c') {
    const w = lauf.reise.welt, m = w.motive[lauf.index % w.motive.length];
    buehne.innerHTML = `<div class="reisewelt" style="background:${w.himmel}"><span class="weltname">${esc(w.name)}</span><div class="panorama">${landschaft(w)}${landschaft(w)}</div><div class="reisegast">${motiv(m)}<span class="hallo">Hallo!</span><div class="winkhand">${symbol('main')}</div></div><div class="reisefreund">${tier(k.tier, { abschnitt:a, putzt:true })}</div></div>`;
  }
}
function schreibeVerlauf() {
  if (!lauf) return;
  lauf.eintrag.dauer_s = Math.round(lauf.elapsed * 10) / 10;
  lauf.eintrag.pausen_s = Math.round(lauf.pausen * 10) / 10;
  speichern();
}
function pauseSetzen(pause) {
  if (!lauf) return;
  aktualisiere(performance.now());
  if (!lauf) return;
  putzSignal.pause = pause;
  document.querySelector('#restzeit').textContent = `${Math.ceil(lauf.kind.dauer_s - lauf.elapsed)} s`;
  if (pause) { klang.stoppen(); wachFreigeben(); } else { klang.starten().then(() => { if (lauf && !putzSignal.pause) klang.abschnitt(CONFIG.abschnitte[lauf.index]); }); wachHalten(); }
  aktualisierePause(); schreibeVerlauf();
}
function aktualisierePause() {
  if (!lauf) return;
  const aktiv = putzSignal.aktiv();
  document.querySelector('.spielschirm').classList.toggle('pausiert', !aktiv);
  const b = document.querySelector('[data-action="pause"]');
  b.innerHTML = `${symbol(putzSignal.pause ? 'weiter' : 'pause')}<span>${putzSignal.pause ? 'Weiter' : 'Pause'}</span>`;
  b.setAttribute('aria-label', putzSignal.pause ? 'Weiter' : 'Pause'); b.setAttribute('aria-pressed', String(putzSignal.pause));
  document.querySelector('#spielhinweis').textContent = !aktiv ? (putzSignal.pause ? 'Kleine Pause. Bereit? Drücke auf Weiter.' : 'Der Putzfreund wartet auf dein Putzsignal.') : 'Immer schön zusammen putzen.';
}
function aktualisiere(jetzt) {
  const dt = Math.max(0, (jetzt - letzterFrame) / 1000); letzterFrame = jetzt;
  if (!lauf) return;
  if (putzSignal.aktiv() && !document.hidden) lauf.elapsed = Math.min(lauf.kind.dauer_s, lauf.elapsed + dt * tempo);
  else lauf.pausen += dt;
  let grenze = 0, index = lauf.zeiten.length - 1;
  lauf.zeiten.forEach((zeit, i) => {
    lauf.fortschritte[CONFIG.abschnitte[i].id] = Math.min(1, Math.max(0, (lauf.elapsed - grenze) / zeit));
    if (lauf.elapsed >= grenze && lauf.elapsed < grenze + zeit) index = i;
    grenze += zeit;
  });
  if (lauf.elapsed >= lauf.kind.dauer_s) { beenden(true); return; }
  if (index !== lauf.index) { lauf.index = index; letzterZahn = -1; zeichneAbschnitt(); klang.abschnitt(CONFIG.abschnitte[index], lauf.spiel === 'c'); schreibeVerlauf(); }
  if (jetzt - letzteZeichnung > 100) {
    letzteZeichnung = jetzt;
    const a = CONFIG.abschnitte[index], p = lauf.fortschritte[a.id];
    document.querySelector('#restzeit').textContent = `${Math.ceil(lauf.kind.dauer_s - lauf.elapsed)} s`;
    document.querySelector(`[data-punkt="${index}"]`).style.setProperty('--fortschritt', `${p * 100}%`);
    const zahn = Math.floor(p * 6);
    if (lauf.spiel === 'b' && zahn !== letzterZahn) { if (zahn > 0) klang.glocke(); letzterZahn = zahn; zeichneAbschnitt(); }
    aktualisierePause();
  }
}
function rahmen(jetzt) { aktualisiere(jetzt); requestAnimationFrame(rahmen); }
function beenden(abgeschlossen) {
  if (!lauf) return;
  const l = lauf; schreibeVerlauf(); lauf = null; putzSignal.pause = false; wachFreigeben(); klang.stoppen();
  if (!abgeschlossen) { speichern(); zeigeSpiele(); return; }
  l.eintrag.abgeschlossen = true; l.eintrag.dauer_s = l.kind.dauer_s; l.kind.sterne++;
  if (l.reise) {
    const id = l.reise.bild.id; l.eintrag.sammelbild_id = id;
    if (!l.kind.album.includes(id)) l.kind.album.push(id);
    if (l.reise.ueberraschung) l.kind.ueberraschungen++;
  }
  speichern(); klang.fanfare(); ansicht = 'belohnung';
  const alleFertig = Object.fromEntries(CONFIG.abschnitte.map(a => [a.id, 1]));
  app.innerHTML = `<section class="belohnung"><div class="konfetti">${Array.from({ length:22 }, (_, i) => `<i style="--i:${i};--farbe:${CONFIG.farben[i % CONFIG.farben.length]}"></i>`).join('')}</div><div class="gewinnstern">${symbol('stern')}</div><h1>So schön geputzt!</h1><p>Ein neuer Stern für dich.</p><div class="strahlefreund">${tier(l.spiel === 'b' ? 'sonne' : l.kind.tier, { fertig:true, schlafend:l.spiel === 'b', fortschritte:alleFertig })}</div>${l.reise ? `<div class="neuesbild">${motiv(l.reise.bild.motiv)}<span>Dein Sammelbild<br><strong>${esc(motivName(l.reise.bild.motiv))}</strong></span></div>` : ''}${knopf('abklatschen', symbol('main'), 'Abklatschen!', 'abklatschen')}<span class="sternsumme">${symbol('stern')} ${l.kind.sterne}</span></section>`;
}
function tonWechseln() {
  daten.ton = !daten.ton; klang.aktiv = daten.ton; speichern();
  if (!daten.ton) klang.stoppen(); else klang.starten();
  if (ansicht === 'spiel') { const b = document.querySelector('[data-action="ton"]'); b.innerHTML = `${symbol(daten.ton ? 'ton' : 'stumm')}<span>${daten.ton ? 'Ton an' : 'Ton aus'}</span>`; b.setAttribute('aria-label', daten.ton ? 'Ton an' : 'Ton aus'); }
  else if (ansicht === 'eltern') zeigeEltern(); else zeigeSpiele();
}
app.addEventListener('click', e => {
  const b = e.target.closest('[data-action]'); if (!b || b.disabled) return;
  const aktion = b.dataset.action;
  if (aktion === 'kind') { kindId = b.dataset.id; klang.starten(); zeigeSpiele(); }
  else if (aktion.startsWith('spiel-')) starteSpiel(b.dataset.spiel);
  else if (aktion === 'start') { klang.stoppen(); zeigeStart(); }
  else if (aktion === 'spiele' || aktion === 'abklatschen') { klang.stoppen(); zeigeSpiele(); }
  else if (aktion === 'album') zeigeAlbum();
  else if (aktion === 'ton') tonWechseln();
  else if (aktion === 'pause') pauseSetzen(!putzSignal.pause);
  else if (aktion === 'export') {
    let raw = JSON.stringify(daten, null, 2);
    if (geladen.geschuetzt) { try { raw = localStorage.getItem(SPEICHER_KEY) || raw; } catch { /* Bei gesperrtem Speicher die aktuelle Sitzung exportieren. */ } }
    const url = URL.createObjectURL(new Blob([raw || JSON.stringify(daten)], { type:'application/json' }));
    const a = document.createElement('a'); a.href = url; a.download = `putzfreunde-${new Date().toISOString().slice(0, 10)}.json`; a.click(); setTimeout(() => URL.revokeObjectURL(url), 1000);
  } else if (aktion === 'hinzufuegen') { daten.kinder.push(neuesKind(CONFIG.tiere[daten.kinder.length % CONFIG.tiere.length], CONFIG.farben[daten.kinder.length % CONFIG.farben.length])); speichern(); zeigeEltern(); }
  else {
    const k = daten.kinder.find(k => k.id === b.closest('[data-kind]')?.dataset.kind); if (!k) return;
    if (aktion === 'tierwahl') k.tier = b.dataset.tier;
    else if (aktion === 'farbe') k.farbe = b.dataset.farbe;
    else if (aktion === 'reset') { if (!confirm('Sterne und Album dieses Kindes wirklich zurücksetzen? Der Verlauf bleibt für den Export erhalten.')) return; k.sterne = 0; k.album = []; k.ueberraschungen = 0; }
    else if (aktion === 'entfernen') { if (daten.kinder.length <= 1 || !confirm('Dieses Kinderprofil wirklich entfernen? Der bisherige Verlauf bleibt mit seiner Kind-ID im Export erhalten.')) return; daten.kinder = daten.kinder.filter(c => c.id !== k.id); }
    speichern(); zeigeEltern();
  }
});
app.addEventListener('change', e => {
  const feld = e.target.dataset.feld; if (!feld) return;
  const k = daten.kinder.find(k => k.id === e.target.closest('[data-kind]')?.dataset.kind); if (!k) return;
  k[feld] = feld === 'dauer_s' ? Number(e.target.value) : e.target.value.trim().slice(0, 30); speichern();
});

// Halten statt Tippen: echte Sekunden, auch im Schnellmodus; Ring zeigt Fortschritt.
let halten = null;
function abbrechenHalten() { if (halten) { cancelAnimationFrame(halten.frame); halten.knopf.style.setProperty('--hold', 0); halten = null; } }
function beginneHalten(b, pointerId) {
  if (halten) return;
  const dauer = b.dataset.hold === 'eltern' ? 3000 : 2000;
  halten = { knopf:b, start:performance.now(), frame:0, pointerId };
  const tick = jetzt => {
    if (!halten || !b.isConnected) { abbrechenHalten(); return; }
    const p = Math.min(1, (jetzt - halten.start) / dauer); b.style.setProperty('--hold', p);
    if (p >= 1) { abbrechenHalten(); if (b.dataset.hold === 'eltern') zeigeEltern(); else beenden(false); }
    else halten.frame = requestAnimationFrame(tick);
  };
  halten.frame = requestAnimationFrame(tick);
}
app.addEventListener('pointerdown', e => { const b = e.target.closest('[data-hold]'); if (!b || e.button !== 0) return; e.preventDefault(); b.setPointerCapture(e.pointerId); beginneHalten(b, e.pointerId); });
app.addEventListener('pointermove', e => { if (!halten || e.pointerId !== halten.pointerId) return; const r = halten.knopf.getBoundingClientRect(); if (e.clientX < r.left || e.clientX > r.right || e.clientY < r.top || e.clientY > r.bottom) abbrechenHalten(); });
['pointerup','pointercancel','lostpointercapture'].forEach(ev => app.addEventListener(ev, abbrechenHalten));
app.addEventListener('keydown', e => { const b = e.target.closest('[data-hold]'); if (b && [' ', 'Enter'].includes(e.key)) { e.preventDefault(); if (!e.repeat) beginneHalten(b); } });
app.addEventListener('keyup', abbrechenHalten);
window.addEventListener('blur', abbrechenHalten);
document.addEventListener('visibilitychange', () => { if (document.hidden) { abbrechenHalten(); if (lauf) pauseSetzen(true); } else { aktualisiere(performance.now()); } });
window.addEventListener('pagehide', () => { if (lauf) { aktualisiere(performance.now()); schreibeVerlauf(); } klang.stoppen(); wachFreigeben(); });
if ('serviceWorker' in navigator) {
  navigator.serviceWorker.register('./sw.js').then(() => navigator.serviceWorker.ready).then(() => {
    offlineBereit = true; const el = document.querySelector('#offline-status'); if (el) { el.textContent = 'Bereit fürs Offline-Abenteuer'; el.previousElementSibling?.classList.add('bereit'); }
  }).catch(() => hinweis('Offline-Speicher noch nicht bereit. Bitte die App über eine sichere Verbindung oder lokal öffnen und erneut laden.'));
}
zeigeStart(); if (geladen.fehler) hinweis(geladen.fehler); requestAnimationFrame(rahmen);

import { CONFIG } from './config.js';
const svg = (inhalt, klasse = '', box = '0 0 320 320') => `<svg viewBox="${box}" class="${klasse}" aria-hidden="true" focusable="false">${inhalt}</svg>`;
const augen = (y = 133) => `<g fill="#354d55"><ellipse cx="119" cy="${y}" rx="6" ry="8"/><ellipse cx="201" cy="${y}" rx="6" ry="8"/></g><g fill="#fff"><circle cx="117" cy="${y - 3}" r="2"/><circle cx="199" cy="${y - 3}" r="2"/></g><g fill="#efa3a4" opacity=".65"><ellipse cx="99" cy="${y + 20}" rx="15" ry="8"/><ellipse cx="221" cy="${y + 20}" rx="15" ry="8"/></g>`;
export function symbol(name, klasse = '', fuellung = .5) {
  const formen = {
    sonne: '<g stroke="currentColor" stroke-width="12" stroke-linecap="round"><path d="M160 35v25m0 200v25M35 160h25m200 0h25M71 71l18 18m142 142 18 18M71 249l18-18M231 89l18-18"/></g><circle cx="160" cy="160" r="68" fill="currentColor"/><path d="M132 168q28 30 56 0" fill="none" stroke="#fff" stroke-width="9" stroke-linecap="round"/>',
    blume: '<g fill="currentColor"><ellipse cx="160" cy="90" rx="43" ry="57"/><ellipse cx="226" cy="139" rx="57" ry="43" transform="rotate(-20 226 139)"/><ellipse cx="202" cy="215" rx="43" ry="57" transform="rotate(-35 202 215)"/><ellipse cx="118" cy="215" rx="43" ry="57" transform="rotate(35 118 215)"/><ellipse cx="94" cy="139" rx="57" ry="43" transform="rotate(20 94 139)"/></g><circle cx="160" cy="157" r="40" fill="#fff5cf"/>',
    wolke: '<path d="M77 235a55 55 0 0 1-5-110 74 74 0 0 1 143-10 61 61 0 0 1 28 120Z" fill="currentColor"/><path d="M128 185q32 26 64 0" fill="none" stroke="#fff" stroke-width="10" stroke-linecap="round"/>',
    blatt: '<path d="M63 247C28 95 162 38 263 61c5 139-61 229-200 186Z" fill="currentColor"/><path d="m66 248 139-136m-94 93-6-63m49 20 49 3" stroke="#fff" fill="none" stroke-width="9" stroke-linecap="round"/>',
    stern: '<path d="m160 30 40 82 91 13-66 64 16 91-81-43-81 43 16-91-66-64 91-13Z" fill="currentColor"/>',
    herz: '<path d="M160 268C-55 139 59-18 160 92 261-18 375 139 160 268Z" fill="currentColor"/>',
    pause: '<g fill="currentColor"><rect x="88" y="55" width="49" height="210" rx="18"/><rect x="183" y="55" width="49" height="210" rx="18"/></g>',
    weiter: '<path d="m100 50 155 93q23 17 0 34l-155 93q-23 13-23-17V67q0-30 23-17" fill="currentColor"/>',
    ton: '<path d="M45 125h53l65-58v186l-65-58H45Z" fill="currentColor"/><g stroke="currentColor" stroke-width="17" fill="none" stroke-linecap="round"><path d="M210 112q45 48 0 96m35-135q78 87 0 174"/></g>',
    stumm: '<path d="M35 125h53l65-58v186l-65-58H35Z" fill="currentColor"/><path d="m205 112 75 96m0-96-75 96" stroke="currentColor" stroke-width="20" stroke-linecap="round"/>',
    heim: '<path d="m40 150 120-100 120 100M80 125v140h160V125" fill="none" stroke="currentColor" stroke-width="23" stroke-linejoin="round" stroke-linecap="round"/><path d="M139 266v-78h42v78" fill="currentColor"/>',
    zurueck: '<path d="m145 70-95 90 95 90M65 160h205" fill="none" stroke="currentColor" stroke-width="22" stroke-linecap="round" stroke-linejoin="round"/>',
    zahnrad: '<path d="m132 34 56 0 10 35 29 16 35-10 28 49-26 26v33l26 26-28 49-35-10-29 16-10 35h-56l-10-35-29-16-35 10-28-49 26-26v-33l-26-26 28-49 35 10 29-16Z" fill="currentColor"/><circle cx="160" cy="166" r="46" fill="#fff"/>',
    album: '<rect x="52" y="38" width="218" height="246" rx="25" fill="#b59ae0"/><path d="M88 38v246" stroke="#9276bf" stroke-width="13"/><rect x="119" y="79" width="112" height="127" rx="15" fill="#fff5d9"/><path d="m175 103 15 31 34 5-25 24 6 34-30-16-31 16 6-34-25-24 35-5Z" fill="#edbd57"/>',
    main: '<path d="M100 170V97q0-25 22-25t22 25v49-87q0-25 22-25t22 25v85-69q0-25 22-25t22 25v89-42q0-25 22-25t22 25v111q-4 65-79 65h-31q-44 0-65-40l-41-65q-15-26 7-37t34 14l18 24" fill="#f7c49b" stroke="#d99669" stroke-width="6" stroke-linejoin="round"/>',
    plus: '<path d="M160 60v200M60 160h200" stroke="currentColor" stroke-width="26" stroke-linecap="round"/>',
    brosse: '<rect x="61" y="161" width="196" height="32" rx="16" fill="#77bcac"/><rect x="57" y="136" width="80" height="54" rx="14" fill="#fff" stroke="#77bcac" stroke-width="6"/><path d="M71 136v-25m16 25v-25m16 25v-25m16 25v-25" stroke="#b9dcd5" stroke-width="9" stroke-linecap="round"/>',
    funke: '<path d="m160 30 29 101 101 29-101 29-29 101-29-101L30 160l101-29Z" fill="currentColor"/>',
    glas: `<path d="M96 49h128v29q33 17 33 50v119q0 27-28 27H91q-28 0-28-27V128q0-33 33-50Z" fill="#fff" stroke="#aacbc5" stroke-width="9"/><rect x="76" y="${262-132*fuellung}" width="168" height="${132*fuellung}" rx="13" fill="#ffe4a0"/><path d="m160 126 14 28 31 5-22 22 5 31-28-15-28 15 5-31-22-22 31-5Z" fill="#e8b74e"/><rect x="94" y="34" width="132" height="23" rx="9" fill="#77bcac"/>`,
  };
  return svg(formen[name] || formen.stern, `icon ${klasse}`);
}

// Jede Zahnreihe besitzt drei sichtbare Flächen, fest an die Abschnitts-ID gebunden.
export function mund(abschnitt = null, fortschritte = {}, schlafend = false) {
  let z = '<rect x="63" y="168" width="194" height="101" rx="40" fill="#8d656e"/><path d="M104 251q56-28 112 0" fill="#ecb4bd"/>';
  for (let reihe = 0; reihe < 2; reihe++) {
    const y = reihe ? 222 : 178;
    for (let i = 0; i < 6; i++) {
      const x = 76 + i * 28;
      z += `<rect x="${x}" y="${y}" width="27" height="35" rx="8" fill="${schlafend ? '#b9c3cd' : '#fffdf5'}"/>`;
      ['kau', 'aussen', 'innen'].forEach((flaeche, f) => {
        const id = `${flaeche}-${reihe ? 'unten' : 'oben'}`;
        const a = CONFIG.abschnitte.find(a => a.id === id);
        if (!a) return;
        const wach = (fortschritte[id] || 0) >= (i + 1) / 6;
        const aktiv = abschnitt?.id === id;
        const sy = y + (reihe ? 2 - f : f) * 10 + 2;
        if (schlafend) z += `<rect x="${x + 2}" y="${sy}" width="23" height="10" rx="3" fill="${wach ? '#fffdf5' : '#aebbc6'}"/>`;
        if (aktiv) z += `<rect x="${x + 1}" y="${sy - 1}" width="25" height="11" rx="3" fill="${a.farbe}" opacity=".7" stroke="${a.farbe}" stroke-width="2"/>`;
        if (schlafend && wach) z += `<path d="m${x + 19} ${sy + 1} 1.5 3 3 1.5-3 1.5-1.5 3-1.5-3-3-1.5 3-1.5Z" fill="#e6ba58"/>`;
      });
      if (schlafend) {
        const fertig = ['kau', 'aussen', 'innen'].every(f => (fortschritte[`${f}-${reihe ? 'unten' : 'oben'}`] || 0) >= (i + 1) / 6);
        const etwas = ['kau', 'aussen', 'innen'].some(f => (fortschritte[`${f}-${reihe ? 'unten' : 'oben'}`] || 0) >= (i + 1) / 6);
        z += `<g class="${fertig ? 'singzahn' : ''}" style="--versatz:${i * 0.08}s">${etwas ? `<circle cx="${x + 9}" cy="${y + 15}" r="1.7" fill="#354d55"/><circle cx="${x + 18}" cy="${y + 15}" r="1.7" fill="#354d55"/><path d="m${x + 9} ${y + 22}q5 6 10 0" fill="none" stroke="#354d55" stroke-width="1.5"/>` : `<path d="m${x + 5} ${y + 15}q4 4 8 0m3 0q4 4 8 0" fill="none" stroke="#687c8b" stroke-width="2"/>`}</g>`;
      }
    }
  }
  return z;
}
export function tier(name = 'baer', optionen = {}) {
  const { abschnitt, fortschritte, putzt, schlafend, fertig, klasse = '' } = optionen;
  const farbe = { baer: '#cfa779', hase: '#e4d5c8', fuchs: '#e6a06b', katze: '#dbb7a5', pinguin: '#6c8c9e', elefant: '#b5b4d4', sonne: '#f6d778' }[name] || '#cfa779';
  let o = '';
  if (name === 'hase') o += '<g fill="#e4d5c8"><ellipse cx="109" cy="67" rx="29" ry="65" transform="rotate(-10 109 67)"/><ellipse cx="211" cy="67" rx="29" ry="65" transform="rotate(10 211 67)"/></g><g fill="#edb9bb"><ellipse cx="109" cy="61" rx="12" ry="42"/><ellipse cx="211" cy="61" rx="12" ry="42"/></g>';
  else if (['fuchs', 'katze'].includes(name)) o += `<path d="m64 130 4-105 85 63m103 42-4-105-85 63" fill="${farbe}"/><path d="m82 86 1-34 33 26m122 8-1-34-33 26" fill="#f5c3bc"/>`;
  else if (name === 'elefant') o += `<g fill="${farbe}"><ellipse cx="63" cy="164" rx="58" ry="87"/><ellipse cx="257" cy="164" rx="58" ry="87"/></g><g fill="#d8c7db"><ellipse cx="63" cy="164" rx="35" ry="59"/><ellipse cx="257" cy="164" rx="35" ry="59"/></g>`;
  else if (name === 'baer') o += '<g fill="#cfa779"><circle cx="79" cy="69" r="44"/><circle cx="241" cy="69" r="44"/></g><g fill="#efd0b7"><circle cx="79" cy="69" r="25"/><circle cx="241" cy="69" r="25"/></g>';
  else if (name === 'sonne') o += '<g stroke="#f6d778" stroke-width="15" stroke-linecap="round"><path d="M160 12v20M39 58l16 16m210 0 16-16M12 165h20m256 0h20M41 271l16-16m206 0 16 16"/></g>';
  o += `<ellipse cx="160" cy="171" rx="120" ry="131" fill="${farbe}"/>`;
  if (['pinguin', 'fuchs', 'katze'].includes(name)) o += '<path d="M67 144q38-60 93-6 55-54 93 6v40q-5 107-93 107T67 184Z" fill="#fff5e4"/>';
  o += augen();
  if (name === 'pinguin') o += '<path d="m146 153 14 19 14-19Z" fill="#efb763"/>';
  else o += '<path d="M147 153q13-11 26 0l-13 11Z" fill="#705f61"/>';
  o += mund(abschnitt, fortschritte, schlafend);
  if (name === 'elefant') o += '<path d="M153 151q-14 41 4 45 14 0 11-18" fill="none" stroke="#a29fc6" stroke-width="17" stroke-linecap="round"/>';
  if (name === 'katze') o += '<path d="m66 158-33-6m33 21-33 6m221-21 33-6m-33 21 33 6" stroke="#aa8977" stroke-width="4" stroke-linecap="round"/>';
  if (schlafend && !fertig) o += '<text x="256" y="210" fill="#8ba0ac" font-size="18" font-family="sans-serif" class="zzz">z z z</text>';
  if (putzt) {
    const bas = abschnitt?.id.endsWith('unten');
    const surface = abschnitt?.id.startsWith('innen') ? 22 : abschnitt?.id.startsWith('aussen') ? 11 : 0;
    const y = (bas ? 250 - surface : 182 + surface);
    o += `<g transform="translate(140 ${y})"><g class="brosse ${abschnitt?.bewegung || ''}"><rect x="0" y="-4" width="150" height="14" rx="7" fill="#63aa9c"/><rect x="-22" y="-15" width="61" height="21" rx="7" fill="#fff" stroke="#63aa9c" stroke-width="3"/><path d="M-13-15v-9M0-15v-9m13 9v-9m13 9v-9" stroke="#c0ded7" stroke-width="5" stroke-linecap="round"/><ellipse cx="107" cy="7" rx="21" ry="17" fill="${farbe}"/></g></g>`;
  }
  if (fertig) o += '<g fill="#e9b94f" class="glitzer"><path d="m48 103 4 13 13 4-13 4-4 13-4-13-13-4 13-4Zm222 128 4 13 13 4-13 4-4 13-4-13-13-4 13-4ZM276 63l4 13 13 4-13 4-4 13-4-13-13-4 13-4Z"/></g>';
  return svg(o, `tier ${klasse}`);
}

const motiveNamen = { kuh:'Kuh', schaf:'Schaf', huhn:'Huhn', ente:'Ente', pferd:'Pferd', traktor:'Traktor', wal:'Wal', fisch:'Fisch', krabbe:'Krabbe', schildkroete:'Schildkröte', seestern:'Seestern', boot:'Boot', fuchs:'Fuchs', hase:'Hase', igel:'Igel', eule:'Eule', reh:'Reh', baer:'Bär', rakete:'Rakete', mond:'Mond', planet:'Planet', komet:'Komet', sternmobil:'Sternmobil', satellit:'Satellit' };
export const motivName = id => motiveNamen[id] || id;
export function motiv(name, klasse = '') {
  if (CONFIG.tiere.includes(name)) return tier(name, { klasse });
  const shapes = {
    kuh: '<path d="m90 90-30-35 9 63m161-28 30-35-9 63" fill="#ddbc86"/><rect x="65" y="74" width="190" height="185" rx="74" fill="#fff8e9"/><path d="M75 112q24-43 65-26v58q-45 42-65-32m170 46q-38-30-52 8t36 47" fill="#87999c"/><ellipse cx="160" cy="219" rx="69" ry="40" fill="#edb9bd"/>',
    schaf: '<g fill="#fffdf3" stroke="#e5dfcd" stroke-width="3"><circle cx="110" cy="110" r="49"/><circle cx="169" cy="89" r="49"/><circle cx="222" cy="123" r="49"/><circle cx="231" cy="183" r="49"/><circle cx="202" cy="226" r="49"/><circle cx="132" cy="232" r="49"/><circle cx="85" cy="181" r="49"/></g><ellipse cx="160" cy="170" rx="64" ry="81" fill="#aaa5ad"/>',
    huhn: '<path d="M140 84q-36-58 2-54 11-36 31-9 39-12 23 58" fill="#e9988e"/><ellipse cx="160" cy="175" rx="99" ry="108" fill="#fff5dd"/><path d="m144 176 16 23 16-23" fill="#edb75b"/>',
    ente: '<ellipse cx="160" cy="180" rx="101" ry="94" fill="#f4d979"/><ellipse cx="160" cy="190" rx="47" ry="19" fill="#e9a666"/><path d="M132 89q-28-46 11-48l17 41" fill="#f4d979"/>',
    pferd: '<path d="M86 116 73 36l54 54m107 26 13-80-54 54" fill="#c69b78"/><ellipse cx="160" cy="178" rx="89" ry="108" fill="#c69b78"/><path d="M128 78q20-58 65-35l-13 69-20-24-20 24Z" fill="#8b7265"/><ellipse cx="160" cy="233" rx="66" ry="38" fill="#ebc6a6"/>',
    traktor: '<circle cx="107" cy="237" r="48" fill="#779494"/><circle cx="241" cy="246" r="34" fill="#779494"/><g fill="#f7e2a3"><circle cx="107" cy="237" r="26"/><circle cx="241" cy="246" r="18"/></g><path d="M57 211V98h111v62h104v63H158" fill="#88c499"/><rect x="77" y="113" width="68" height="61" rx="10" fill="#e3f5fc"/><path d="M231 160v-37" stroke="#779494" stroke-width="13"/>',
    wal: '<path d="M250 179q32 11 41-25 16 52-33 70-90 100-178 29C-11 166 91 66 183 112q51 20 67 67" fill="#86c6d5"/><path d="M104 226q49-13 58 27" fill="#d5f2ed"/><path d="M150 86q-26-42-42-14m42 14q17-51 40-20" fill="none" stroke="#a2d9e3" stroke-width="9" stroke-linecap="round"/>',
    fisch: '<path d="m231 154 59-48v125l-59-43" fill="#eab86b"/><ellipse cx="149" cy="170" rx="106" ry="76" fill="#f3c779"/><path d="M134 150q59-60 51 34" fill="#eba773"/>',
    krabbe: '<g stroke="#ed9b8b" stroke-width="17" fill="none" stroke-linecap="round"><path d="m92 180-47 37m52-13-36 45m170-69 47 37m-52-13 36 45M91 154 48 98m181 56 43-56"/></g><g fill="#ed9b8b"><ellipse cx="160" cy="187" rx="85" ry="64"/><path d="M46 109Q-2 83 42 52l10 27 26-14q22 47-32 44m228 0q48-26 4-57l-10 27-26-14q-22 47 32 44"/></g>',
    schildkroete: '<g fill="#a2c6a1"><ellipse cx="160" cy="237" rx="44" ry="46"/><ellipse cx="72" cy="211" rx="29" ry="37"/><ellipse cx="248" cy="211" rx="29" ry="37"/></g><ellipse cx="160" cy="151" rx="91" ry="87" fill="#88b495"/><path d="m117 100 86 0 24 65-67 50-67-50Z" fill="#b8d398"/>',
    seestern: '<path d="m160 38 36 80 87 7-63 63 13 91-73-45-73 45 13-91-63-63 87-7Z" fill="#edb3a0"/>',
    boot: '<path d="m47 205 226 0-48 66H95Z" fill="#d7ac81"/><path d="M160 52v153" stroke="#849da4" stroke-width="10"/><path d="m146 71-85 113h85" fill="#fff8dc"/><path d="m176 89 72 95h-72" fill="#9acbcc"/><path d="M30 279q32-20 64 0t64 0 64 0 64 0" fill="none" stroke="#a1d5df" stroke-width="10"/>',
    igel: '<path d="m44 215 6-55 25 2-1-50 38 10 15-49 32 33 35-40 18 49 40-8-4 42 35 15-29 62Z" fill="#aa927e"/><ellipse cx="152" cy="203" rx="92" ry="62" fill="#e5c8a9"/>',
    eule: '<path d="m70 124-7-67 72 38 51 0 72-38-7 67q42 151-91 158Q29 275 70 124" fill="#beafa0"/><g fill="#fff4dc"><ellipse cx="118" cy="150" rx="43" ry="49"/><ellipse cx="202" cy="150" rx="43" ry="49"/></g><path d="m145 190 15 23 15-23" fill="#e5af67"/>',
    reh: '<path d="M96 95Q29 26 45 109l53 29m126-43q67-69 51 14l-53 29" fill="#d4ad88"/><ellipse cx="160" cy="183" rx="83" ry="103" fill="#d4ad88"/><path d="m160 186-38 66q38 30 76 0Z" fill="#fff1d8"/><g fill="#fff1d8"><circle cx="97" cy="175" r="7"/><circle cx="103" cy="199" r="5"/><circle cx="223" cy="175" r="7"/><circle cx="217" cy="199" r="5"/></g>',
    rakete: '<path d="m104 180-40 75 56-11m96-64 40 75-56-11" fill="#aaa3d0"/><path d="M111 243V135q0-57 49-93 49 36 49 93v108Z" fill="#fff6df"/><path d="M160 42q-40 30-45 65h90q-5-35-45-65" fill="#e5b1b5"/><circle cx="160" cy="153" r="32" fill="#b2dae0"/><path d="m135 251 25 42 25-42" fill="#edc36f"/>',
    mond: '<path d="M217 44Q48 10 44 172q15 153 191 93Q109 248 138 127q21-61 79-83" fill="#f4d88c"/>',
    planet: '<circle cx="160" cy="161" r="92" fill="#b7acd8"/><path d="M83 136q77-20 155 30m-151 32q74-17 136 10" stroke="#d9cdee" stroke-width="18" fill="none"/><ellipse cx="160" cy="173" rx="147" ry="40" transform="rotate(-24 160 173)" fill="none" stroke="#edc98b" stroke-width="17"/>',
    komet: '<path d="m116 181 147-138-34 112 60-31-114 131" fill="#f1b5b8"/><path d="m135 196 90-94-35 100" fill="#f9d78f"/><circle cx="115" cy="214" r="64" fill="#f4d68e"/>',
    sternmobil: '<path d="m160 39 33 70 77 12-55 55 13 78-68-37-68 37 13-78-55-55 77-12Z" fill="#edcc80"/><circle cx="98" cy="263" r="26" fill="#a19bc7"/><circle cx="222" cy="263" r="26" fill="#a19bc7"/>',
    satellit: '<g fill="#96c8da" stroke="#6da7bc" stroke-width="5"><path d="M18 107h83v105H18Zm201 0h83v105h-83Z"/><path d="M45 107v105m28-105v105m174-105v105m28-105v105M18 159h83m118 0h83"/></g><rect x="108" y="94" width="104" height="134" rx="30" fill="#c5b7dd"/><path d="m160 95 30-48m-49-8q43-5 61 39" fill="none" stroke="#ac9fc8" stroke-width="10"/>',
  };
  const eyeY = ({ wal: 181, fisch: 164, schildkroete: 236, komet: 205, traktor: 137, rakete: 150, mond: 183, boot: 232 })[name] || 157;
  let face = `<g fill="#3e5860"><circle cx="${name === 'mond' ? 87 : 139}" cy="${eyeY}" r="5"/><circle cx="${name === 'mond' ? 112 : 181}" cy="${eyeY}" r="5"/></g><path d="M${name === 'mond' ? 90 : 144} ${eyeY + 22}q16 15 32 0" fill="none" stroke="#3e5860" stroke-width="4" stroke-linecap="round"/>`;
  return svg((shapes[name] || shapes.seestern) + face, `motiv ${klasse}`);
}
export function mundBild(a) { return svg(`<path d="M72 160q88-49 176 0" fill="none" stroke="#dfacb3" stroke-width="8" stroke-linecap="round"/>${mund(a)}`, 'mund-bild', '45 150 230 135'); }
export function landschaft(welt) {
  const art = welt.id;
  let details = '';
  if (art === 'hof') details = '<path d="M40 194V104l60-44 60 44v90" fill="#e8a798"/><path d="m25 106 75-60 75 60" fill="none" stroke="#c58880" stroke-width="14"/><rect x="82" y="139" width="36" height="55" rx="9" fill="#fff2d7"/>';
  if (art === 'wald') details = '<g fill="#91ba95"><path d="m45 210 65-165 65 165Zm150 0 65-165 65 165Zm200 0 65-165 65 165Z"/></g><g fill="#c6ae91"><path d="M103 210V151h14v59m136 0v-59h14v59m186 0v-59h14v59"/></g>';
  if (art === 'meer') details = '<g stroke="#c1e8ea" stroke-width="13" fill="none"><path d="M0 178q40-30 80 0t80 0 80 0 80 0 80 0 80 0M0 218q40-30 80 0t80 0 80 0 80 0 80 0 80 0"/></g>';
  if (art === 'himmel') details = '<g fill="#eacb81"><path d="m50 60 6 18 19 6-19 6-6 18-6-18-19-6 19-6Zm230-30 6 18 19 6-19 6-6 18-6-18-19-6 19-6Zm150 60 6 18 19 6-19 6-6 18-6-18-19-6 19-6Z"/></g><circle cx="128" cy="48" r="23" fill="#f8df9b"/>';
  if (art === 'regenbogen') details = '<g fill="none" stroke-width="15"><path d="M65 205a185 185 0 0 1 370 0" stroke="#edafb2"/><path d="M80 205a170 170 0 0 1 340 0" stroke="#f1d080"/><path d="M95 205a155 155 0 0 1 310 0" stroke="#a7ceb1"/><path d="M110 205a140 140 0 0 1 280 0" stroke="#a1ccd9"/></g>';
  return svg(`<rect width="500" height="280" fill="${welt.himmel}"/><path d="M0 210q100-65 250 0t250 0v70H0Z" fill="${welt.farbe}"/>${details}`, 'landschaft', '0 0 500 280');
}

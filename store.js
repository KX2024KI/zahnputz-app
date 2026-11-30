import { CONFIG } from './config.js';
export const SPEICHER_KEY = 'kleine-putzfreunde';
export const tierNamen = { baer: 'Bär', hase: 'Hase', fuchs: 'Fuchs', katze: 'Katze', pinguin: 'Pinguin', elefant: 'Elefant' };
export const alleBilder = CONFIG.welten.flatMap(w => w.motive.map(m => ({ id: `${w.id}-${m}`, motiv: m, welt: w.id })));
export const neuesKind = (tier = 'baer', farbe = CONFIG.farben[0]) => ({ id: crypto.randomUUID(), name: '', tier, farbe, dauer_s: CONFIG.dauer_s, sterne: 0, album: [], ueberraschungen: 0 });
export function standardDaten() {
  const klein = neuesKind('hase', CONFIG.farben[1]);
  klein.dauer_s = CONFIG.kurz_s;
  return { version: 1, ton: true, kinder: [neuesKind(), klein], verlauf: [] };
}
export function pruefeDaten(d) {
  return d?.version === 1 && typeof d.ton === 'boolean' && Array.isArray(d.kinder) && d.kinder.length > 0 && Array.isArray(d.verlauf) &&
    d.kinder.every(k => typeof k.id === 'string' && typeof k.name === 'string' && CONFIG.tiere.includes(k.tier) && /^#[0-9a-f]{6}$/i.test(k.farbe) && Number.isFinite(k.dauer_s) && k.dauer_s > 0 && Number.isInteger(k.sterne) && k.sterne >= 0 && Array.isArray(k.album) && k.album.every(id => alleBilder.some(b => b.id === id)) && Number.isInteger(k.ueberraschungen) && k.ueberraschungen >= 0);
}
export function ladeDaten() {
  try {
    const roh = localStorage.getItem(SPEICHER_KEY);
    if (!roh) return { daten: standardDaten(), fehler: null };
    const daten = JSON.parse(roh);
    if (!pruefeDaten(daten)) throw new Error('Unbekanntes Speicherformat');
    return { daten, fehler: null };
  } catch {
    return { daten: standardDaten(), fehler: 'Gespeicherte Daten konnten nicht geladen werden. Zum Schutz werden sie nicht überschrieben. Bitte zuerst im Elternbereich exportieren.', geschuetzt: true };
  }
}
export function waehleReise(kind, zufall = Math.random) {
  const offen = alleBilder.filter(b => !kind.album.includes(b.id));
  const ueberraschung = Math.floor(kind.album.length / 10) > kind.ueberraschungen;
  let welten = CONFIG.welten.filter(w => offen.some(b => b.welt === w.id));
  if (!welten.length) welten = CONFIG.welten;
  const welt = welten[Math.floor(zufall() * welten.length)];
  // Auch die Festreise schenkt ein noch fehlendes Bild, bis alle 24 vorhanden sind.
  const pool = ueberraschung ? offen : offen.filter(b => b.welt === welt.id);
  const kandidaten = pool.length ? pool : alleBilder.filter(b => b.welt === welt.id);
  return { welt: ueberraschung ? CONFIG.ueberraschung : welt, bild: kandidaten[Math.floor(zufall() * kandidaten.length)], ueberraschung };
}

// Hier lassen sich Zeiten, Farben, Symbole und Bereiche gemeinsam ändern.
export const CONFIG = {
  version: 1,
  dauer_s: 120,
  kurz_s: 60,
  abschnitte: [
    { id: 'kau-oben', bereich: 'Kauflächen oben', farbe: '#f2c94c', wort: 'gelben', symbol: 'sonne', sekunden: 20, melodie: [523, 659, 784, 659], bewegung: 'hinher' },
    { id: 'kau-unten', bereich: 'Kauflächen unten', farbe: '#f6a057', wort: 'orangen', symbol: 'blume', sekunden: 20, melodie: [587, 740, 659, 880], bewegung: 'hinher' },
    { id: 'aussen-oben', bereich: 'Außenseiten oben', farbe: '#78c9ed', wort: 'hellblauen', symbol: 'wolke', sekunden: 20, melodie: [659, 784, 988, 784], bewegung: 'kreis' },
    { id: 'aussen-unten', bereich: 'Außenseiten unten', farbe: '#89c68d', wort: 'grünen', symbol: 'blatt', sekunden: 20, melodie: [523, 698, 880, 698], bewegung: 'kreis' },
    { id: 'innen-oben', bereich: 'Innenseiten oben', farbe: '#b59ae0', wort: 'lila', symbol: 'stern', sekunden: 20, melodie: [698, 880, 1047, 880], bewegung: 'kreis' },
    { id: 'innen-unten', bereich: 'Innenseiten unten', farbe: '#ed9ebd', wort: 'rosa', symbol: 'herz', sekunden: 20, melodie: [659, 880, 784, 1047], bewegung: 'kreis' },
  ],
  tiere: ['baer', 'hase', 'fuchs', 'katze', 'pinguin', 'elefant'],
  farben: ['#77bcac', '#b59ae0', '#78c9ed', '#ed9ebd', '#f2c94c', '#f6a057'],
  welten: [
    { id: 'hof', name: 'Bauernhof', farbe: '#cdebc5', himmel: '#e4f5fc', motive: ['kuh', 'schaf', 'huhn', 'ente', 'pferd', 'traktor'] },
    { id: 'meer', name: 'Meer', farbe: '#a9e5e7', himmel: '#e6f8ff', motive: ['wal', 'fisch', 'krabbe', 'schildkroete', 'seestern', 'boot'] },
    { id: 'wald', name: 'Wald', farbe: '#b6d9b5', himmel: '#edf6e9', motive: ['fuchs', 'hase', 'igel', 'eule', 'reh', 'baer'] },
    { id: 'himmel', name: 'Sternenhimmel', farbe: '#d1c5ee', himmel: '#eae7fa', motive: ['rakete', 'mond', 'planet', 'komet', 'sternmobil', 'satellit'] },
  ],
  ueberraschung: { id: 'regenbogen', name: 'Regenbogenreise', farbe: '#f5d7dc', himmel: '#fff1d6', motive: ['wal', 'hase', 'rakete', 'schaf', 'boot', 'sternmobil'] },
};

// sekunden sind Gewichte: die Summe wird auf die gewählte Gesamtdauer skaliert.
export function abschnittszeiten(dauer) {
  const summe = CONFIG.abschnitte.reduce((s, a) => s + a.sekunden, 0);
  if (!summe || !CONFIG.abschnitte.length || CONFIG.abschnitte.some(a => a.sekunden <= 0)) throw new Error('Abschnittszeiten müssen positiv sein.');
  return CONFIG.abschnitte.map(a => dauer * a.sekunden / summe);
}

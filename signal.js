// Erweiterungspunkt: eine Signalquelle liefert synchron true (putzt) / false.
// Beispiel: putzSignal.setzeQuelle(() => letzterErkennungswert).
// Es gibt hier bewusst keinen Kamera- oder Mikrofonzugriff.
export const putzSignal = {
  quelle: () => true,
  pause: false,
  setzeQuelle(quelle) { if (typeof quelle !== 'function') throw new TypeError('Signalquelle muss eine Funktion sein.'); this.quelle = quelle; },
  aktiv() { try { return !this.pause && this.quelle() === true; } catch { return false; } },
};

'use client';
import { useSyncExternalStore } from 'react';

/**
 * Default accessible name of a dialog's close button, taken from the language the
 * document declares (`<html lang>`, the same one a screen reader uses to
 * pronounce it). Without this, every consumer that forgets `closeLabel` announces
 * an English "Close" inside a translated dialog, and nothing on screen shows it.
 *
 * An explicit `closeLabel` always wins. Languages missing here fall back to
 * English.
 */
const CLOSE_LABELS: Record<string, string> = {
  ca: 'Tanca',
  de: 'Schließen',
  en: 'Close',
  es: 'Cerrar',
  fr: 'Fermer',
  it: 'Chiudi',
  pt: 'Fechar',
};

// One observer for every mounted dialog, disconnected when the last one goes.
const listeners = new Set<() => void>();
let observer: MutationObserver | null = null;

function subscribe(listener: () => void): () => void {
  listeners.add(listener);
  if (!observer) {
    observer = new MutationObserver(() => listeners.forEach((notify) => notify()));
    observer.observe(document.documentElement, { attributes: true, attributeFilter: ['lang'] });
  }
  return () => {
    listeners.delete(listener);
    if (listeners.size === 0) {
      observer?.disconnect();
      observer = null;
    }
  };
}

const getLang = () => document.documentElement.lang;
const getServerLang = () => '';

export function useCloseLabel(explicit?: string): string {
  // `pt-BR` → `pt`.
  const base = useSyncExternalStore(subscribe, getLang, getServerLang).split('-')[0].toLowerCase();
  return explicit ?? CLOSE_LABELS[base] ?? CLOSE_LABELS.en;
}

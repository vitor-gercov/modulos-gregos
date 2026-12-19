import { PLATFORM_ID, afterNextRender, effect, inject, signal, WritableSignal } from '@angular/core';
import { isPlatformBrowser } from '@angular/common';

/** Lê um valor do `localStorage` (JSON). `undefined` se não existe, está inválido ou o armazenamento está indisponível. */
export function readStored(key: string): unknown {
  try {
    const raw = localStorage.getItem(key);
    return raw === null ? undefined : JSON.parse(raw);
  } catch {
    return undefined;
  }
}

/** Grava um valor no `localStorage` (JSON); falha em silêncio (modo privado, cota…): o valor vale só até recarregar. */
export function writeStored(key: string, value: unknown): void {
  try {
    localStorage.setItem(key, JSON.stringify(value));
  } catch {
    // armazenamento indisponível: vale só até recarregar
  }
}

export interface PersistStateOptions<T> {
  /** Chave no `localStorage`. */
  key: string;
  /** Lê os signals que devem ser salvos; devolver `undefined` significa "não salvar agora". */
  snapshot: () => T | undefined;
  /** Aplica o valor guardado (JSON já lido, de qualquer formato: valide antes de usar). Chamado só no navegador. */
  restore: (stored: unknown) => void;
}

/**
 * Persistência em `localStorage` de um estado feito de signals. Chamar no construtor (ou inicializador de campo)
 * de um serviço/componente, pois usa `effect` e `afterNextRender`.
 *
 * - Lê só depois da hidratação (`afterNextRender`), para o HTML do cliente bater com o do servidor.
 * - Só começa a salvar depois de ler o que já estava guardado (senão o padrão sobrescreveria o salvo).
 * - Sem armazenamento, JSON inválido ou SSR: mantém os padrões e não quebra.
 */
export function persistState<T>(options: PersistStateOptions<T>): void {
  const isBrowser = isPlatformBrowser(inject(PLATFORM_ID));
  const restored = signal(false);

  afterNextRender(() => {
    const stored = readStored(options.key);
    if (stored !== undefined) {
      try {
        options.restore(stored);
      } catch {
        // formato inesperado: mantém os padrões
      }
    }
    restored.set(true);
  });

  effect(() => {
    const value = options.snapshot();
    if (isBrowser && restored() && value !== undefined) writeStored(options.key, value);
  });
}

export interface PersistedSignalOptions<T> {
  /** Converte o JSON guardado no valor do signal; `undefined` se for inválido (mantém o inicial). */
  parse: (stored: unknown) => T | undefined;
  /** Converte o valor do signal no que vai ao JSON; `undefined` para não salvar. Padrão: o próprio valor. */
  serialize?: (value: T) => unknown;
}

/** Um signal único persistido (ver `persistState`). */
export function persistedSignal<T>(key: string, initial: T, options: PersistedSignalOptions<T>): WritableSignal<T> {
  const state = signal<T>(initial);
  persistState({
    key,
    snapshot: () => (options.serialize ? options.serialize(state()) : state()),
    restore: stored => {
      const value = options.parse(stored);
      if (value !== undefined) state.set(value);
    }
  });
  return state;
}

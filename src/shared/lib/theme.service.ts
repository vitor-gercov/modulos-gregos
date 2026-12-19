import { Injectable, PLATFORM_ID, effect, inject, signal } from '@angular/core';
import { isPlatformBrowser } from '@angular/common';

export type Theme = 'light' | 'dark';

const STORAGE_KEY = 'theme';

@Injectable({ providedIn: 'root' })
export class ThemeService {
  private readonly isBrowser = isPlatformBrowser(inject(PLATFORM_ID));

  readonly theme = signal<Theme>(this.getInitialTheme());

  constructor() {
    if (this.isBrowser) {
      effect(() => {
        const theme = this.theme();
        document.documentElement.setAttribute('data-theme', theme);
        // O CSS já carregou aqui: o fundo segue o token do tema.
        document.documentElement.style.backgroundColor = 'var(--bg-base)';
        // Texto puro (não JSON): o script de `index.html` lê a mesma chave antes do Angular carregar.
        try {
          localStorage.setItem(STORAGE_KEY, theme);
        } catch {
          // armazenamento indisponível: vale só até recarregar
        }
      });
    }
  }

  toggle(): void {
    this.theme.update(current => (current === 'light' ? 'dark' : 'light'));
  }

  private getInitialTheme(): Theme {
    if (!this.isBrowser) return 'dark';
    let stored: string | null = null;
    try {
      stored = localStorage.getItem(STORAGE_KEY);
    } catch {
      // armazenamento indisponível: segue a preferência do sistema
    }
    if (stored === 'light' || stored === 'dark') return stored;
    return window.matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light';
  }
}

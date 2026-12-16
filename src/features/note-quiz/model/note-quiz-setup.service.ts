import { Injectable, PLATFORM_ID, afterNextRender, effect, inject, signal } from '@angular/core';
import { isPlatformBrowser } from '@angular/common';
import { NoteQuizService } from './note-quiz.service';

const STORAGE_KEY = 'note-quiz-setup';

/**
 * Cordas e casas escolhidas na configuração do quiz "Notas no braço". Ficam no localStorage
 * para que as próximas práticas já comecem com a última escolha do usuário.
 */
@Injectable({ providedIn: 'root' })
export class NoteQuizSetupService {
  private readonly isBrowser = isPlatformBrowser(inject(PLATFORM_ID));
  private readonly quiz = inject(NoteQuizService);

  /** Ids fixos das cordas (numeração original de 6 cordas); inicialmente todas. */
  readonly selectedStringIds = signal<ReadonlySet<string>>(new Set(this.quiz.allStrings.map(s => s.id)));
  /** Casas selecionadas (0–12); inicialmente todas. */
  readonly selectedFrets = signal<ReadonlySet<number>>(new Set(this.quiz.allFrets));

  /** Só persiste depois de ler o que já estava salvo (evita sobrescrever com o padrão). */
  private readonly restored = signal(false);

  constructor() {
    // Lê o localStorage só depois da hidratação, para o HTML do cliente bater com o do servidor.
    afterNextRender(() => {
      this.restore();
      this.restored.set(true);
    });

    effect(() => {
      const stringIds = [...this.selectedStringIds()];
      const frets = [...this.selectedFrets()];
      if (this.isBrowser && this.restored()) this.save({ stringIds, frets });
    });
  }

  private restore(): void {
    try {
      const stored: unknown = JSON.parse(localStorage.getItem(STORAGE_KEY) ?? '{}');
      if (typeof stored !== 'object' || stored === null) return;
      const { stringIds, frets } = stored as Record<string, unknown>;
      const validStrings = new Set(this.quiz.allStrings.map(s => s.id));
      const validFrets = new Set(this.quiz.allFrets);
      if (Array.isArray(stringIds)) {
        this.selectedStringIds.set(new Set(stringIds.filter(id => validStrings.has(id))));
      }
      if (Array.isArray(frets)) {
        this.selectedFrets.set(new Set(frets.filter(fret => validFrets.has(fret))));
      }
    } catch {
      // armazenamento indisponível ou JSON inválido: mantém os padrões
    }
  }

  private save(setup: { stringIds: string[]; frets: number[] }): void {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(setup));
    } catch {
      // armazenamento indisponível (modo privado, cota…): vale só até recarregar
    }
  }
}

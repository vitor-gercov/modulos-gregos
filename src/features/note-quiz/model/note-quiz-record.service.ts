import { Injectable, PLATFORM_ID, afterNextRender, inject, signal } from '@angular/core';
import { isPlatformBrowser } from '@angular/common';
import { QuizSummary } from './note-quiz.model';

const STORAGE_KEY = 'note-quiz-record';

/** Resultado do registro de uma sessão concluída. */
export interface QuizRecordOutcome {
  /** Tempo médio da sessão, em segundos (uma casa decimal, como é exibido). */
  average: number;
  /** A sessão vale para recorde? Só conta sem erros (senão responder sem pensar bateria o recorde). */
  eligible: boolean;
  /** Recorde anterior superado; `null` quando não havia ou a sessão não bateu. */
  previous: number | null;
  /** A sessão superou um recorde que já existia. */
  isRecord: boolean;
  /** Melhor tempo médio depois desta sessão; `null` se ainda não há recorde. */
  best: number | null;
}

/**
 * Recorde de tempo médio de resposta do quiz "Notas no braço" (menor é melhor), guardado no
 * localStorage. Uma única marca, independente de quais cordas e casas foram treinadas; quem chama só registra
 * sessões feitas com tudo habilitado (`NoteQuizSetupService.recordsEnabled`).
 */
@Injectable({ providedIn: 'root' })
export class NoteQuizRecordService {
  private readonly isBrowser = isPlatformBrowser(inject(PLATFORM_ID));

  /** Melhor tempo médio, em segundos; `null` enquanto não houver sessão sem erros registrada. */
  readonly bestAverageSeconds = signal<number | null>(null);

  constructor() {
    // Lê o localStorage só depois da hidratação, para o HTML do cliente bater com o do servidor.
    afterNextRender(() => this.restore());
  }

  /**
   * Registra uma sessão concluída. A primeira sessão sem erros só define a marca inicial (não é
   * "recorde"); depois, é recorde quando o tempo médio fica **menor** que a marca salva.
   */
  submit(summary: QuizSummary, totalAnswers: number): QuizRecordOutcome {
    const average = Math.round(summary.averageSeconds * 10) / 10;
    const best = this.bestAverageSeconds();
    const eligible = totalAnswers > 0 && summary.mistakes.length === 0;

    if (!eligible || (best !== null && average >= best)) {
      return { average, eligible, previous: null, isRecord: false, best };
    }

    this.bestAverageSeconds.set(average);
    this.save(average);
    return { average, eligible, previous: best, isRecord: best !== null, best: average };
  }

  private restore(): void {
    try {
      const stored: unknown = JSON.parse(localStorage.getItem(STORAGE_KEY) ?? 'null');
      if (typeof stored !== 'object' || stored === null) return;
      const value = (stored as Record<string, unknown>)['bestAverageSeconds'];
      if (typeof value === 'number' && Number.isFinite(value) && value > 0) {
        this.bestAverageSeconds.set(value);
      }
    } catch {
      // armazenamento indisponível ou JSON inválido: começa sem recorde
    }
  }

  private save(bestAverageSeconds: number): void {
    if (!this.isBrowser) return;
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify({ bestAverageSeconds }));
    } catch {
      // armazenamento indisponível (modo privado, cota…): vale só até recarregar
    }
  }
}

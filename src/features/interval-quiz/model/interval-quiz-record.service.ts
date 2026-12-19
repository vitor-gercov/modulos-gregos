import { Injectable } from '@angular/core';
import { persistedSignal } from 'shared/lib/persisted-state';
import { IntervalSummary } from './interval-quiz.model';

const STORAGE_KEY = 'interval-quiz-record';

/** Resultado do registro de uma sessão concluída. */
export interface IntervalRecordOutcome {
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
 * Recorde de tempo médio de resposta do quiz de intervalos (menor é melhor), guardado no localStorage.
 * Uma única marca; quem chama só registra sessões feitas com todos os intervalos marcados
 * (`IntervalQuizSetupService.recordsEnabled`). Mesma regra do `NoteQuizRecordService`, com marca própria.
 */
@Injectable({ providedIn: 'root' })
export class IntervalQuizRecordService {
  /** Melhor tempo médio, em segundos; `null` enquanto não houver sessão sem erros registrada. */
  readonly bestAverageSeconds = persistedSignal<number | null>(STORAGE_KEY, null, {
    parse: stored => {
      const value = typeof stored === 'object' && stored !== null ? (stored as Record<string, unknown>)['bestAverageSeconds'] : null;
      return typeof value === 'number' && Number.isFinite(value) && value > 0 ? value : undefined;
    },
    // Sem recorde ainda: não grava nada (o formato guardado continua `{ bestAverageSeconds }`).
    serialize: best => (best === null ? undefined : { bestAverageSeconds: best })
  });

  /**
   * Registra uma sessão concluída. A primeira sessão sem erros só define a marca inicial (não é
   * "recorde"); depois, é recorde quando o tempo médio fica **menor** que a marca salva.
   */
  submit(summary: IntervalSummary, totalAnswers: number): IntervalRecordOutcome {
    const average = Math.round(summary.averageSeconds * 10) / 10;
    const best = this.bestAverageSeconds();
    const eligible = totalAnswers > 0 && summary.mistakes.length === 0;

    if (!eligible || (best !== null && average >= best)) {
      return { average, eligible, previous: null, isRecord: false, best };
    }

    this.bestAverageSeconds.set(average);
    return { average, eligible, previous: best, isRecord: best !== null, best: average };
  }
}

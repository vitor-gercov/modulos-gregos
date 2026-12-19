import { Injectable } from '@angular/core';
import { INTERVALS_LIST } from 'entities/theory/model/intervals.const';
import { IntervalAnswer, IntervalOption, IntervalQuestion, IntervalSummary } from './interval-quiz.model';

/**
 * Regras do quiz de intervalos do "Treino de ouvido": quais intervalos existem, como sortear as perguntas
 * e como avaliar as respostas. Não guarda estado de sessão (quem controla é o `IntervalQuizComponent`)
 * e não toca áudio (ver `IntervalAudioService`).
 */
@Injectable({ providedIn: 'root' })
export class IntervalQuizService {
  /** A sessão tem sempre 10 perguntas, mesmo com menos de 10 intervalos escolhidos (aí eles se repetem, RN-EAR-01). */
  readonly questionsPerSession = 10;
  /** Com a tônica variando, a nota de partida é sorteada entre C3 (48) e B3 (59), para a mais aguda (8J) ficar no máximo em B4. */
  readonly lowestRootMidi = 48;
  readonly highestRootMidi = 59;
  /** Com a tônica fixa, a nota de partida é sempre esta: C3 (Dó), a mais grave da faixa sorteada (RN-EAR-02). */
  readonly fixedRootMidi = 48;

  /** Todos os intervalos treináveis, do menor ao maior: 2ª menor a 7ª maior (de `INTERVALS_LIST`, sem a tônica) e a oitava justa. */
  readonly options: readonly IntervalOption[] = [
    ...INTERVALS_LIST.filter(interval => interval.semitones > 0).map(({ symbol, name, semitones }) => ({ symbol, name, semitones })),
    { symbol: '8J', name: 'Oitava justa', semitones: 12 }
  ];

  /** Intervalos marcados de início: 3m, 3M, 5J e 8J (RN-EAR-07). */
  readonly defaultSemitones: readonly number[] = [3, 4, 7, 12];

  /**
   * Sorteia `total` perguntas só com os `intervals` escolhidos, cada uma com uma nota de partida aleatória.
   * Com `total` ou mais intervalos, nenhum se repete; com menos, a lista é percorrida em rodadas embaralhadas
   * (cada intervalo aparece o mesmo número de vezes, ±1) e o mesmo intervalo não vem duas vezes seguidas
   * quando há mais de um. Com `varyRoot` a nota de partida é sorteada a cada pergunta; sem ele, é sempre
   * `fixedRootMidi`. `random` existe para os testes serem determinísticos.
   */
  generateQuestions(
    intervals: readonly IntervalOption[] = this.options,
    total = this.questionsPerSession,
    random: () => number = Math.random,
    varyRoot = true
  ): IntervalQuestion[] {
    if (!intervals.length) return [];
    const picked: IntervalOption[] = [];
    while (picked.length < total) {
      const round = this.shuffled(intervals, random);
      const last = picked.at(-1);
      if (round.length > 1 && round[0] === last) {
        const swap = 1 + Math.floor(random() * (round.length - 1));
        [round[0], round[swap]] = [round[swap], round[0]];
      }
      picked.push(...round);
    }
    const span = this.highestRootMidi - this.lowestRootMidi + 1;
    return picked.slice(0, total).map(interval => ({
      interval,
      rootMidi: varyRoot ? this.lowestRootMidi + Math.floor(random() * span) : this.fixedRootMidi
    }));
  }

  evaluate(question: IntervalQuestion, chosen: IntervalOption, seconds: number): IntervalAnswer {
    return { question, chosen, correct: chosen.semitones === question.interval.semitones, seconds };
  }

  summarize(answers: readonly IntervalAnswer[]): IntervalSummary {
    const totalSeconds = answers.reduce((sum, answer) => sum + answer.seconds, 0);
    return {
      correctCount: answers.filter(answer => answer.correct).length,
      averageSeconds: answers.length ? totalSeconds / answers.length : 0,
      mistakes: answers.filter(answer => !answer.correct)
    };
  }

  /** "Terça maior (3M)". */
  label(interval: IntervalOption): string {
    return `${interval.name} (${interval.symbol})`;
  }

  private shuffled<T>(list: readonly T[], random: () => number): T[] {
    const copy = [...list];
    for (let i = copy.length - 1; i > 0; i--) {
      const j = Math.floor(random() * (i + 1));
      [copy[i], copy[j]] = [copy[j], copy[i]];
    }
    return copy;
  }
}

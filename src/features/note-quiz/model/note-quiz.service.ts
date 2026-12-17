import { Injectable } from '@angular/core';
import { ALL_NOTES, GUITAR_STRINGS, Note } from 'entities/theory/model/fretboard.const';
import { NoteOption, QuizAnswer, QuizQuestion, QuizQuestionKind, QuizString, QuizSummary } from './note-quiz.model';

/**
 * Regras do quiz "Notas no braço": quais cordas existem, quais notas ficam em cada casa,
 * como sortear perguntas e como avaliar as respostas. Não guarda estado de sessão: quem
 * controla a sessão em andamento é o `NoteQuizComponent`.
 */
@Injectable({ providedIn: 'root' })
export class NoteQuizService {
  readonly questionsPerSession = 10;
  /** 0 = corda solta. */
  readonly minFret = 0;
  readonly maxFret = 12;

  /** Todas as casas treináveis (0–12), em ordem crescente. */
  readonly allFrets: readonly number[] = Array.from(
    { length: this.maxFret - this.minFret + 1 },
    (_, i) => this.minFret + i
  );

  /** As 12 opções de resposta, de A a G#/Ab, com os acidentes equivalentes na mesma opção. */
  readonly noteOptions: readonly NoteOption[] = [
    { note: 'A', abc: 'A' },
    { note: 'A#', abc: 'A#/Bb' },
    { note: 'B', abc: 'B' },
    { note: 'C', abc: 'C' },
    { note: 'C#', abc: 'C#/Db' },
    { note: 'D', abc: 'D' },
    { note: 'D#', abc: 'D#/Eb' },
    { note: 'E', abc: 'E' },
    { note: 'F', abc: 'F' },
    { note: 'F#', abc: 'F#/Gb' },
    { note: 'G', abc: 'G' },
    { note: 'G#', abc: 'G#/Ab' }
  ];

  /** Tipos de pergunta selecionáveis na configuração, com o texto do botão e a explicação (RN-QZ-15). */
  readonly questionKinds: readonly { kind: QuizQuestionKind; label: string; hint: string }[] = [
    { kind: 'note', label: 'Descobrir a nota', hint: 'Mostramos uma posição no braço e você diz qual é a nota.' },
    { kind: 'position', label: 'Descobrir a posição', hint: 'Dizemos a nota e a corda e você toca no braço onde ela fica.' }
  ];

  /** Todas as cordas disponíveis (6), da mais aguda à mais grave. */
  readonly allStrings: readonly QuizString[] = this.stringsFor(GUITAR_STRINGS.length);

  /** Cordas em uso para a quantidade escolhida, renumeradas da mais aguda (1ª) à mais grave. */
  stringsFor(count: number): QuizString[] {
    return GUITAR_STRINGS.slice(-count).map((s, i) => ({
      id: s.number,
      number: `${i + 1}ª`,
      label: s.label,
      startNote: s.startNote
    }));
  }

  noteAt(string: QuizString, fret: number): Note {
    return ALL_NOTES[(string.startNote + fret) % 12];
  }

  noteLabel(note: Note): string {
    return this.noteOptions.find(option => option.note === note)?.abc ?? note;
  }

  /** Casas (0–12) da corda onde soa a nota: duas (0 e 12, 1 e 13…) só nas pontas, senão uma. */
  fretsOfNote(string: QuizString, note: Note): number[] {
    return this.allFrets.filter(fret => this.noteAt(string, fret) === note);
  }

  /**
   * Sorteia perguntas só nas cordas e casas escolhidas, sem repetir na sessão: em `note`, a mesma posição
   * (corda + casa); em `position`, a mesma corda + nota (casas 0 e 12 são a mesma nota). Com mais de um tipo
   * em `kinds`, o tipo de cada posição sorteada é aleatório.
   */
  generateQuestions(
    strings: readonly QuizString[],
    frets: readonly number[] = this.allFrets,
    total = this.questionsPerSession,
    kinds: readonly QuizQuestionKind[] = ['note']
  ): QuizQuestion[] {
    if (!strings.length || !frets.length || !kinds.length) return [];
    const pool = new Map<string, QuizQuestion>();
    for (const string of strings) {
      for (const fret of frets) {
        const kind = kinds[Math.floor(Math.random() * kinds.length)];
        const answer = this.noteAt(string, fret);
        const key = kind === 'note' ? `${string.id}-${fret}` : `${string.id}-${answer}`;
        if (!pool.has(key)) pool.set(key, { kind, string, fret, answer });
      }
    }
    const candidates = [...pool.values()];
    for (let i = candidates.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [candidates[i], candidates[j]] = [candidates[j], candidates[i]];
    }
    return candidates.slice(0, Math.min(total, candidates.length));
  }

  evaluate(question: QuizQuestion, chosen: Note, seconds: number): QuizAnswer {
    return { question, chosen, correct: chosen === question.answer, seconds };
  }

  /** Avalia o toque numa casa da corda da pergunta (tipo `position`): acerta qualquer casa com a nota pedida. */
  evaluatePosition(question: QuizQuestion, fret: number, seconds: number): QuizAnswer {
    const chosen = this.noteAt(question.string, fret);
    return { question, chosen, chosenFret: fret, correct: chosen === question.answer, seconds };
  }

  summarize(answers: readonly QuizAnswer[]): QuizSummary {
    const totalSeconds = answers.reduce((sum, answer) => sum + answer.seconds, 0);
    return {
      correctCount: answers.filter(answer => answer.correct).length,
      averageSeconds: answers.length ? totalSeconds / answers.length : 0,
      mistakes: answers.filter(answer => !answer.correct)
    };
  }
}

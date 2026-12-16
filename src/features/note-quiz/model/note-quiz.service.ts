import { Injectable } from '@angular/core';
import { ALL_NOTES, GUITAR_STRINGS, Note } from 'entities/theory/model/fretboard.const';
import { NoteOption, QuizAnswer, QuizQuestion, QuizString, QuizSummary } from './note-quiz.model';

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

  /** Sorteia perguntas sem repetir a mesma posição (corda + casa) na sessão, só nas cordas e casas escolhidas. */
  generateQuestions(
    strings: readonly QuizString[],
    frets: readonly number[] = this.allFrets,
    total = this.questionsPerSession
  ): QuizQuestion[] {
    if (!strings.length || !frets.length) return [];
    const count = Math.min(total, strings.length * frets.length);
    const seen = new Set<string>();
    const questions: QuizQuestion[] = [];

    while (questions.length < count) {
      const string = strings[Math.floor(Math.random() * strings.length)];
      const fret = frets[Math.floor(Math.random() * frets.length)];
      const key = `${string.id}-${fret}`;
      if (seen.has(key)) continue;
      seen.add(key);
      questions.push({ string, fret, answer: this.noteAt(string, fret) });
    }
    return questions;
  }

  evaluate(question: QuizQuestion, chosen: Note, seconds: number): QuizAnswer {
    return { question, chosen, correct: chosen === question.answer, seconds };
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

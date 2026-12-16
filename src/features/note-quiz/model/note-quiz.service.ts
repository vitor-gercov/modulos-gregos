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

  /** As 12 opções de resposta, com os acidentes equivalentes na mesma opção. */
  readonly noteOptions: readonly NoteOption[] = [
    { note: 'C', abc: 'C', solfege: 'Dó' },
    { note: 'C#', abc: 'C#/Db', solfege: 'Dó#/Réb' },
    { note: 'D', abc: 'D', solfege: 'Ré' },
    { note: 'D#', abc: 'D#/Eb', solfege: 'Ré#/Mib' },
    { note: 'E', abc: 'E', solfege: 'Mi' },
    { note: 'F', abc: 'F', solfege: 'Fá' },
    { note: 'F#', abc: 'F#/Gb', solfege: 'Fá#/Solb' },
    { note: 'G', abc: 'G', solfege: 'Sol' },
    { note: 'G#', abc: 'G#/Ab', solfege: 'Sol#/Láb' },
    { note: 'A', abc: 'A', solfege: 'Lá' },
    { note: 'A#', abc: 'A#/Bb', solfege: 'Lá#/Síb' },
    { note: 'B', abc: 'B', solfege: 'Sí' }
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

  /** Sorteia perguntas sem repetir a mesma posição (corda + casa) na sessão. */
  generateQuestions(strings: readonly QuizString[], total = this.questionsPerSession): QuizQuestion[] {
    const frets = this.maxFret - this.minFret + 1;
    const count = Math.min(total, strings.length * frets);
    const seen = new Set<string>();
    const questions: QuizQuestion[] = [];

    while (questions.length < count) {
      const string = strings[Math.floor(Math.random() * strings.length)];
      const fret = this.minFret + Math.floor(Math.random() * frets);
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

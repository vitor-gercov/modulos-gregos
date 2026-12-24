import { Injectable, inject } from '@angular/core';
import { CagedService } from 'entities/theory/lib/caged.service';
import { CagedDegree, CagedQuality } from 'entities/theory/model/caged.model';
import { drawInRounds, summarizeAnswers } from 'shared/lib/quiz-draw';
import {
  AskedDegree, CagedLetter, ChordQuizAnswer, ChordQuizQuestion, ChordQuizSummary, QuizChord
} from './chord-quiz.model';

/** Cifras por altura da tônica (0 = C), na grafia mais usada em cada tipo de acorde. */
const NAMES: Record<CagedQuality, readonly string[]> = {
  major: ['C', 'Db', 'D', 'Eb', 'E', 'F', 'F#', 'G', 'Ab', 'A', 'Bb', 'B'],
  minor: ['Cm', 'C#m', 'Dm', 'Ebm', 'Em', 'Fm', 'F#m', 'Gm', 'G#m', 'Am', 'Bbm', 'Bm']
};

/**
 * Regras do quiz "Intervalos nos acordes": quais acordes e graus existem, como sortear as perguntas e como
 * corrigir. Não guarda estado de sessão nem toca áudio.
 */
@Injectable({ providedIn: 'root' })
export class ChordQuizService {
  private readonly caged = inject(CagedService);

  readonly questionsPerSession = 10;

  /** Os 24 acordes: os 12 maiores e depois os 12 menores, de C a B. */
  readonly chords: readonly QuizChord[] = (['major', 'minor'] as const).flatMap(quality =>
    NAMES[quality].map((name, pitch) => ({ pitch, quality, name }))
  );

  readonly degrees: readonly { id: AskedDegree; label: string }[] = [
    { id: 'root', label: 'Tônica' },
    { id: 'third', label: 'Terça' },
    { id: 'fifth', label: 'Quinta' }
  ];

  /** As formas na ordem do CAGED. */
  readonly shapeLetters: readonly CagedLetter[] = this.caged.all().map(form => form.letter);

  /**
   * Sorteia `total` perguntas entre todas as combinações de acorde, forma e grau escolhidos. Nenhuma combinação
   * se repete enquanto houver outra ainda não perguntada (ver `drawInRounds`).
   */
  generateQuestions(
    chords: readonly QuizChord[],
    shapes: readonly CagedLetter[],
    degrees: readonly AskedDegree[],
    total = this.questionsPerSession,
    random: () => number = Math.random
  ): ChordQuizQuestion[] {
    const combinations = chords.flatMap(chord =>
      this.caged
        .forms(chord.pitch, chord.quality)
        .filter(form => shapes.includes(form.letter))
        .flatMap(form => degrees.map(asked => this.question(chord, form, asked)))
    );
    return drawInRounds(combinations, total, random);
  }

  evaluate(question: ChordQuizQuestion, chosen: Iterable<number>, seconds: number): ChordQuizAnswer {
    const marked = [...new Set(chosen)].sort((a, b) => a - b);
    const hits = marked.filter(string => question.targets.includes(string));
    const wrong = marked.filter(string => !question.targets.includes(string));
    const missed = question.targets.filter(string => !marked.includes(string));
    return { question, chosen: marked, hits, wrong, missed, correct: !wrong.length && !missed.length, seconds };
  }

  summarize(answers: readonly ChordQuizAnswer[]): ChordQuizSummary {
    return summarizeAnswers(answers);
  }

  private question(chord: QuizChord, form: ChordQuizQuestion['form'], asked: AskedDegree): ChordQuizQuestion {
    const degree: CagedDegree =
      asked === 'root' ? 'T' : asked === 'fifth' ? '5J' : chord.quality === 'minor' ? '3m' : '3M';
    const targets = form.strings.flatMap((note, index) => (note?.degree === degree ? [index + 1] : []));
    return { chord, form, asked, degree, targets };
  }
}

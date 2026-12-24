import { Injectable, inject } from '@angular/core';
import { CagedService } from 'entities/theory/lib/caged.service';
import { CagedDegree, CagedQuality } from 'entities/theory/model/caged.model';
import { drawInRounds, summarizeAnswers } from 'shared/lib/quiz-draw';
import {
  AskedDegree, ChordQuizAnswer, ChordQuizQuestion, ChordQuizSummary, QuizShape
} from './chord-quiz.model';

/** Os shapes abertos principais, na ordem das configurações. */
const SHAPES: readonly QuizShape[] = [
  { name: 'C', letter: 'C', quality: 'major', pitch: 0 },
  { name: 'A', letter: 'A', quality: 'major', pitch: 9 },
  { name: 'Am', letter: 'A', quality: 'minor', pitch: 9 },
  { name: 'G', letter: 'G', quality: 'major', pitch: 7 },
  { name: 'E', letter: 'E', quality: 'major', pitch: 4 },
  { name: 'Em', letter: 'E', quality: 'minor', pitch: 4 },
  { name: 'D', letter: 'D', quality: 'major', pitch: 2 },
  { name: 'Dm', letter: 'D', quality: 'minor', pitch: 2 }
];

/**
 * Regras do quiz "Intervalos nos acordes": quais shapes e graus existem, como sortear as perguntas e como
 * corrigir. Não guarda estado de sessão nem toca áudio.
 */
@Injectable({ providedIn: 'root' })
export class ChordQuizService {
  private readonly caged = inject(CagedService);

  readonly questionsPerSession = 10;

  readonly shapes = SHAPES;

  readonly degrees: readonly AskedDegree[] = ['root', 'third', 'fifth'];

  /**
   * Sorteia `total` perguntas entre os três graus dos shapes escolhidos. Nenhuma combinação se repete enquanto
   * houver outra ainda não perguntada (ver `drawInRounds`).
   */
  generateQuestions(
    shapes: readonly QuizShape[],
    total = this.questionsPerSession,
    random: () => number = Math.random
  ): ChordQuizQuestion[] {
    const combinations = shapes.flatMap(shape => this.degrees.map(asked => this.question(shape, asked)));
    return drawInRounds(combinations, total, random);
  }

  evaluate(question: ChordQuizQuestion, chosen: Iterable<number>): ChordQuizAnswer {
    const marked = [...new Set(chosen)].sort((a, b) => a - b);
    const hits = marked.filter(string => question.targets.includes(string));
    const wrong = marked.filter(string => !question.targets.includes(string));
    const missed = question.targets.filter(string => !marked.includes(string));
    return { question, chosen: marked, hits, wrong, missed, correct: !wrong.length && !missed.length };
  }

  summarize(answers: readonly ChordQuizAnswer[]): ChordQuizSummary {
    return summarizeAnswers(answers);
  }

  private question(shape: QuizShape, asked: AskedDegree): ChordQuizQuestion {
    const form = this.caged.forms(shape.pitch, shape.quality).find(candidate => candidate.letter === shape.letter)!;
    const degree: CagedDegree =
      asked === 'root' ? 'T' : asked === 'fifth' ? '5J' : shape.quality === 'minor' ? '3m' : '3M';
    const targets = form.strings.flatMap((note, index) => (note?.degree === degree ? [index + 1] : []));
    return { shape, form, asked, degree, targets };
  }
}

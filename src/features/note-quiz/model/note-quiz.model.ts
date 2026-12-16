import { Note } from 'entities/theory/model/fretboard.const';

/**
 * Corda do quiz. `number` é a numeração exibida (1ª = mais aguda entre as cordas em uso);
 * `id` é a identidade fixa da corda, independente da quantidade de cordas escolhida.
 */
export interface QuizString {
  id: string;
  number: string;
  label: string;
  startNote: number;
}

export interface QuizQuestion {
  string: QuizString;
  fret: number;
  answer: Note;
}

export interface QuizAnswer {
  question: QuizQuestion;
  chosen: Note;
  correct: boolean;
  seconds: number;
}

/** Opção de resposta: acidentes equivalentes ficam juntos (ex.: C#/Db), com o nome em solfejo. */
export interface NoteOption {
  note: Note;
  abc: string;
  solfege: string;
}

export interface QuizSummary {
  correctCount: number;
  /** Tempo médio de resposta, em segundos; 0 quando não há respostas. */
  averageSeconds: number;
  mistakes: QuizAnswer[];
}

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

/**
 * Tipo de pergunta: `note` mostra a posição (corda + casa) e pede a nota; `position` mostra a corda e a nota
 * e pede a casa (o usuário toca no braço). A configuração escolhe um ou os dois; com os dois, o tipo é sorteado por pergunta.
 */
export type QuizQuestionKind = 'note' | 'position';

export interface QuizQuestion {
  kind: QuizQuestionKind;
  string: QuizString;
  /** Casa sorteada (0 = corda solta). Em `position` só serve de origem da nota; qualquer casa com essa nota acerta. */
  fret: number;
  answer: Note;
}

export interface QuizAnswer {
  question: QuizQuestion;
  /** Nota respondida; em `position`, a nota da casa tocada. */
  chosen: Note;
  /** Casa tocada (só em `position`). */
  chosenFret?: number;
  correct: boolean;
  seconds: number;
}

/** Opção de resposta: acidentes equivalentes ficam juntos (ex.: C#/Db). */
export interface NoteOption {
  note: Note;
  abc: string;
}

export interface QuizSummary {
  correctCount: number;
  /** Tempo médio de resposta, em segundos; 0 quando não há respostas. */
  averageSeconds: number;
  mistakes: QuizAnswer[];
}

import type { SessionSummary } from 'shared/lib/quiz-draw';
import { CagedDegree, CagedForm, CagedQuality } from 'entities/theory/model/caged.model';

export type CagedLetter = CagedForm['letter'];

/** Shape aberto que pode ser perguntado. O que se decora é o desenho, então ele não muda de tom. */
export interface QuizShape {
  /** `C`, `Am`… */
  name: string;
  letter: CagedLetter;
  quality: CagedQuality;
  /** Altura da tônica do acorde aberto, em semitons acima de C. */
  pitch: number;
}

/** Grau perguntado, sem distinguir maior de menor: `third` é a `3M` ou a `3m`, conforme o shape. */
export type AskedDegree = 'root' | 'third' | 'fifth';

export interface ChordQuizQuestion {
  shape: QuizShape;
  /** O desenho do shape na posição aberta. */
  form: CagedForm;
  asked: AskedDegree;
  /** O grau perguntado como existe neste shape (`T`, `3M`, `3m` ou `5J`). */
  degree: CagedDegree;
  /** Cordas (1 = mais aguda) cuja nota tem o grau perguntado. Cada corda tem no máximo uma nota na forma. */
  targets: readonly number[];
}

export interface ChordQuizAnswer {
  question: ChordQuizQuestion;
  /** Cordas marcadas, em ordem crescente. */
  chosen: readonly number[];
  /** Marcadas e certas. */
  hits: readonly number[];
  /** Marcadas e erradas. */
  wrong: readonly number[];
  /** Certas que ficaram sem marcar. */
  missed: readonly number[];
  /** Certa só quando todas as notas do grau foram marcadas e nenhuma outra. */
  correct: boolean;
}

export type ChordQuizSummary = SessionSummary<ChordQuizAnswer>;

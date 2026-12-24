import type { SessionSummary } from 'shared/lib/quiz-draw';
import { CagedDegree, CagedForm, CagedQuality } from 'entities/theory/model/caged.model';

/** Acorde que pode ser perguntado: tônica (semitons acima de C), tipo e cifra (`Db`, `C#m`). */
export interface QuizChord {
  pitch: number;
  quality: CagedQuality;
  name: string;
}

/** Filtro da configuração "Tipo de acorde". */
export type ChordQualityFilter = CagedQuality | 'both';

/** Grau perguntado, sem distinguir maior de menor: `third` é a `3M` ou a `3m`, conforme o acorde. */
export type AskedDegree = 'root' | 'third' | 'fifth';

export type CagedLetter = CagedForm['letter'];

export interface ChordQuizQuestion {
  chord: QuizChord;
  /** A forma CAGED já movida para o acorde. */
  form: CagedForm;
  asked: AskedDegree;
  /** O grau perguntado como existe neste acorde (`T`, `3M`, `3m` ou `5J`). */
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
  seconds: number;
}

export type ChordQuizSummary = SessionSummary<ChordQuizAnswer>;

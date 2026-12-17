/** Identificador de cada tipo de acorde ensinado nas aulas. */
export type ChordTypeId =
  | 'major' | 'minor' | 'dim' | 'aug' | 'sus2' | 'sus4' | 'power'
  | 'dom7' | 'maj7' | 'min7' | 'm7b5';

/** Uma nota do acorde: o grau (1 = tônica, 3 = terça…), a distância da tônica em semitons e o rótulo exibido (`1`, `♭3`, `5`…). */
export interface ChordTone {
  degree: number;
  semitones: number;
  label: string;
}

/** Um tipo de acorde: a "receita" (fórmula) que vale para qualquer tônica. */
export interface ChordType {
  id: ChordTypeId;
  name: string;
  /** Sufixo da cifra: `''` (maior), `m`, `dim`, `7`, `maj7`… */
  suffix: string;
  tones: readonly ChordTone[];
  /** Descrição curta do som, em pt-BR. */
  sound: string;
}

/** Função de um acorde dentro do tom. */
export type HarmonicFunction = 'tonic' | 'subdominant' | 'dominant';

/** Um grau do campo harmônico maior, com o acorde de 3 e de 4 notas já calculados. */
export interface FieldDegree {
  /** 1 a 7. */
  degree: number;
  /** Numeral romano: maiúsculo = maior, minúsculo = menor, `°` = diminuto. */
  roman: string;
  triad: string;
  triadNotes: readonly string[];
  seventh: string;
  seventhNotes: readonly string[];
  quality: 'major' | 'minor' | 'dim';
  function: HarmonicFunction;
  /** `true` nos acordes principais de cada função (I, IV, V); `false` nos substitutos. */
  main: boolean;
}

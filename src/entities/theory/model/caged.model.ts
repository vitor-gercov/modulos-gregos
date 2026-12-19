/** Papel de uma nota dentro do acorde maior: tônica, terça maior ou quinta justa (símbolos de `INTERVAL_NAMES`). */
export type CagedDegree = 'T' | '3M' | '5J';

/** Nota tocada numa corda: a casa e o papel dela no acorde. */
export interface CagedNote {
  fret: number;
  degree: CagedDegree;
}

/** Uma das cinco formas de acorde do sistema CAGED, movida pelo braço até soar como C maior. */
export interface CagedForm {
  /** Letra da forma (nome do acorde aberto que a origina): `C`, `A`, `G`, `E` ou `D`. */
  letter: 'C' | 'A' | 'G' | 'E' | 'D';
  /** Corda (numeração de 6 cordas, 1 = mais aguda) em que fica a tônica mais grave da forma. */
  rootString: 4 | 5 | 6;
  /** Casa da tônica mais grave no exemplo em C. */
  rootFret: number;
  /** Primeira casa ocupada pela forma no exemplo em C. */
  fromFret: number;
  /** Última casa ocupada pela forma no exemplo em C. */
  toFret: number;
  /** Notas por corda, da 1ª (mais aguda) à 6ª (mais grave); `null` = corda não tocada. */
  strings: readonly (CagedNote | null)[];
}

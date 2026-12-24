/** Papel de uma nota dentro do acorde: tônica, terça (maior ou menor) ou quinta justa (símbolos de `INTERVAL_NAMES`). */
export type CagedDegree = 'T' | '3M' | '3m' | '5J';

export type CagedQuality = 'major' | 'minor';

/** Nota tocada numa corda: a casa e o papel dela no acorde. */
export interface CagedNote {
  fret: number;
  degree: CagedDegree;
}

/** Uma das cinco formas de acorde do sistema CAGED, movida pelo braço até soar como o acorde pedido. */
export interface CagedForm {
  /** Letra da forma (nome do acorde aberto que a origina): `C`, `A`, `G`, `E` ou `D`. */
  letter: 'C' | 'A' | 'G' | 'E' | 'D';
  /** Corda (numeração de 6 cordas, 1 = mais aguda) em que fica a tônica mais grave da forma. */
  rootString: 4 | 5 | 6;
  /** Casa da tônica mais grave. */
  rootFret: number;
  /** Primeira casa ocupada pela forma. */
  fromFret: number;
  /** Última casa ocupada pela forma. */
  toFret: number;
  /** Notas por corda, da 1ª (mais aguda) à 6ª (mais grave); `null` = corda não tocada. */
  strings: readonly (CagedNote | null)[];
}

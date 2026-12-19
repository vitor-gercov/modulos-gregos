/** Posição no braço: `string` vai de 1 (mais aguda) a 6 (mais grave); `fret` 0 é a corda solta. */
export interface FretboardSpot {
  string: number;
  fret: number;
}

/** Atalho entre duas posições do braço que soam a mesma nota (em oitavas iguais ou diferentes). */
export interface FretboardShortcut {
  from: FretboardSpot;
  to: FretboardSpot;
}

/** Papel de uma marcação no diagrama: ponto de partida, ponto de chegada ou nota de referência. */
export type FretboardMarkRole = 'origin' | 'target' | 'neutral';

export interface FretboardMark extends FretboardSpot {
  role: FretboardMarkRole;
}

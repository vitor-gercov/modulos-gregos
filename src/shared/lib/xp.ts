// Regras de nível e XP (RN-XP). Funções puras, sem estado.

export interface LevelProgress {
  /** Nível atual, a partir de 1. */
  level: number;
  /** XP já juntado dentro do nível atual. */
  current: number;
  /** XP que o nível atual pede para passar. */
  required: number;
}

/** XP para passar do nível: 100 do 1 ao 10, e mais 10 a cada 10 níveis (110 do 11 ao 20, 120 do 21 ao 30…). */
export function xpToPass(level: number): number {
  return 100 + Math.floor((level - 1) / 10) * 10;
}

/** Nível e progresso correspondentes a um total de XP. */
export function levelProgress(totalXp: number): LevelProgress {
  let level = 1;
  let current = totalXp;
  while (current >= xpToPass(level)) {
    current -= xpToPass(level);
    level++;
  }
  return { level, current, required: xpToPass(level) };
}

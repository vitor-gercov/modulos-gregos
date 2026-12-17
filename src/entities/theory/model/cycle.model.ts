/** Sentido de leitura do círculo: `fifths` sobe de quinta em quinta (horário), `fourths` de quarta em quarta (anti-horário). */
export type CycleDirection = 'fifths' | 'fourths';

/**
 * Uma tonalidade maior do círculo, com a armadura de clave e a relativa menor.
 * Cada campo é uma lista porque o "pé" do círculo tem dois nomes para a mesma nota (F# e Gb).
 */
export interface CycleKey {
  /** Tônica maior, em cifra. Mais de um item = grafias enarmônicas. */
  majors: readonly string[];
  /** Armadura de clave (`0`, `1#`, `2b`…), na mesma ordem de `majors`. */
  signatures: readonly string[];
  /** Relativa menor, na mesma ordem de `majors`. */
  minors: readonly string[];
}

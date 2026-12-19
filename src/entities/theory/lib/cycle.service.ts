import { Injectable } from '@angular/core';
import { CycleDirection, CycleKey } from '../model/cycle.model';

/**
 * Ciclo das quintas e das quartas: o mesmo círculo de 12 tonalidades lido em sentidos opostos.
 * Os dados são imutáveis e não há estado do usuário; as aulas e o diagrama só consultam este serviço.
 */
@Injectable({ providedIn: 'root' })
export class CycleService {
  /** Tonalidades maiores em ordem de quintas, a partir de C (sentido horário no círculo). */
  private readonly circle: readonly CycleKey[] = [
    { majors: ['C'], signatures: ['0'], minors: ['Am'] },
    { majors: ['G'], signatures: ['1#'], minors: ['Em'] },
    { majors: ['D'], signatures: ['2#'], minors: ['Bm'] },
    { majors: ['A'], signatures: ['3#'], minors: ['F#m'] },
    { majors: ['E'], signatures: ['4#'], minors: ['C#m'] },
    { majors: ['B'], signatures: ['5#'], minors: ['G#m'] },
    { majors: ['F#', 'Gb'], signatures: ['6#', '6b'], minors: ['D#m', 'Ebm'] },
    { majors: ['Db'], signatures: ['5b'], minors: ['Bbm'] },
    { majors: ['Ab'], signatures: ['4b'], minors: ['Fm'] },
    { majors: ['Eb'], signatures: ['3b'], minors: ['Cm'] },
    { majors: ['Bb'], signatures: ['2b'], minors: ['Gm'] },
    { majors: ['F'], signatures: ['1b'], minors: ['Dm'] }
  ];

  /** Ordem em que os sustenidos entram na armadura: é o ciclo das quintas começando no F. */
  private readonly sharpsOrder: readonly string[] = ['F#', 'C#', 'G#', 'D#', 'A#', 'E#', 'B#'];

  /** Ordem em que os bemóis entram na armadura: é o ciclo das quartas começando no B. */
  private readonly flatsOrder: readonly string[] = ['Bb', 'Eb', 'Ab', 'Db', 'Gb', 'Cb', 'Fb'];

  /** Tonalidades de quinta em quinta, a partir de C: C G D A E B F# Db Ab Eb Bb F. */
  fifths(): readonly CycleKey[] {
    return this.circle;
  }

  /** Tonalidades de quarta em quarta, a partir de C: C F Bb Eb Ab Db Gb B E A D G. */
  fourths(): readonly CycleKey[] {
    return [this.circle[0], ...this.circle.slice(1).reverse()];
  }

  /** Tonalidades na ordem de leitura do sentido escolhido. */
  steps(direction: CycleDirection): readonly CycleKey[] {
    return direction === 'fifths' ? this.fifths() : this.fourths();
  }

  /** Quantos semitons (e casas, na mesma corda) cada passo avança: quinta justa = 7, quarta justa = 5. */
  semitonesPerStep(direction: CycleDirection): number {
    return direction === 'fifths' ? 7 : 5;
  }

  /** Sustenidos da armadura, na ordem em que entram (F# C# G# D# A# E# B#). */
  sharps(): readonly string[] {
    return this.sharpsOrder;
  }

  /** Bemóis da armadura, na ordem em que entram (Bb Eb Ab Db Gb Cb Fb). */
  flats(): readonly string[] {
    return this.flatsOrder;
  }
}

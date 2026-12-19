import { Component, computed, inject, input } from '@angular/core';
import { CycleService } from '../../lib/cycle.service';
import { CycleDirection } from '../../model/cycle.model';

const SIZE = 320;
const CENTER = SIZE / 2;
/** Raio da circunferência onde ficam as 12 notas. */
const NOTE_RING = 118;
/** Raio de cada bolinha de nota. */
const NOTE_RADIUS = 21;
/** Raio da circunferência onde fica a armadura de clave (nº de sustenidos ou bemóis). */
const SIGNATURE_RING = 78;
/** Raio da seta circular do centro. */
const ARROW_RING = 42;

interface CycleNode {
  /** Linhas do nome da nota (duas quando há grafia enarmônica, como F# / Gb). */
  noteLines: readonly string[];
  signature: string;
  x: number;
  y: number;
  signatureX: number;
  signatureY: number;
  start: boolean;
}

/**
 * Diagrama circular do ciclo das quintas ou das quartas. É o **mesmo círculo** nos dois sentidos
 * (C no topo, quintas no sentido horário), então só mudam a seta do centro, o rótulo e a ordem de leitura.
 * Mostra a armadura de clave dentro do círculo e a sequência de notas logo abaixo, em texto.
 */
@Component({
  selector: 'app-cycle-diagram',
  templateUrl: './cycle-diagram.component.html',
  styleUrl: './cycle-diagram.component.css'
})
export class CycleDiagramComponent {
  private readonly cycles = inject(CycleService);

  readonly direction = input.required<CycleDirection>();

  protected readonly size = SIZE;
  protected readonly noteRadius = NOTE_RADIUS;

  /** Notas do círculo, sempre na mesma posição (a ordem das quintas, no sentido horário). */
  protected readonly nodes = computed<CycleNode[]>(() =>
    this.cycles.fifths().map((key, position) => {
      const angle = this.angle(position);
      return {
        noteLines: key.majors,
        signature: key.signatures.join('/'),
        x: this.round(CENTER + NOTE_RING * Math.cos(angle)),
        y: this.round(CENTER + NOTE_RING * Math.sin(angle)),
        signatureX: this.round(CENTER + SIGNATURE_RING * Math.cos(angle)),
        signatureY: this.round(CENTER + SIGNATURE_RING * Math.sin(angle)),
        start: position === 0
      };
    })
  );

  /** Sequência de leitura, na ordem do sentido escolhido (C G D A… ou C F Bb Eb…). */
  protected readonly sequence = computed(() =>
    this.cycles.steps(this.direction()).map(key => key.majors.join('/'))
  );

  protected readonly title = computed(() => (this.direction() === 'fifths' ? 'Quintas' : 'Quartas'));

  protected readonly step = computed(() => `+${this.cycles.semitonesPerStep(this.direction())} semitons`);

  /** Seta circular do centro; no ciclo das quartas ela é espelhada (anti-horária). */
  protected readonly arrow = computed(() => {
    const start = this.arrowAngle(-110);
    const end = this.arrowAngle(180);
    const tip = this.point(end, ARROW_RING);
    const tangent = { x: -Math.sin(end), y: Math.cos(end) };
    const normal = { x: Math.cos(end), y: Math.sin(end) };
    const front = { x: tip.x + tangent.x * 6, y: tip.y + tangent.y * 6 };
    const left = { x: tip.x + normal.x * 4.5, y: tip.y + normal.y * 4.5 };
    const right = { x: tip.x - normal.x * 4.5, y: tip.y - normal.y * 4.5 };
    const from = this.point(start, ARROW_RING);
    return {
      line: `M ${from.x} ${from.y} A ${ARROW_RING} ${ARROW_RING} 0 1 1 ${tip.x} ${tip.y}`,
      head: `${front.x},${front.y} ${left.x},${left.y} ${right.x},${right.y}`,
      transform: this.direction() === 'fifths' ? '' : `translate(${SIZE} 0) scale(-1 1)`
    };
  });

  protected readonly ariaLabel = computed(() => {
    const name = this.direction() === 'fifths' ? 'Ciclo das quintas' : 'Ciclo das quartas';
    const sense = this.direction() === 'fifths' ? 'no sentido horário' : 'no sentido anti-horário';
    return `${name}, ${sense}: ${this.sequence().join(', ')}, e volta ao C.`;
  });

  /** Ângulo (rad) da posição `position` do círculo: C no topo e as quintas no sentido horário. */
  private angle(position: number): number {
    return ((-90 + position * 30) * Math.PI) / 180;
  }

  private arrowAngle(degrees: number): number {
    return (degrees * Math.PI) / 180;
  }

  private point(angle: number, radius: number): { x: number; y: number } {
    return { x: this.round(CENTER + radius * Math.cos(angle)), y: this.round(CENTER + radius * Math.sin(angle)) };
  }

  private round(value: number): number {
    return Math.round(value * 100) / 100;
  }
}

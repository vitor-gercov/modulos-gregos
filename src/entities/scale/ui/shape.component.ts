import { Component, Input } from '@angular/core';
import { Shape } from '../model';
import { CardComponent } from 'shared/ui/card/card.component';

/** Casas com marcação (bolinha) no espelho; a 12ª e a 24ª levam duas. */
const SINGLE_INLAYS = [3, 5, 7, 9, 15, 17, 19, 21];
const DOUBLE_INLAYS = [12, 24];

@Component({
  selector: 'app-shape',
  imports: [CardComponent],
  templateUrl: './shape.component.html',
  styleUrl: './shape.component.css'
})
export class ShapeComponent {
  @Input({ required: true }) shape!: Shape;
  @Input() tonic: string = '';
  @Input() stringCount: number = 6;

  /** Cordas exibidas (as mais graves, conforme a preferência de nº de cordas). */
  get strings() {
    return this.shape.guitarStrings.slice(-this.stringCount);
  }

  /** Espelhado (canhoto): os números das casas aparecem em ordem decrescente. */
  get mirrored(): boolean {
    const frets = this.shape.frets.map(Number);
    return frets.length > 1 && frets[0] > frets[frets.length - 1];
  }

  /** Espessura da corda em px: as agudas são finas, as graves grossas (sempre da mais fina p/ a mais grossa). */
  stringWidth(index: number): number {
    const fromTop = index + (6 - this.strings.length);
    return 1 + fromTop * 0.4;
  }

  inlay(fret: string): 'single' | 'double' | null {
    const n = Number(fret);
    if (DOUBLE_INLAYS.includes(n)) return 'double';
    return SINGLE_INLAYS.includes(n) ? 'single' : null;
  }
}

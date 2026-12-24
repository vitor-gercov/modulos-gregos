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
  styleUrls: ['../../../shared/ui/neck/neck-grid.css', '../../../shared/ui/neck/neck-notes.css', './shape.component.css']
})
export class ShapeComponent {
  @Input({ required: true }) shape!: Shape;
  @Input() tonic: string = '';
  @Input() stringCount: number = 6;
  /** Força o espelhamento (canhoto) quando as casas não são números reais. `null` = deduz pelas casas. */
  @Input() mirror: boolean | null = null;
  /** Esconde a numeração das casas (shapes de exemplo, que valem em qualquer posição do braço). */
  @Input() showFretNumbers: boolean = true;
  /** Linhas são as cordas mais agudas (1ª, 2ª…), e não as últimas das 6. Afeta só a espessura das cordas. */
  @Input() alignTop: boolean = false;

  /** Cordas exibidas (as mais graves, conforme a preferência de nº de cordas). */
  get strings() {
    return this.shape.guitarStrings.slice(-this.stringCount);
  }

  /** Espelhado (canhoto): os números das casas aparecem em ordem decrescente. */
  get mirrored(): boolean {
    if (this.mirror !== null) return this.mirror;
    const frets = this.shape.frets.map(Number);
    return frets.length > 1 && frets[0] > frets[frets.length - 1];
  }

  /** Espessura da corda em px: as agudas são finas, as graves grossas (sempre da mais fina p/ a mais grossa). */
  stringWidth(index: number): number {
    const fromTop = index + (this.alignTop ? 0 : 6 - this.strings.length);
    return 1 + fromTop * 0.4;
  }

  /**
   * Texto alternativo do diagrama (o leitor de tela não enxerga a posição das notas): título do shape e, por corda,
   * as notas com a casa. Com os números de casa visíveis as notas vêm da casa menor para a maior, também no espelhado.
   */
  get description(): string {
    const strings = this.strings;
    const firstNumber = this.alignTop ? 1 : 7 - strings.length;
    const rows = strings.map((guitarString, index) => {
      const notes = guitarString.notes
        .map((note, column) => ({ note, fret: this.shape.frets[column] }))
        .filter(item => item.note !== '');
      if (this.showFretNumbers) notes.sort((a, b) => Number(a.fret) - Number(b.fret));
      const text = notes.map(item => (this.showFretNumbers ? `${item.note} na casa ${item.fret}` : item.note));
      return text.length > 0 ? `${firstNumber + index}ª corda: ${text.join(', ')}` : '';
    });
    return [`Braço com o ${this.shape.title}`, ...rows.filter(Boolean)].join('. ');
  }

  inlay(fret: string): 'single' | 'double' | null {
    const n = Number(fret);
    if (DOUBLE_INLAYS.includes(n)) return 'double';
    return SINGLE_INLAYS.includes(n) ? 'single' : null;
  }
}

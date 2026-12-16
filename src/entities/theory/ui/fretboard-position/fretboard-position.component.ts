import { Component, computed, inject, input } from '@angular/core';
import { PreferencesService } from 'shared/lib/preferences.service';

const FRET_COUNT = 13; // casas 0 (corda solta) a 12
const TOTAL_STRINGS = 6;
const SINGLE_INLAYS = [3, 5, 7, 9];
const DOUBLE_INLAYS = [12];

export interface FretboardPositionString {
  /** Número exibido ao lado da corda (ex.: "4ª"). */
  number: string;
  /** Nome da corda solta (ex.: "D"); não é exibido, para não entregar a resposta. */
  label: string;
}

/**
 * Braço com **uma** posição marcada (corda + casa), no mesmo visual dos shapes e do mapa do braço.
 * Serve de apoio visual aos exercícios de encontrar a nota: a marcação mostra "?" até que a nota seja
 * informada em `note`. Segue a mão da preferência global (canhoto espelha o braço).
 */
@Component({
  selector: 'app-fretboard-position',
  templateUrl: './fretboard-position.component.html',
  styleUrl: './fretboard-position.component.css'
})
export class FretboardPositionComponent {
  private readonly preferences = inject(PreferencesService);

  /** Cordas exibidas, da mais aguda (topo) à mais grave. */
  readonly strings = input.required<readonly FretboardPositionString[]>();
  /** Índice, em `strings`, da corda marcada. */
  readonly stringIndex = input.required<number>();
  /** Casa marcada (0 = corda solta). */
  readonly fret = input.required<number>();
  /** Nota a mostrar na marcação; `null` mantém o "?". */
  readonly note = input<string | null>(null);

  readonly fretCount = FRET_COUNT;
  readonly mirrored = computed(() => this.preferences.dominantHand() === 'left_handed');

  /** Casas na ordem de exibição: crescente para destros, decrescente (espelhada) para canhotos. */
  readonly frets = computed(() => {
    const frets = Array.from({ length: FRET_COUNT }, (_, fret) => fret);
    return this.mirrored() ? frets.reverse() : frets;
  });

  readonly ariaLabel = computed(() => {
    const string = this.strings()[this.stringIndex()];
    const fret = this.fret();
    return `Braço com a posição marcada: corda ${string?.number ?? ''}, ${fret === 0 ? 'corda solta' : 'casa ' + fret}`;
  });

  /** Espessura da corda em px: as agudas são finas, as graves grossas (as cordas exibidas são as mais graves das 6). */
  stringWidth(index: number): number {
    return 1 + (index + TOTAL_STRINGS - this.strings().length) * 0.4;
  }

  inlay(fret: number): 'single' | 'double' | null {
    if (DOUBLE_INLAYS.includes(fret)) return 'double';
    return SINGLE_INLAYS.includes(fret) ? 'single' : null;
  }
}

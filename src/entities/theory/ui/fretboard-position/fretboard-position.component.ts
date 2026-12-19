import { Component, computed, inject, input, output } from '@angular/core';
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

/** Marcação extra na corda marcada, usada para revelar o resultado de uma escolha feita no braço. */
export interface FretboardPositionMark {
  fret: number;
  /** Nota mostrada na bolinha. */
  note: string;
  state: 'correct' | 'wrong';
}

/**
 * Braço com **uma** posição marcada (corda + casa), no mesmo visual dos shapes e do mapa do braço.
 * Serve de apoio visual aos exercícios de encontrar a nota: a marcação mostra "?" até que a nota seja
 * informada em `note`. Segue a mão da preferência global (canhoto espelha o braço).
 *
 * Também serve ao exercício inverso (achar a casa de uma nota): sem `fret`, com `pickable` as casas da corda
 * marcada viram botões (`fretPick` emite a casa tocada) e `marks` revela acertos e erros depois da resposta.
 */
@Component({
  selector: 'app-fretboard-position',
  templateUrl: './fretboard-position.component.html',
  styleUrls: ['../../../../shared/ui/neck/neck-grid.css', '../../../../shared/ui/neck/neck-grid-labeled.css', './fretboard-position.component.css']
})
export class FretboardPositionComponent {
  private readonly preferences = inject(PreferencesService);

  /** Cordas exibidas, da mais aguda (topo) à mais grave. */
  readonly strings = input.required<readonly FretboardPositionString[]>();
  /** Índice, em `strings`, da corda marcada. */
  readonly stringIndex = input.required<number>();
  /** Casa marcada (0 = corda solta); `null` quando a pergunta é justamente achar a casa. */
  readonly fret = input<number | null>(null);
  /** Nota a mostrar na marcação; `null` mantém o "?". */
  readonly note = input<string | null>(null);
  /** As casas da corda marcada podem ser tocadas para responder. */
  readonly pickable = input(false);
  /** Casas reveladas (acerto/erro) na corda marcada. */
  readonly marks = input<readonly FretboardPositionMark[]>([]);

  /** Casa tocada pelo usuário (só com `pickable`). */
  readonly fretPick = output<number>();

  readonly fretCount = FRET_COUNT;
  readonly mirrored = this.preferences.isLeftHanded;

  /** Casas na ordem de exibição: crescente para destros, decrescente (espelhada) para canhotos. */
  readonly frets = computed(() => {
    const frets = Array.from({ length: FRET_COUNT }, (_, fret) => fret);
    return this.mirrored() ? frets.reverse() : frets;
  });

  readonly marksByFret = computed(() => new Map(this.marks().map(mark => [mark.fret, mark])));

  readonly ariaLabel = computed(() => {
    const string = this.strings()[this.stringIndex()];
    const fret = this.fret();
    if (fret === null) return `Braço com a corda ${string?.number ?? ''} em destaque`;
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

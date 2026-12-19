import { Component, computed, inject, input } from '@angular/core';
import { PreferencesService } from 'shared/lib/preferences.service';
import { FretboardShortcutsService } from '../../lib/fretboard-shortcuts.service';
import { Note } from '../../model/fretboard.const';
import { FretboardMark, FretboardMarkRole, FretboardShortcut, FretboardSpot } from '../../model/fretboard-shortcuts.model';

const SINGLE_INLAYS = [3, 5, 7, 9];
const DOUBLE_INLAYS = [12];
/** Cordas na ordem do diagrama: da mais aguda (topo) à mais grave. */
const STRINGS = [1, 2, 3, 4, 5, 6].map(number => ({ number, label: `${number}ª` }));

interface PlacedMark {
  role: FretboardMarkRole;
  note: Note;
}

/**
 * Braço com **várias** posições destacadas e, opcionalmente, uma linha tracejada ligando a partida à chegada
 * de cada atalho. Mostra sempre o nome da nota (calculado na afinação padrão). Mesmo visual dos shapes e do
 * mapa do braço; segue a mão da preferência global (canhoto espelha o braço).
 */
@Component({
  selector: 'app-fretboard-highlight',
  templateUrl: './fretboard-highlight.component.html',
  styleUrls: ['../../../../shared/ui/neck/neck-grid.css', '../../../../shared/ui/neck/neck-grid-labeled.css', './fretboard-highlight.component.css']
})
export class FretboardHighlightComponent {
  private readonly preferences = inject(PreferencesService);
  private readonly fretboard = inject(FretboardShortcutsService);

  /** Atalhos a desenhar: partida, chegada e a linha entre elas. */
  readonly shortcuts = input<readonly FretboardShortcut[]>([]);
  /** Marcações avulsas (referências, âncoras…), sem linha. */
  readonly marks = input<readonly FretboardMark[]>([]);
  /** Última casa exibida (a casa 0 é a corda solta). */
  readonly lastFret = input(12);

  readonly strings = STRINGS;
  readonly mirrored = this.preferences.isLeftHanded;
  readonly cols = computed(() => this.lastFret() + 1);

  /** Casas na ordem de exibição: crescente para destros, decrescente (espelhada) para canhotos. */
  readonly frets = computed(() => {
    const frets = Array.from({ length: this.cols() }, (_, fret) => fret);
    return this.mirrored() ? frets.reverse() : frets;
  });

  /** Marcações por posição. Partida e chegada vencem as de referência na mesma casa. */
  private readonly placed = computed(() => {
    const placed = new Map<string, PlacedMark>();
    const place = (spot: FretboardSpot, role: FretboardMarkRole) =>
      placed.set(this.key(spot.string, spot.fret), { role, note: this.fretboard.noteAt(spot) });
    this.marks().forEach(mark => place(mark, mark.role));
    this.shortcuts().forEach(shortcut => {
      place(shortcut.from, 'origin');
      place(shortcut.to, 'target');
    });
    return placed;
  });

  /** Linhas dos atalhos, em unidades do diagrama (1 casa de largura, 1 corda de altura). */
  readonly links = computed(() =>
    this.shortcuts().map(({ from, to }) => ({
      x1: this.column(from.fret) + 0.5,
      y1: from.string - 0.5,
      x2: this.column(to.fret) + 0.5,
      y2: to.string - 0.5
    }))
  );

  private readonly markedFrets = computed(() => {
    const frets = new Set<number>();
    this.placedSpots().forEach(spot => frets.add(spot.fret));
    return frets;
  });

  readonly ariaLabel = computed(() => {
    const spots = this.placedSpots().map(spot => {
      const mark = this.markAt(spot.string, spot.fret);
      return `corda ${spot.string}, ${spot.fret === 0 ? 'solta' : 'casa ' + spot.fret}: ${mark?.note}`;
    });
    return `Braço com posições destacadas: ${spots.join('; ')}`;
  });

  markAt(string: number, fret: number): PlacedMark | undefined {
    return this.placed().get(this.key(string, fret));
  }

  isMarkedFret(fret: number): boolean {
    return this.markedFrets().has(fret);
  }

  stringWidth(index: number): number {
    return 1 + index * 0.4;
  }

  inlay(fret: number): 'single' | 'double' | null {
    if (DOUBLE_INLAYS.includes(fret)) return 'double';
    return SINGLE_INLAYS.includes(fret) ? 'single' : null;
  }

  private placedSpots(): FretboardSpot[] {
    return [...this.placed().keys()].map(key => {
      const [string, fret] = key.split('-').map(Number);
      return { string, fret };
    });
  }

  private column(fret: number): number {
    return this.frets().indexOf(fret);
  }

  private key(string: number, fret: number): string {
    return `${string}-${fret}`;
  }
}

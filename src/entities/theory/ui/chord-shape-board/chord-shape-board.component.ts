import { Component, computed, inject, input, output } from '@angular/core';
import { PreferencesService } from 'shared/lib/preferences.service';
import { CagedDegree, CagedForm } from '../../model/caged.model';
import { GUITAR_STRINGS } from '../../model/fretboard.const';

/** Menos colunas que isso deixa o braço largo demais e com cara de recorte. */
const MIN_COLUMNS = 4;
const SINGLE_INLAYS = [3, 5, 7, 9, 15];
const DOUBLE_INLAYS = [12];

/**
 * `answer`: a pessoa marca as bolinhas, sem rótulo. `correction`: mostra o que acertou, errou e faltou.
 * `degrees`: cada bolinha ganha o nome e a cor do grau.
 */
export type ChordBoardView = 'answer' | 'correction' | 'degrees';

type Verdict = 'hit' | 'wrong' | 'missed' | null;

const VERDICTS: Record<Exclude<Verdict, null>, { symbol: string; text: string }> = {
  hit: { symbol: '✓', text: 'acertou' },
  wrong: { symbol: '✕', text: 'marcada errada' },
  missed: { symbol: '!', text: 'faltou marcar' }
};

const DEGREE_NAMES: Record<CagedDegree, string> = {
  T: 'tônica', '3M': 'terça maior', '3m': 'terça menor', '5J': 'quinta justa'
};

interface BoardNote {
  /** Corda, de 1 (mais aguda) a 6. */
  string: number;
  degree: CagedDegree;
  marked: boolean;
  verdict: Verdict;
  text: string;
  label: string;
}

/**
 * Shape de acorde com uma bolinha **clicável** em cada nota, no mesmo visual dos shapes. Só desenha e avisa o
 * toque: o que está marcado e o que era certo vêm de fora. Segue a mão da preferência global (canhoto espelha).
 */
@Component({
  selector: 'app-chord-shape-board',
  templateUrl: './chord-shape-board.component.html',
  styleUrls: [
    '../../../../shared/ui/neck/neck-grid.css',
    '../../../../shared/ui/neck/neck-notes.css',
    '../../../../shared/ui/neck/neck-grid-labeled.css',
    './chord-shape-board.component.css'
  ]
})
export class ChordShapeBoardComponent {
  private readonly preferences = inject(PreferencesService);

  readonly form = input.required<CagedForm>();
  /** Cordas marcadas (1–6). */
  readonly selected = input<readonly number[]>([]);
  /** Cordas certas; só é usado na correção. */
  readonly targets = input<readonly number[]>([]);
  readonly view = input<ChordBoardView>('answer');
  readonly showFretNumbers = input(true);

  /** Corda da bolinha tocada (só na visão `answer`). */
  readonly noteToggle = output<number>();

  readonly mirrored = this.preferences.isLeftHanded;
  readonly strings = GUITAR_STRINGS;

  /** Casas na ordem de exibição; espelhadas para canhotos. */
  readonly frets = computed(() => {
    const { fromFret, toFret } = this.form();
    const length = Math.max(MIN_COLUMNS, toFret - fromFret + 1);
    const frets = Array.from({ length }, (_, index) => fromFret + index);
    return this.mirrored() ? frets.reverse() : frets;
  });

  /** Uma linha por corda, da 1ª à 6ª; cada casa tem a nota dela ou `null`. */
  readonly rows = computed(() => {
    const frets = this.frets();
    return this.form().strings.map((note, index) => {
      const found = note ? this.boardNote(index + 1, note.fret, note.degree) : null;
      return frets.map(fret => (note?.fret === fret ? found : null));
    });
  });

  inlay(fret: number): 'single' | 'double' | null {
    if (DOUBLE_INLAYS.includes(fret)) return 'double';
    return SINGLE_INLAYS.includes(fret) ? 'single' : null;
  }

  private boardNote(string: number, fret: number, degree: CagedDegree): BoardNote {
    const view = this.view();
    const marked = this.selected().includes(string);
    const target = this.targets().includes(string);
    const verdict: Verdict =
      view !== 'correction' ? null : marked ? (target ? 'hit' : 'wrong') : target ? 'missed' : null;
    const place = `${string}ª corda, ${fret === 0 ? 'corda solta' : 'casa ' + fret}`;
    return {
      string,
      degree,
      marked,
      verdict,
      text: view === 'degrees' ? degree : verdict ? VERDICTS[verdict].symbol : '',
      label: view === 'degrees' ? `${place}: ${DEGREE_NAMES[degree]}` : verdict ? `${place}: ${VERDICTS[verdict].text}` : place
    };
  }
}

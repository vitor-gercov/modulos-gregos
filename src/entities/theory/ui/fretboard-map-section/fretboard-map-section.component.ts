import { Component, computed, inject } from '@angular/core';
import { PreferencesService } from 'shared/lib/preferences.service';
import { ALL_NOTES, GUITAR_STRINGS } from '../../model/fretboard.const';

const FRET_COUNT = 13; // casas 0 (corda solta) a 12
const SINGLE_INLAYS = [3, 5, 7, 9];
const DOUBLE_INLAYS = [12];

/** Mapa das notas nos 12 primeiros trastes, no mesmo visual de braço dos shapes. Segue a mão da preferência global. */
@Component({
  selector: 'app-fretboard-map-section',
  templateUrl: './fretboard-map-section.component.html',
  styleUrls: ['../../../../shared/ui/neck/neck-grid.css', '../../../../shared/ui/neck/neck-grid-labeled.css', './fretboard-map-section.component.css']
})
export class FretboardMapSectionComponent {
  private readonly preferences = inject(PreferencesService);

  readonly fretCount = FRET_COUNT;
  readonly mirrored = this.preferences.isLeftHanded;

  /** Casas na ordem de exibição: crescente para destros, decrescente (espelhada) para canhotos. */
  readonly frets = computed(() => {
    const frets = Array.from({ length: FRET_COUNT }, (_, fret) => fret);
    return this.mirrored() ? frets.reverse() : frets;
  });

  readonly strings = computed(() =>
    GUITAR_STRINGS.map(s => ({
      number: s.number,
      label: s.label,
      cells: this.frets().map(fret => {
        const note = ALL_NOTES[(s.startNote + fret) % 12];
        return { fret, note, natural: !note.includes('#') };
      })
    }))
  );

  inlay(fret: number): 'single' | 'double' | null {
    if (DOUBLE_INLAYS.includes(fret)) return 'double';
    return SINGLE_INLAYS.includes(fret) ? 'single' : null;
  }
}

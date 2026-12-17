import { Component, inject } from '@angular/core';
import { FretboardShortcutsService } from '../../lib/fretboard-shortcuts.service';
import { FretboardHighlightComponent } from '../fretboard-highlight/fretboard-highlight.component';

@Component({
  selector: 'app-octave-shapes-section',
  imports: [FretboardHighlightComponent],
  templateUrl: './octave-shapes-section.component.html',
  styleUrl: './octave-shapes-section.component.css'
})
export class OctaveShapesSectionComponent {
  private readonly fretboard = inject(FretboardShortcutsService);

  protected readonly twoFrets = this.fretboard.octaveTwoFretsApart();
  protected readonly threeFrets = this.fretboard.octaveThreeFretsApart();
}

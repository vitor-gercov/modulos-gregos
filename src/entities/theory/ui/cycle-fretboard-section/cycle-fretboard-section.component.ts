import { Component, inject } from '@angular/core';
import { HelpModalLinkComponent } from 'shared/ui/help-modal-link/help-modal-link.component';
import { FretboardShortcutsService } from '../../lib/fretboard-shortcuts.service';
import { FretboardHighlightComponent } from '../fretboard-highlight/fretboard-highlight.component';

@Component({
  selector: 'app-cycle-fretboard-section',
  imports: [FretboardHighlightComponent, HelpModalLinkComponent],
  templateUrl: './cycle-fretboard-section.component.html',
  styleUrl: './cycle-fretboard-section.component.css'
})
export class CycleFretboardSectionComponent {
  private readonly fretboard = inject(FretboardShortcutsService);

  protected readonly fourthSameFret = this.fretboard.fourthUpSameFret();
  protected readonly fourthOneFretMore = this.fretboard.fourthUpOneFretMore();
  protected readonly fifthTwoFrets = this.fretboard.fifthUpTwoFrets();
  protected readonly fifthThreeFrets = this.fretboard.fifthUpThreeFrets();
}

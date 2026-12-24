import { Component } from '@angular/core';
import { CagedTriadsSectionComponent } from 'entities/theory/ui';
import { LESSON_SLUGS, lessonPath } from 'shared/config';
import { HelpModalComponent } from 'shared/ui/help-modal/help-modal.component';

/** Material de apoio do quiz: as notas de cada acorde, a mesma seção da aula "Como se monta um acorde". */
@Component({
  selector: 'app-chord-intervals-notes-modal',
  imports: [HelpModalComponent, CagedTriadsSectionComponent],
  templateUrl: './chord-intervals-notes-modal.component.html',
  styleUrl: './chord-intervals-notes-modal.component.css'
})
export class ChordIntervalsNotesModalComponent {
  readonly lessonPath = lessonPath(LESSON_SLUGS.chords);
}

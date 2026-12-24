import { Component } from '@angular/core';
import { OpenChordShapesSectionComponent } from 'entities/theory/ui';
import { LESSON_SLUGS, lessonPath } from 'shared/config';
import { HelpModalComponent } from 'shared/ui/help-modal/help-modal.component';

/** Material de apoio do quiz: os shapes abertos com os graus, a mesma seção da aula "Sistema CAGED". */
@Component({
  selector: 'app-chord-intervals-cheat-sheet-modal',
  imports: [HelpModalComponent, OpenChordShapesSectionComponent],
  templateUrl: './chord-intervals-cheat-sheet-modal.component.html',
  styleUrl: './chord-intervals-cheat-sheet-modal.component.css'
})
export class ChordIntervalsCheatSheetModalComponent {
  readonly lessonPath = lessonPath(LESSON_SLUGS.caged);
}

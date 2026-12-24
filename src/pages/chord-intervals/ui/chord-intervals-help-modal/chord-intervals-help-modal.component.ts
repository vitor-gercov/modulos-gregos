import { Component } from '@angular/core';
import { ChordDegreesPracticeSectionComponent, MajorMinorSectionComponent } from 'entities/theory/ui';
import { LESSON_SLUGS, lessonPath } from 'shared/config';
import { HelpModalComponent } from 'shared/ui/help-modal/help-modal.component';

/** Material de apoio do quiz: como o exercício funciona e por onde começar, com seções das aulas. */
@Component({
  selector: 'app-chord-intervals-help-modal',
  imports: [HelpModalComponent, ChordDegreesPracticeSectionComponent, MajorMinorSectionComponent],
  templateUrl: './chord-intervals-help-modal.component.html',
  styleUrl: './chord-intervals-help-modal.component.css'
})
export class ChordIntervalsHelpModalComponent {
  readonly lessonPath = lessonPath(LESSON_SLUGS.caged);
}

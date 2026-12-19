import { Component } from '@angular/core';
import { IntervalsTableSectionComponent, MajorMinorSectionComponent, TonesSemitonesSectionComponent } from 'entities/theory/ui';
import { LESSON_SLUGS, lessonPath } from 'shared/config';
import { HelpModalLinkComponent } from 'shared/ui/help-modal-link/help-modal-link.component';
import { HelpModalComponent } from 'shared/ui/help-modal/help-modal.component';

/** Material de apoio do quiz: o que é cada intervalo, reaproveitando as seções das aulas de Teoria. */
@Component({
  selector: 'app-ear-training-intervals-modal',
  imports: [
    HelpModalComponent,
    HelpModalLinkComponent,
    TonesSemitonesSectionComponent,
    IntervalsTableSectionComponent,
    MajorMinorSectionComponent
  ],
  templateUrl: './ear-training-intervals-modal.component.html',
  styleUrl: './ear-training-intervals-modal.component.css'
})
export class EarTrainingIntervalsModalComponent {
  readonly lessonPath = lessonPath(LESSON_SLUGS.intervals);
}

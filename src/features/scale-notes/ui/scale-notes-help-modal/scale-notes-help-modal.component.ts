import { Component } from '@angular/core';
import { HelpModalComponent } from 'shared/ui/help-modal/help-modal.component';
import {
  IntervalsTableSectionComponent,
  ScaleIntervalsSectionComponent,
  TonesSemitonesSectionComponent
} from 'entities/theory/ui';
import { IntervalShapesSectionComponent } from 'entities/scale/ui/interval-shapes-section/interval-shapes-section.component';
import { LESSON_SLUGS, lessonPath } from 'shared/config';

@Component({
  selector: 'app-scale-notes-help-modal',
  imports: [
    HelpModalComponent,
    TonesSemitonesSectionComponent,
    IntervalsTableSectionComponent,
    ScaleIntervalsSectionComponent,
    IntervalShapesSectionComponent
  ],
  templateUrl: './scale-notes-help-modal.component.html',
  styleUrl: './scale-notes-help-modal.component.css'
})
export class ScaleNotesHelpModalComponent {
  readonly lessonPath = lessonPath(LESSON_SLUGS.intervals);
}

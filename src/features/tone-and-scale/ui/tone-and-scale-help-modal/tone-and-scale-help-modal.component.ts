import { Component } from '@angular/core';
import { HelpModalComponent } from 'shared/ui/help-modal/help-modal.component';
import { ScaleConceptSectionComponent, TonicSectionComponent } from 'entities/theory/ui';
import { LESSON_SLUGS, lessonPath } from 'shared/config';

@Component({
  selector: 'app-tone-and-scale-help-modal',
  imports: [HelpModalComponent, TonicSectionComponent, ScaleConceptSectionComponent],
  templateUrl: './tone-and-scale-help-modal.component.html',
  styleUrl: './tone-and-scale-help-modal.component.css'
})
export class ToneAndScaleHelpModalComponent {
  readonly lessonPath = lessonPath(LESSON_SLUGS.toneAndScale);
}

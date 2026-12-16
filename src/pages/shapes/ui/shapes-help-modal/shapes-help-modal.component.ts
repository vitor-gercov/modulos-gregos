import { Component } from '@angular/core';
import { HelpModalComponent } from 'shared/ui/help-modal/help-modal.component';
import { HelpModalLinkComponent } from 'shared/ui/help-modal-link/help-modal-link.component';
import {
  FretboardMapSectionComponent,
  FretsSemitonesSectionComponent,
  OpenStringsSectionComponent
} from 'entities/theory/ui';
import { LESSON_SLUGS, lessonPath } from 'shared/config';

@Component({
  selector: 'app-shapes-help-modal',
  imports: [
    HelpModalComponent,
    HelpModalLinkComponent,
    OpenStringsSectionComponent,
    FretsSemitonesSectionComponent,
    FretboardMapSectionComponent
  ],
  templateUrl: './shapes-help-modal.component.html',
  styleUrl: './shapes-help-modal.component.css'
})
export class ShapesHelpModalComponent {
  readonly lessonPath = lessonPath(LESSON_SLUGS.strings);
}

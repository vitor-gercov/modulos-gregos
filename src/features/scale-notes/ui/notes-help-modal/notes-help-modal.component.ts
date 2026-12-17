import { Component } from '@angular/core';
import { HelpModalComponent } from 'shared/ui/help-modal/help-modal.component';
import { HelpModalLinkComponent } from 'shared/ui/help-modal-link/help-modal-link.component';
import { AccidentalsSectionComponent, NaturalNotesSectionComponent } from 'entities/theory/ui';
import { LESSON_SLUGS, lessonPath } from 'shared/config';

@Component({
  selector: 'app-notes-help-modal',
  imports: [HelpModalComponent, HelpModalLinkComponent, NaturalNotesSectionComponent, AccidentalsSectionComponent],
  templateUrl: './notes-help-modal.component.html',
  styleUrl: './notes-help-modal.component.css'
})
export class NotesHelpModalComponent {
  readonly lessonPath = lessonPath(LESSON_SLUGS.notes);
}

import { Component } from '@angular/core';
import { StringByStringPracticeSectionComponent } from 'entities/theory/ui';
import { HelpModalComponent } from 'shared/ui/help-modal/help-modal.component';

@Component({
  selector: 'app-fretboard-notes-help-modal',
  imports: [HelpModalComponent, StringByStringPracticeSectionComponent],
  templateUrl: './fretboard-notes-help-modal.component.html',
  styleUrl: './fretboard-notes-help-modal.component.css'
})
export class FretboardNotesHelpModalComponent {}

import { Component } from '@angular/core';
import { FretboardMapSectionComponent } from 'entities/theory/ui';
import { HelpModalComponent } from 'shared/ui/help-modal/help-modal.component';

@Component({
  selector: 'app-fretboard-notes-cheat-sheet-modal',
  imports: [HelpModalComponent, FretboardMapSectionComponent],
  templateUrl: './fretboard-notes-cheat-sheet-modal.component.html',
  styleUrl: './fretboard-notes-cheat-sheet-modal.component.css'
})
export class FretboardNotesCheatSheetModalComponent {}

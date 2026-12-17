import { Component } from '@angular/core';
import {
  AnchorNotesSectionComponent,
  FindAnyNoteSectionComponent,
  Fret12SectionComponent,
  Fret5SectionComponent,
  Fret7SectionComponent,
  FretboardMethodSectionComponent,
  OctaveShapesSectionComponent
} from 'entities/theory/ui';
import { LESSON_CATEGORY_SLUGS, lessonCategoryPath } from 'shared/config';
import { HelpModalLinkComponent } from 'shared/ui/help-modal-link/help-modal-link.component';
import { HelpModalComponent } from 'shared/ui/help-modal/help-modal.component';

/** Material de apoio do quiz: os atalhos da categoria "Se achando no braço", reaproveitando as seções das aulas. */
@Component({
  selector: 'app-fretboard-notes-find-notes-modal',
  imports: [
    HelpModalComponent,
    HelpModalLinkComponent,
    FretboardMethodSectionComponent,
    Fret12SectionComponent,
    Fret5SectionComponent,
    Fret7SectionComponent,
    OctaveShapesSectionComponent,
    AnchorNotesSectionComponent,
    FindAnyNoteSectionComponent
  ],
  templateUrl: './fretboard-notes-find-notes-modal.component.html',
  styleUrl: './fretboard-notes-find-notes-modal.component.css'
})
export class FretboardNotesFindNotesModalComponent {
  readonly categoryPath = lessonCategoryPath(LESSON_CATEGORY_SLUGS.fretboard);
}

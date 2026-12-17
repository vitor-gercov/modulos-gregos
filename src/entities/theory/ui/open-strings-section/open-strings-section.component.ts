import { Component } from '@angular/core';
import { ALL_NOTES, GUITAR_STRINGS, Note } from '../../model/fretboard.const';

@Component({
  selector: 'app-open-strings-section',
  templateUrl: './open-strings-section.component.html',
  styleUrl: './open-strings-section.component.css'
})
export class OpenStringsSectionComponent {
  // Open strings from 6th (thickest) to 1st (thinnest) for natural reading order
  readonly openStrings = [...GUITAR_STRINGS].reverse().map(s => ({
    number: s.number,
    label: s.label,
    note: ALL_NOTES[s.startNote] as Note,
  }));
}

import { Component } from '@angular/core';
import { FretShortcutSectionComponent } from './fret-shortcut-section.component';

@Component({
  selector: 'app-fret-5-section',
  imports: [FretShortcutSectionComponent],
  template: '<app-fret-shortcut-section [shortcut]="5" />',
  styles: ':host { display: block; }'
})
export class Fret5SectionComponent {}

@Component({
  selector: 'app-fret-7-section',
  imports: [FretShortcutSectionComponent],
  template: '<app-fret-shortcut-section [shortcut]="7" />',
  styles: ':host { display: block; }'
})
export class Fret7SectionComponent {}

@Component({
  selector: 'app-fret-12-section',
  imports: [FretShortcutSectionComponent],
  template: '<app-fret-shortcut-section [shortcut]="12" />',
  styles: ':host { display: block; }'
})
export class Fret12SectionComponent {}

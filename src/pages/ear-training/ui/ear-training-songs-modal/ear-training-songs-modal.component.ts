import { Component } from '@angular/core';
import { IntervalSongsSectionComponent } from 'entities/theory/ui';
import { HelpModalComponent } from 'shared/ui/help-modal/help-modal.component';

/** Material de apoio do quiz: uma música de referência para cada intervalo. */
@Component({
  selector: 'app-ear-training-songs-modal',
  imports: [HelpModalComponent, IntervalSongsSectionComponent],
  templateUrl: './ear-training-songs-modal.component.html',
  styleUrl: './ear-training-songs-modal.component.css'
})
export class EarTrainingSongsModalComponent {}

import { Component } from '@angular/core';
import { INTERVAL_SONGS } from '../../model/interval-songs.const';

@Component({
  selector: 'app-interval-songs-section',
  templateUrl: './interval-songs-section.component.html',
  styleUrl: './interval-songs-section.component.css'
})
export class IntervalSongsSectionComponent {
  readonly intervalSongs = INTERVAL_SONGS;
}

import { Component } from '@angular/core';
import { SCALE_INTERVALS } from '../../model/intervals.const';

@Component({
  selector: 'app-scale-intervals-section',
  templateUrl: './scale-intervals-section.component.html',
  styleUrl: './scale-intervals-section.component.css'
})
export class ScaleIntervalsSectionComponent {
  readonly scaleIntervals = SCALE_INTERVALS;
}

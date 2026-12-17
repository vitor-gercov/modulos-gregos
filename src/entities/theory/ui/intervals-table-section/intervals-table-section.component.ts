import { Component } from '@angular/core';
import { INTERVALS_LIST } from '../../model/intervals.const';

@Component({
  selector: 'app-intervals-table-section',
  templateUrl: './intervals-table-section.component.html',
  styleUrl: './intervals-table-section.component.css'
})
export class IntervalsTableSectionComponent {
  readonly intervalsList = INTERVALS_LIST;
}

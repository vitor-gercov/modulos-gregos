import { Component } from '@angular/core';
import { CAGED } from 'entities/scale/model';
import { ShapeComponent } from 'entities/scale/ui/shape.component';

@Component({
  selector: 'app-reading-shapes-section',
  imports: [ShapeComponent],
  templateUrl: './reading-shapes-section.component.html',
  styleUrl: './reading-shapes-section.component.css'
})
export class ReadingShapesSectionComponent {
  protected readonly shape = new CAGED('major', 'right_handed').shapes[0];
  protected readonly tonic = 'C';
}

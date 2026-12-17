import { Component, inject } from '@angular/core';
import { CycleService } from '../../lib/cycle.service';

@Component({
  selector: 'app-key-signatures-section',
  templateUrl: './key-signatures-section.component.html',
  styleUrl: './key-signatures-section.component.css'
})
export class KeySignaturesSectionComponent {
  private readonly cycles = inject(CycleService);

  protected readonly keys = this.cycles.fifths();
  protected readonly sharps = this.cycles.sharps();
  protected readonly flats = this.cycles.flats();
}

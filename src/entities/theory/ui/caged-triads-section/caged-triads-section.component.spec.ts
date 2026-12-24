import { TestBed } from '@angular/core/testing';
import { CagedTriadsSectionComponent } from './caged-triads-section.component';

describe('CagedTriadsSectionComponent', () => {
  it('lista os acordes de C a B, maiores e menores, sem tônicas com acidente', () => {
    const fixture = TestBed.createComponent(CagedTriadsSectionComponent);
    fixture.detectChanges();
    const rows = Array.from<HTMLElement>(
      fixture.nativeElement.querySelectorAll('.intervals-table__row:not(.intervals-table__row--header)')
    ).map(row => Array.from(row.children, cell => cell.textContent!.trim()).join(' '));

    expect(rows).toEqual([
      'C C E G', 'D D F# A', 'E E G# B', 'F F A C', 'G G B D', 'A A C# E', 'B B D# F#',
      'Cm C Eb G', 'Dm D F A', 'Em E G B', 'Fm F Ab C', 'Gm G Bb D', 'Am A C E', 'Bm B D F#'
    ]);
  });
});

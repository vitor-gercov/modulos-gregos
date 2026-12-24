import { TestBed } from '@angular/core/testing';
import { CagedTriadsSectionComponent } from './caged-triads-section.component';

describe('CagedTriadsSectionComponent', () => {
  it('lista C, A, G, E e D, maiores e menores, com tônica, terça e quinta', () => {
    const fixture = TestBed.createComponent(CagedTriadsSectionComponent);
    fixture.detectChanges();
    const rows = Array.from<HTMLElement>(
      fixture.nativeElement.querySelectorAll('.intervals-table__row:not(.intervals-table__row--header)')
    ).map(row => Array.from(row.children, cell => cell.textContent!.trim()).join(' '));

    expect(rows).toEqual([
      'C C E G', 'A A C# E', 'G G B D', 'E E G# B', 'D D F# A',
      'Cm C Eb G', 'Am A C E', 'Gm G Bb D', 'Em E G B', 'Dm D F A'
    ]);
  });
});

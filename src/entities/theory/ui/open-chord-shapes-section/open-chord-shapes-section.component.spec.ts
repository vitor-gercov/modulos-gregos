import { TestBed } from '@angular/core/testing';
import { OpenChordShapesSectionComponent } from './open-chord-shapes-section.component';

describe('OpenChordShapesSectionComponent', () => {
  it('oferece os oito shapes abertos e mostra as notas e os graus do escolhido', () => {
    localStorage.removeItem('preferences');
    const fixture = TestBed.createComponent(OpenChordShapesSectionComponent);
    fixture.detectChanges();
    const element: HTMLElement = fixture.nativeElement;
    const buttons = () => Array.from<HTMLButtonElement>(element.querySelectorAll('.pill'));
    const text = (selector: string) =>
      Array.from(element.querySelectorAll<HTMLElement>(selector), node => node.textContent!.trim());

    expect(buttons().map(b => b.textContent!.trim())).toEqual(['C', 'A', 'G', 'E', 'D', 'Am', 'Em', 'Dm']);

    for (const button of buttons()) {
      button.click();
      fixture.detectChanges();
      // Todo shape aberto cabe entre a corda solta e a casa 3.
      expect(text('.neck__number')).toEqual(['0', '1', '2', '3']);
    }

    buttons()[5].click();
    fixture.detectChanges();
    expect(text('.chord-notes__name')).toEqual(['A', 'C', 'E']);
    expect(text('.chord-notes__label')).toEqual(['T', '3m', '5J']);
    expect(text('.neck__pick')).toEqual(['5J', '3m', 'T', '5J', 'T']);
    // A caixa-alta do botão global não pode trocar "Am" por "AM" nem "3m" por "3M".
    for (const node of element.querySelectorAll('.pill, .neck__dot')) {
      expect(getComputedStyle(node).textTransform).toBe('none');
    }
  });
});

import { ComponentFixture, TestBed } from '@angular/core/testing';
import { PreferencesService } from 'shared/lib/preferences.service';
import { CagedService } from '../../lib/caged.service';
import { ChordShapeBoardComponent } from './chord-shape-board.component';

describe('ChordShapeBoardComponent', () => {
  let fixture: ComponentFixture<ChordShapeBoardComponent>;

  const set = (name: string, value: unknown) => {
    fixture.componentRef.setInput(name, value);
    fixture.detectChanges();
  };
  const buttons = () => Array.from<HTMLButtonElement>(fixture.nativeElement.querySelectorAll('.neck__pick'));
  const button = (string: number) => buttons().find(b => b.getAttribute('aria-label')!.startsWith(`${string}ª`))!;
  const numbers = () =>
    Array.from<HTMLElement>(fixture.nativeElement.querySelectorAll('.neck__number')).map(e => e.textContent!.trim());

  beforeEach(() => {
    localStorage.removeItem('preferences');
    TestBed.configureTestingModule({});
    fixture = TestBed.createComponent(ChordShapeBoardComponent);
    // G maior na forma de E: tônicas nas cordas 1, 4 e 6.
    set('form', TestBed.inject(CagedService).forms(7, 'major').find(f => f.letter === 'E'));
  });

  it('desenha um botão sem rótulo visível por nota e avisa a corda tocada', () => {
    const toggled: number[] = [];
    fixture.componentInstance.noteToggle.subscribe(string => toggled.push(string));
    expect(buttons().length).toBe(6);
    expect(buttons().every(b => b.textContent!.trim() === '')).toBeTrue();
    button(4).click();
    expect(toggled).toEqual([4]);
    set('selected', [4]);
    expect(button(4).getAttribute('aria-pressed')).toBe('true');
    expect(button(1).getAttribute('aria-pressed')).toBe('false');
  });

  it('numera as cordas da 1ª à 6ª', () => {
    const labels = Array.from<HTMLElement>(fixture.nativeElement.querySelectorAll('.neck__label'));
    expect(labels.map(l => l.textContent!.trim())).toEqual(['1ª', '2ª', '3ª', '4ª', '5ª', '6ª']);
  });

  it('na correção, separa acerto, erro e o que faltou, e trava os botões', () => {
    set('selected', [6, 2]);
    set('targets', [1, 4, 6]);
    set('view', 'correction');
    expect(button(6).textContent!.trim()).toBe('✓');
    expect(button(2).textContent!.trim()).toBe('✕');
    expect(button(1).textContent!.trim()).toBe('!');
    expect(button(3).textContent!.trim()).toBe('');
    expect(button(1).getAttribute('aria-label')).toContain('faltou marcar');
    expect(buttons().every(b => b.disabled)).toBeTrue();
  });

  it('na visão de graus, escreve o grau em cada nota', () => {
    set('view', 'degrees');
    expect([1, 2, 3, 4, 5, 6].map(s => button(s).textContent!.trim())).toEqual(['T', '5J', '3M', 'T', '5J', 'T']);
  });

  it('mostra ao menos 4 casas, pode escondê-las e espelha para canhotos', () => {
    expect(numbers()).toEqual(['3', '4', '5', '6']);
    TestBed.inject(PreferencesService).dominantHand.set('left_handed');
    fixture.detectChanges();
    expect(numbers()).toEqual(['6', '5', '4', '3']);
    set('showFretNumbers', false);
    expect(numbers()).toEqual([]);
  });
});

import { ComponentFixture, TestBed } from '@angular/core/testing';
import { FeedbackSoundService } from 'shared/lib/feedback-sound.service';
import { ChordAudioService } from '../model/chord-audio.service';
import { ChordQuizSetupService } from '../model/chord-quiz-setup.service';
import { ChordQuizComponent } from './chord-quiz.component';

describe('ChordQuizComponent', () => {
  let fixture: ComponentFixture<ChordQuizComponent>;
  let play: jasmine.Spy;

  const el = <T extends Element = HTMLElement>(selector: string) => fixture.nativeElement.querySelector(selector) as T;
  const all = (selector: string) => Array.from<HTMLButtonElement>(fixture.nativeElement.querySelectorAll(selector));
  const text = () => (fixture.nativeElement as HTMLElement).textContent!.replace(/\s+/g, ' ');
  const click = (element: HTMLElement) => {
    element.click();
    fixture.detectChanges();
  };
  const barButton = () => el<HTMLButtonElement>('.answer-bar .btn');
  const string = (n: number) => all('.neck__pick').find(b => b.getAttribute('aria-label')!.startsWith(`${n}ª`))!;

  beforeEach(() => {
    localStorage.clear();
    TestBed.configureTestingModule({});
    play = spyOn(TestBed.inject(ChordAudioService), 'play');
    const feedback = TestBed.inject(FeedbackSoundService);
    spyOn(feedback, 'playCorrect');
    spyOn(feedback, 'playWrong');
    spyOn(feedback, 'playResult');
    const setup = TestBed.inject(ChordQuizSetupService);
    // Um só shape, E (tônicas nas cordas 1, 4 e 6), e sorteio previsível: a primeira pergunta é a tônica.
    setup.selectedShapes.set(new Set(['E']));
    spyOn(Math, 'random').and.returnValue(0.999);
    fixture = TestBed.createComponent(ChordQuizComponent);
    fixture.detectChanges();
    click(el('.setup-actions .btn'));
  });

  it('pergunta o grau e só libera "Conferir" com algo marcado', () => {
    expect(text()).toContain('Shape de E (maior)');
    expect(text()).toContain('Onde está a tônica?');
    expect(barButton().textContent!.trim()).toBe('Conferir');
    expect(barButton().disabled).toBeTrue();
    click(string(6));
    expect(barButton().disabled).toBeFalse();
    click(string(6));
    expect(barButton().disabled).toBeTrue();
  });

  it('corrige, toca o acorde depois do jingle e alterna para os graus', () => {
    click(string(6));
    click(string(2));
    click(barButton());
    expect(text()).toContain('Incorreto.');
    expect(text()).toContain('Faltaram 2 e 1 marcada errada.');
    expect(string(1).textContent!.trim()).toBe('!');
    expect(play.calls.mostRecent().args[1]).toBeGreaterThan(0);
    click(all('.after .listen')[1]);
    expect(string(1).textContent!.trim()).toBe('T');
    click(barButton());
    expect(text()).toContain('Pergunta 2 de 10');
    expect(barButton().disabled).toBeTrue();
  });

  it('ao fim das 10 perguntas mostra acertos e erros para revisar', () => {
    for (let i = 0; i < 10; i++) {
      const targets = [[1, 4, 6], [3], [2, 5]][i % 3]; // tônica, terça e quinta, nesta ordem
      for (const n of i === 0 ? [6] : targets) click(string(n));
      click(barButton());
      click(barButton());
    }
    expect(text()).toContain('9/10');
    expect(text()).toContain('+9 XP');
    expect(text()).toContain('9 / 100 XP');
    expect(text()).toMatch(/Tônicas do shape de E\s*Faltaram 2\./);
    click(all('.actions .btn')[1]);
    expect(el('.quiz--setup')).not.toBeNull();
  });
});

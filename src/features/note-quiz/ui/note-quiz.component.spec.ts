import { ComponentFixture, TestBed } from '@angular/core/testing';
import { FeedbackSoundService } from 'shared/lib/feedback-sound.service';
import { NoteQuizComponent } from './note-quiz.component';

/** Comportamento da sessão visto pela tela: vale antes e depois de refatorar o quiz. */
describe('NoteQuizComponent', () => {
  let fixture: ComponentFixture<NoteQuizComponent>;
  let element: HTMLElement;
  let feedback: jasmine.SpyObj<FeedbackSoundService>;

  const find = <T extends HTMLElement = HTMLElement>(selector: string) => element.querySelector<T>(selector)!;
  const text = (selector: string) => find(selector).textContent!.replace(/\s+/g, ' ').trim();
  const click = (selector: string) => {
    find(selector).click();
    fixture.detectChanges();
  };
  const next = () => click('.answer-bar .btn');

  beforeEach(() => {
    localStorage.clear();
    feedback = jasmine.createSpyObj('FeedbackSoundService', ['playCorrect', 'playWrong', 'playResult']);
    TestBed.configureTestingModule({ providers: [{ provide: FeedbackSoundService, useValue: feedback }] });
    fixture = TestBed.createComponent(NoteQuizComponent);
    element = fixture.nativeElement;
    fixture.detectChanges();
  });

  it('percorre a sessão: responde, mostra a correção, avança e chega ao resultado', () => {
    click('.setup-actions .btn');
    expect(text('.quiz__counter')).toBe('Pergunta 1 de 10');
    expect(find('[role="progressbar"]').getAttribute('aria-valuenow')).toBe('0');
    expect(find<HTMLButtonElement>('.answer-bar .btn').disabled).toBeTrue();

    for (let i = 0; i < 10; i++) {
      click('.options .option');
      expect(find('[role="progressbar"]').getAttribute('aria-valuenow')).toBe(String((i + 1) * 10));
      expect(text('.answer-bar__text')).toMatch(/^(Correto!|Incorreto\. A resposta é .+\.)$/);
      expect(text('.answer-bar .btn')).toBe(i === 9 ? 'Ver resultado' : 'Continuar');
      next();
    }

    expect(text('.quiz__heading')).toBe('Sessão concluída!');
    const right = feedback.playCorrect.calls.count();
    expect(right + feedback.playWrong.calls.count()).toBe(10);
    expect(feedback.playResult).toHaveBeenCalledTimes(1);
    expect(text('.stat__value')).toBe(`${right}/10`);
    expect(text('.xp__gained')).toBe(`+${right} XP`);
    expect(text('.xp__count')).toBe(`${right} / 100 XP`);
    expect(element.querySelectorAll('.mistakes__item').length).toBe(10 - right);
  });

  it('o botão de fechar volta ao início', () => {
    click('.setup-actions .btn');
    click('.close-btn');
    expect(element.querySelector('.setup-actions')).not.toBeNull();
  });
});

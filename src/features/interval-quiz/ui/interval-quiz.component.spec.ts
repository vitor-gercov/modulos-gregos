import { signal } from '@angular/core';
import { ComponentFixture, TestBed } from '@angular/core/testing';
import { FeedbackSoundService } from 'shared/lib/feedback-sound.service';
import { IntervalAudioService } from '../model/interval-audio.service';
import { IntervalQuizComponent } from './interval-quiz.component';

/** Comportamento da sessão visto pela tela: vale antes e depois de refatorar o quiz. */
describe('IntervalQuizComponent', () => {
  let fixture: ComponentFixture<IntervalQuizComponent>;
  let element: HTMLElement;
  let feedback: jasmine.SpyObj<FeedbackSoundService>;
  let audio: jasmine.SpyObj<IntervalAudioService>;

  const find = <T extends HTMLElement = HTMLElement>(selector: string) => element.querySelector<T>(selector)!;
  const text = (selector: string) => find(selector).textContent!.replace(/\s+/g, ' ').trim();
  const click = (selector: string) => {
    find(selector).click();
    fixture.detectChanges();
  };

  beforeEach(() => {
    localStorage.clear();
    feedback = jasmine.createSpyObj('FeedbackSoundService', ['playCorrect', 'playWrong', 'playResult']);
    audio = jasmine.createSpyObj('IntervalAudioService', ['play', 'stop'], { isPlaying: signal(false) });
    TestBed.configureTestingModule({
      providers: [
        { provide: FeedbackSoundService, useValue: feedback },
        { provide: IntervalAudioService, useValue: audio }
      ]
    });
    fixture = TestBed.createComponent(IntervalQuizComponent);
    element = fixture.nativeElement;
    fixture.detectChanges();
  });

  it('percorre a sessão: toca, responde, mostra a correção, avança e chega ao resultado', () => {
    click('.setup-actions .btn');
    expect(audio.play).toHaveBeenCalledTimes(1);
    expect(text('.quiz__counter')).toBe('Pergunta 1 de 10');
    expect(element.querySelectorAll('.option').length).toBe(4);
    click('.listen');
    expect(audio.play).toHaveBeenCalledTimes(2);

    for (let i = 0; i < 10; i++) {
      expect(find<HTMLButtonElement>('.answer-bar .btn').disabled).toBeTrue();
      click('.options .option');
      expect(find('[role="progressbar"]').getAttribute('aria-valuenow')).toBe(String((i + 1) * 10));
      expect(element.querySelector('.option[data-state="correct"]')).not.toBeNull();
      expect(text('.answer-bar__text')).toMatch(/^(Correto!|Incorreto\. A resposta é .+\.)$/);
      click('.answer-bar .btn');
    }

    expect(audio.play).toHaveBeenCalledTimes(11);
    expect(text('.quiz__heading')).toBe('Sessão concluída!');
    const right = feedback.playCorrect.calls.count();
    expect(right + feedback.playWrong.calls.count()).toBe(10);
    expect(text('.stat__value')).toBe(`${right}/10`);
    expect(text('.xp__gained')).toBe(`+${right} XP`);
    expect(text('.xp__count')).toBe(`${right} / 100 XP`);
    expect(element.querySelectorAll('.mistakes__item').length).toBe(10 - right);
  });

  it('o botão de fechar para o som e volta ao início', () => {
    click('.setup-actions .btn');
    click('.close-btn');
    expect(audio.stop).toHaveBeenCalled();
    expect(element.querySelector('.setup-actions')).not.toBeNull();
  });
});

import { QuizSession } from './quiz-session';

describe('QuizSession', () => {
  const answer = (correct: boolean) => ({ correct, seconds: 2 });

  it('avança só depois de responder e para na última pergunta', () => {
    const session = new QuizSession<string, { correct: boolean; seconds: number }>();
    session.start(['a', 'b']);
    expect(session.advance()).toBeFalse();
    session.answer(answer(true));
    session.answer(answer(false));
    expect(session.answers().length).toBe(1);
    expect(session.progress()).toBe(50);
    expect(session.advance()).toBeTrue();
    expect(session.current()).toBe('b');
    expect(session.answered()).toBeFalse();
    session.answer(answer(false));
    expect(session.isLast()).toBeTrue();
    expect(session.advance()).toBeFalse();
    expect(session.correctCount()).toBe(1);
    expect(session.perfect()).toBeFalse();
  });

  it('começar de novo zera a sessão', () => {
    const session = new QuizSession<string, { correct: boolean; seconds: number }>();
    session.start(['a']);
    session.answer(answer(true));
    session.start(['b']);
    expect(session.answers()).toEqual([]);
    expect(session.progress()).toBe(0);
  });
});

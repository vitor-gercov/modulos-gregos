import { drawInRounds, shuffled, summarizeAnswers } from './quiz-draw';

describe('quiz-draw', () => {
  it('embaralha sem alterar a lista original', () => {
    const list = [1, 2, 3, 4];
    expect([...shuffled(list)].sort()).toEqual(list);
    expect(list).toEqual([1, 2, 3, 4]);
  });

  it('sorteia em rodadas: total exato, distribuição igual e sem repetir em seguida', () => {
    for (let i = 0; i < 50; i++) {
      const picked = drawInRounds(['a', 'b'], 9);
      expect(picked.length).toBe(9);
      picked.slice(1).forEach((item, index) => expect(item).not.toBe(picked[index]));
    }
    expect(drawInRounds([], 10)).toEqual([]);
  });

  it('resume acertos, tempo médio e erros', () => {
    const wrong = { correct: false, seconds: 4 };
    expect(summarizeAnswers([{ correct: true, seconds: 2 }, wrong])).toEqual({ correctCount: 1, averageSeconds: 3, mistakes: [wrong] });
    expect(summarizeAnswers([]).averageSeconds).toBe(0);
  });
});

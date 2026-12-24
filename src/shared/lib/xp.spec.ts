import { levelProgress, xpToPass } from './xp';

describe('níveis e XP', () => {
  it('o custo do nível é 100 e sobe 10 a cada 10 níveis', () => {
    expect([1, 10, 11, 20, 21].map(xpToPass)).toEqual([100, 100, 110, 110, 120]);
  });

  it('começa no nível 1 e passa de nível ao completar o custo', () => {
    expect(levelProgress(0)).toEqual({ level: 1, current: 0, required: 100 });
    expect(levelProgress(99)).toEqual({ level: 1, current: 99, required: 100 });
    expect(levelProgress(100)).toEqual({ level: 2, current: 0, required: 100 });
  });

  it('os níveis 1 a 10 somam 1000 XP; daí o nível 11 pede 110', () => {
    expect(levelProgress(999)).toEqual({ level: 10, current: 99, required: 100 });
    expect(levelProgress(1000)).toEqual({ level: 11, current: 0, required: 110 });
    expect(levelProgress(1110)).toEqual({ level: 12, current: 0, required: 110 });
  });
});

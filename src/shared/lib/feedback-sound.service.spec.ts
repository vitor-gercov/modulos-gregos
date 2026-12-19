import { CORRECT_JINGLE, RESULT_JINGLE, WRONG_JINGLE } from './feedback-sound.service';

describe('jingles de feedback', () => {
  it('o jingle de acerto sobe, o de erro desce e o de resultado sobe', () => {
    const rising = CORRECT_JINGLE.map(note => note.midi);
    const falling = WRONG_JINGLE.map(note => note.midi);
    expect(rising).toEqual([...rising].sort((a, b) => a - b));
    expect(falling).toEqual([...falling].sort((a, b) => b - a));
    const run = RESULT_JINGLE.map(note => note.midi);
    expect(run).toEqual([...run].sort((a, b) => a - b));
  });

  it('as notas entram em ordem e os jingles são curtos (< 0,5 s até a última nota entrar)', () => {
    for (const jingle of [CORRECT_JINGLE, WRONG_JINGLE, RESULT_JINGLE]) {
      const times = jingle.map(note => note.at);
      expect(times[0]).toBe(0);
      expect(times).toEqual([...times].sort((a, b) => a - b));
      expect(times[times.length - 1]).toBeLessThan(0.5);
    }
  });

  it('só o erro usa a alavanca (nota que mergulha)', () => {
    expect(CORRECT_JINGLE.some(note => note.dive)).toBeFalse();
    expect(WRONG_JINGLE.some(note => (note.dive ?? 0) < 0)).toBeTrue();
  });
});

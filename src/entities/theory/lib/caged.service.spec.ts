import { CagedService } from './caged.service';

/** Classe de altura (0–11) da corda solta na afinação padrão, pela numeração de 6 cordas (1 = E aguda). */
const OPEN_STRING_PITCH: Record<number, number> = { 6: 4, 5: 9, 4: 2, 3: 7, 2: 11, 1: 4 };

describe('CagedService', () => {
  const service = new CagedService();

  it('tem as cinco formas, na ordem C A G E D', () => {
    expect(service.sequence()).toEqual(['C', 'A', 'G', 'E', 'D']);
  });

  it('a tônica de cada forma cai numa nota C (exemplos escritos em C)', () => {
    service.all().forEach(form => {
      expect((OPEN_STRING_PITCH[form.rootString] + form.rootFret) % 12).toBe(0);
    });
  });

  it('cada forma começa onde a anterior termina ou antes: sem buracos no braço', () => {
    const forms = service.all();
    forms.slice(1).forEach((form, index) => {
      expect(form.fromFret).toBeLessThanOrEqual(forms[index].toFret);
    });
  });

  it('a cadeia cobre as 12 casas e fecha na casa 12', () => {
    const forms = service.all();
    expect(forms[0].fromFret).toBe(0);
    expect(forms[forms.length - 1].toFret).toBeGreaterThanOrEqual(12);
  });

  it('cada nota do diagrama tem o papel certo no acorde de C (T, 3M ou 5J)', () => {
    const semitones = { T: 0, '3M': 4, '5J': 7 };
    service.all().forEach(form => {
      form.strings.forEach((note, index) => {
        if (!note) return;
        const stringNumber = index + 1;
        expect((OPEN_STRING_PITCH[stringNumber] + note.fret) % 12).toBe(semitones[note.degree]);
      });
    });
  });

  it('as casas de cada forma ficam entre fromFret e toFret e a tônica grave bate com rootString/rootFret', () => {
    service.all().forEach(form => {
      const played = form.strings.filter(note => note !== null);
      const frets = played.map(note => note.fret);
      expect(Math.min(...frets)).toBe(form.fromFret);
      expect(Math.max(...frets)).toBe(form.toFret);
      expect(form.strings[form.rootString - 1]).toEqual({ fret: form.rootFret, degree: 'T' });
    });
  });
});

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
    const semitones = { T: 0, '3M': 4, '3m': 3, '5J': 7 };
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

  describe('forms(tom, qualidade)', () => {
    const PITCHES = Array.from({ length: 12 }, (_, pitch) => pitch);
    const semitones = { T: 0, '3M': 4, '3m': 3, '5J': 7 };
    const fretsByString = (rootPitch: number, quality: 'major' | 'minor', letter: string) =>
      service.forms(rootPitch, quality).find(form => form.letter === letter)!.strings.map(note => note?.fret ?? null);

    it('em C maior devolve as formas de all()', () => {
      expect(service.forms(0, 'major')).toEqual(service.all());
    });

    it('nos 12 tons, maiores e menores: cada nota tem o grau certo e a terça segue o tipo do acorde', () => {
      for (const rootPitch of PITCHES) {
        for (const quality of ['major', 'minor'] as const) {
          for (const form of service.forms(rootPitch, quality)) {
            form.strings.forEach((note, index) => {
              if (!note) return;
              expect((OPEN_STRING_PITCH[index + 1] + note.fret) % 12).toBe((rootPitch + semitones[note.degree]) % 12);
              expect(note.degree).not.toBe(quality === 'major' ? '3m' : '3M');
            });
          }
        }
      }
    });

    it('nunca usa casa negativa, começa antes da casa 12 e informa as casas e a tônica de acordo com as notas', () => {
      for (const rootPitch of PITCHES) {
        for (const quality of ['major', 'minor'] as const) {
          for (const form of service.forms(rootPitch, quality)) {
            const frets = form.strings.flatMap(note => (note ? [note.fret] : []));
            expect(form.fromFret).toBe(Math.min(...frets));
            expect(form.toFret).toBe(Math.max(...frets));
            expect(form.fromFret).toBeGreaterThanOrEqual(0);
            expect(form.fromFret).toBeLessThan(12);
            expect(form.toFret - form.fromFret).toBeLessThanOrEqual(4);
            expect(form.strings[form.rootString - 1]).toEqual({ fret: form.rootFret, degree: 'T' });
          }
        }
      }
    });

    it('G maior na forma de E: tônicas na 6ª casa 3, 4ª casa 5 e 1ª casa 3', () => {
      expect(fretsByString(7, 'major', 'E')).toEqual([3, 3, 4, 5, 5, 3]);
    });

    it('menores: a terça desce uma casa (forma de E em G) e a forma que passaria da pestana sobe uma oitava (C em C)', () => {
      expect(fretsByString(7, 'minor', 'E')).toEqual([3, 3, 3, 5, 5, 3]);
      expect(fretsByString(0, 'minor', 'C')).toEqual([11, 13, 12, 13, 15, null]);
    });
  });
});

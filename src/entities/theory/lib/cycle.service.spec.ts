import { CycleService } from './cycle.service';

/** Classe de altura (0–11) de cada grafia usada no círculo, só para conferir os dados. */
const PITCH_CLASS: Record<string, number> = {
  C: 0, 'C#': 1, Db: 1, D: 2, 'D#': 3, Eb: 3, E: 4, F: 5, 'F#': 6, Gb: 6, G: 7, 'G#': 8, Ab: 8, A: 9, 'A#': 10, Bb: 10, B: 11
};

describe('CycleService', () => {
  const service = new CycleService();
  const pitch = (name: string) => PITCH_CLASS[name];

  it('tem as 12 tonalidades, cada uma uma só vez', () => {
    const classes = service.fifths().map(key => pitch(key.majors[0]));
    expect(new Set(classes).size).toBe(12);
  });

  it('o ciclo das quintas avança 7 semitons a cada passo e fecha em C', () => {
    const keys = service.fifths();
    keys.forEach((key, index) => {
      const next = keys[(index + 1) % keys.length];
      expect((pitch(next.majors[0]) - pitch(key.majors[0]) + 12) % 12).toBe(7);
    });
  });

  it('o ciclo das quartas avança 5 semitons a cada passo e fecha em C', () => {
    const keys = service.fourths();
    keys.forEach((key, index) => {
      const next = keys[(index + 1) % keys.length];
      expect((pitch(next.majors[0]) - pitch(key.majors[0]) + 12) % 12).toBe(5);
    });
  });

  it('as grafias enarmônicas de uma mesma tonalidade soam a mesma nota', () => {
    for (const key of service.fifths()) {
      expect(new Set(key.majors.map(pitch)).size).withContext(key.majors.join('/')).toBe(1);
      expect(key.signatures.length).toBe(key.majors.length);
      expect(key.minors.length).toBe(key.majors.length);
    }
  });

  it('a relativa menor fica 3 semitons abaixo da tônica maior', () => {
    for (const key of service.fifths()) {
      key.majors.forEach((major, index) => {
        const minor = key.minors[index].replace('m', '');
        expect((pitch(major) - pitch(minor) + 12) % 12).withContext(major).toBe(3);
      });
    }
  });

  it('a armadura cresce um acidente por passo: sustenidos para a direita, bemóis para a esquerda', () => {
    const fifths = service.fifths();
    for (let steps = 0; steps <= 6; steps++) {
      expect(fifths[steps].signatures[0]).toBe(steps === 0 ? '0' : `${steps}#`);
    }
    const fourths = service.fourths();
    for (let steps = 1; steps <= 6; steps++) {
      expect(fourths[steps].signatures.at(-1)).toBe(`${steps}b`);
    }
  });

  it('a ordem dos sustenidos é o ciclo das quintas a partir do F, e a dos bemóis, das quartas a partir do B', () => {
    expect(service.sharps().map(name => name[0])).toEqual(['F', 'C', 'G', 'D', 'A', 'E', 'B']);
    expect(service.flats().map(name => name[0])).toEqual(['B', 'E', 'A', 'D', 'G', 'C', 'F']);
  });

  it('informa os semitons de cada sentido', () => {
    expect(service.semitonesPerStep('fifths')).toBe(7);
    expect(service.semitonesPerStep('fourths')).toBe(5);
  });
});

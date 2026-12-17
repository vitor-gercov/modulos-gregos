import { FretboardShortcutsService } from './fretboard-shortcuts.service';

describe('FretboardShortcutsService', () => {
  const service = new FretboardShortcutsService();

  it('conecta a mesma nota nas duas pontas de cada atalho', () => {
    for (const shortcut of service.all()) {
      expect(service.connectsSameNote(shortcut))
        .withContext(JSON.stringify(shortcut))
        .toBeTrue();
    }
  });

  it('calcula a nota de cada posição na afinação padrão', () => {
    expect(service.noteAt({ string: 6, fret: 0 })).toBe('E');
    expect(service.noteAt({ string: 6, fret: 3 })).toBe('G');
    expect(service.noteAt({ string: 2, fret: 0 })).toBe('B');
    expect(service.noteAt({ string: 1, fret: 12 })).toBe('E');
  });

  it('a casa 12 volta à nota da corda solta, em todas as cordas', () => {
    for (let string = 1; string <= 6; string++) {
      expect(service.noteAt({ string, fret: 12 })).toBe(service.noteAt({ string, fret: 0 }));
    }
  });

  it('a casa 5 só vale para a corda vizinha na 3ª corda com a casa 4 (exceção da B)', () => {
    expect(service.noteAt({ string: 3, fret: 5 })).not.toBe(service.noteAt({ string: 2, fret: 0 }));
    expect(service.noteAt({ string: 3, fret: 4 })).toBe(service.noteAt({ string: 2, fret: 0 }));
  });

  it('a casa 7 passa a ser a casa 8 na 2ª corda (exceção da B)', () => {
    expect(service.noteAt({ string: 2, fret: 7 })).not.toBe(service.noteAt({ string: 3, fret: 0 }));
    expect(service.noteAt({ string: 2, fret: 8 })).toBe(service.noteAt({ string: 3, fret: 0 }));
  });

  it('a oitava de duas casas não vale quando o salto passa entre a G e a B', () => {
    // 4ª corda casa 3 (F) + 2 casas na 2ª corda (casa 5) é E, não F.
    expect(service.noteAt({ string: 4, fret: 3 })).not.toBe(service.noteAt({ string: 2, fret: 5 }));
    expect(service.noteAt({ string: 4, fret: 3 })).toBe(service.noteAt({ string: 2, fret: 6 }));
  });
});

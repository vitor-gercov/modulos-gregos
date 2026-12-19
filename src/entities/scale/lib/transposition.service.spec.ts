import { TestBed } from '@angular/core/testing';
import { Shape } from 'entities/scale/model';
import { ALL_KEYS, TranspositionService } from './transposition.service';

describe('TranspositionService', () => {
  let service: TranspositionService;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(TranspositionService);
  });

  it('sobe as casas junto com as notas', () => {
    expect(service.transposeFrets(['8', '9', '10', '11', '12', '13'], 2)).toEqual(['10', '11', '12', '13', '14', '15']);
  });

  it('volta uma oitava quando o shape passa da casa 12', () => {
    expect(service.transposeFrets(['12', '13', '14', '15', '16', '17'], 11)).toEqual(['11', '12', '13', '14', '15', '16']);
    expect(service.transposeFrets(['8', '9', '10', '11', '12', '13'], 11)).toEqual(['7', '8', '9', '10', '11', '12']);
  });

  it('mantém a casa 12 como início quando ela é a menor (sem voltar)', () => {
    expect(service.transposeFrets(['1', '2', '3', '4', '5', '6', '7'], 11)).toEqual(['12', '13', '14', '15', '16', '17', '18']);
  });

  describe('grafia das notas (uma letra por grau)', () => {
    const cMajor = new Shape('x', ['1', '2', '3', '4', '5', '6', '7'], [
      { guitarString: 'E', notes: ['C', 'D', 'E', 'F', 'G', 'A', 'B'] }
    ]);
    const spell = (key: string) => service.transposeShapes([cMajor], key)[0].guitarStrings[0].notes;

    it('escreve E# como 7ª de F#', () => {
      expect(spell('F#')).toEqual(['F#', 'G#', 'A#', 'B', 'C#', 'D#', 'E#']);
    });

    it('escreve as notas dos tons com bemol e com sustenido pela armadura', () => {
      expect(spell('Db')).toEqual(['Db', 'Eb', 'F', 'Gb', 'Ab', 'Bb', 'C']);
      expect(spell('Bb')).toEqual(['Bb', 'C', 'D', 'Eb', 'F', 'G', 'A']);
      expect(spell('B')).toEqual(['B', 'C#', 'D#', 'E', 'F#', 'G#', 'A#']);
    });

    it('generaliza para tons que não estão na lista (C#, Gb, Cb)', () => {
      expect(spell('C#')).toEqual(['C#', 'D#', 'E#', 'F#', 'G#', 'A#', 'B#']);
      expect(spell('Gb')).toEqual(['Gb', 'Ab', 'Bb', 'Cb', 'Db', 'Eb', 'F']);
      expect(spell('Cb')).toEqual(['Cb', 'Db', 'Eb', 'Fb', 'Gb', 'Ab', 'Bb']);
    });

    it('usa uma letra diferente por grau em todos os tons', () => {
      for (const key of ALL_KEYS) {
        const letters = spell(key).map(note => note[0]);
        expect(new Set(letters).size).withContext(key).toBe(7);
      }
    });

    it('mantém a blue note pela grafia cromática do tom', () => {
      const blues = new Shape('x', ['1'], [{ guitarString: 'E', notes: ['C', 'D#', 'E'] }]);
      expect(service.transposeShapes([blues], 'G')[0].guitarStrings[0].notes).toEqual(['G', 'A#', 'B']);
      expect(service.transposeShapes([blues], 'F')[0].guitarStrings[0].notes).toEqual(['F', 'Ab', 'A']);
    });
  });

  it('mantém as casas em C (0 semitons) e preserva a ordem espelhada (canhoto)', () => {
    const shape = new Shape('x', ['9', '8', '7'], [{ guitarString: 'E', notes: ['', '', 'C'] }]);
    expect(service.transposeShapes([shape], 'C')[0].frets).toEqual(['9', '8', '7']);
    expect(service.transposeShapes([shape], 'D')[0].frets).toEqual(['11', '10', '9']);
  });
});

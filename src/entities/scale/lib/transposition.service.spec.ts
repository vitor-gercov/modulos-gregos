import { TestBed } from '@angular/core/testing';
import { Shape } from 'entities/scale/model';
import { TranspositionService } from './transposition.service';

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

  it('mantém as casas em C (0 semitons) e preserva a ordem espelhada (canhoto)', () => {
    const shape = new Shape('x', ['9', '8', '7'], [{ guitarString: 'E', notes: ['', '', 'C'] }]);
    expect(service.transposeShapes([shape], 'C')[0].frets).toEqual(['9', '8', '7']);
    expect(service.transposeShapes([shape], 'D')[0].frets).toEqual(['11', '10', '9']);
  });
});

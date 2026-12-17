import { TestBed } from '@angular/core/testing';
import { NoteQuizService } from './note-quiz.service';

describe('NoteQuizService', () => {
  let service: NoteQuizService;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(NoteQuizService);
  });

  const sixth = () => service.stringsFor(6)[5];

  it('acha as casas de uma nota na corda (0 e 12 são a mesma nota)', () => {
    expect(service.fretsOfNote(sixth(), 'E')).toEqual([0, 12]);
    expect(service.fretsOfNote(sixth(), 'A')).toEqual([5]);
  });

  it('no tipo "note", não repete corda + casa e respeita cordas e casas escolhidas', () => {
    const questions = service.generateQuestions([sixth()], [0, 3, 5], 10, ['note']);
    expect(questions.length).toBe(3);
    expect(new Set(questions.map(q => q.fret))).toEqual(new Set([0, 3, 5]));
    expect(questions.every(q => q.kind === 'note')).toBeTrue();
  });

  it('no tipo "position", não repete corda + nota (casas 0 e 12 contam uma vez)', () => {
    const questions = service.generateQuestions([sixth()], [0, 12], 10, ['position']);
    expect(questions.length).toBe(1);
    expect(questions[0].kind).toBe('position');
    expect(questions[0].answer).toBe('E');
  });

  it('com os dois tipos marcados, gera os dois tipos de pergunta', () => {
    const kinds = new Set<string>();
    for (let i = 0; i < 20; i++) {
      service.generateQuestions(service.stringsFor(6), service.allFrets, 10, ['note', 'position']).forEach(q => kinds.add(q.kind));
    }
    expect(kinds).toEqual(new Set(['note', 'position']));
  });

  it('avalia o toque: qualquer casa com a nota pedida acerta', () => {
    const [question] = service.generateQuestions([sixth()], [0], 1, ['position']);
    expect(service.evaluatePosition(question, 12, 1).correct).toBeTrue();
    const wrong = service.evaluatePosition(question, 3, 1);
    expect(wrong.correct).toBeFalse();
    expect(wrong.chosen).toBe('G');
    expect(wrong.chosenFret).toBe(3);
  });
});

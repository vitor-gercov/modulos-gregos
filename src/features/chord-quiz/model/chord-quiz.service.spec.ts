import { ApplicationRef } from '@angular/core';
import { TestBed } from '@angular/core/testing';
import { ChordQuizSetupService } from './chord-quiz-setup.service';
import { ChordQuizService } from './chord-quiz.service';

/** MIDI das cordas soltas, da 1ª à 6ª. */
const OPEN_MIDI = [64, 59, 55, 50, 45, 40];
const SEMITONES = { T: 0, '3m': 3, '3M': 4, '5J': 7 };

describe('ChordQuizService', () => {
  let service: ChordQuizService;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(ChordQuizService);
  });

  const shape = (name: string) => service.shapes.find(s => s.name === name)!;
  const byDegree = (name: string, asked: string) =>
    service.generateQuestions([shape(name)], 3).find(q => q.asked === asked)!;

  it('oferece os oito shapes abertos', () => {
    expect(service.shapes.map(s => s.name)).toEqual(['C', 'A', 'Am', 'G', 'E', 'Em', 'D', 'Dm']);
  });

  it('em todos os shapes e graus, o desenho é aberto e os alvos soam o grau perguntado', () => {
    const questions = service.generateQuestions(service.shapes, 24);
    expect(new Set(questions.map(q => `${q.shape.name}-${q.asked}`)).size).toBe(24);
    for (const q of questions) {
      expect(q.form.fromFret).toBe(0);
      expect(q.targets.length).toBeGreaterThan(0);
      for (const string of q.targets) {
        const midi = OPEN_MIDI[string - 1] + q.form.strings[string - 1]!.fret;
        expect((midi - q.shape.pitch) % 12).toBe(SEMITONES[q.degree]);
      }
    }
  });

  it('pergunta a terça menor nos shapes menores', () => {
    expect(byDegree('Am', 'third').degree).toBe('3m');
  });

  it('sorteia 10 perguntas só com os shapes escolhidos', () => {
    const questions = service.generateQuestions([shape('A'), shape('E')]);
    expect(questions.length).toBe(10);
    expect(questions.every(q => q.shape.name === 'A' || q.shape.name === 'E')).toBeTrue();
    expect(service.generateQuestions([])).toEqual([]);
  });

  it('só acerta marcando todas as notas do grau e nenhuma outra', () => {
    // Shape de E: tônicas nas cordas 1, 4 e 6.
    const question = byDegree('E', 'root');
    expect(question.targets).toEqual([1, 4, 6]);
    expect(service.evaluate(question, [6, 1, 4]).correct).toBeTrue();
    const answer = service.evaluate(question, [6, 2]);
    expect(answer.correct).toBeFalse();
    expect(answer.hits).toEqual([6]);
    expect(answer.wrong).toEqual([2]);
    expect(answer.missed).toEqual([1, 4]);
    expect(service.evaluate(question, [1, 2, 4, 6]).correct).toBeFalse();
  });
});

describe('ChordQuizSetupService', () => {
  const KEY = 'chord-quiz-setup';

  function create(): ChordQuizSetupService {
    TestBed.configureTestingModule({});
    const setup = TestBed.inject(ChordQuizSetupService);
    TestBed.inject(ApplicationRef).tick();
    return setup;
  }

  beforeEach(() => localStorage.removeItem(KEY));
  afterEach(() => localStorage.removeItem(KEY));

  it('começa com todos os shapes marcados', () => {
    const setup = create();
    expect(setup.chosenShapes().length).toBe(8);
    expect(setup.canStart()).toBeTrue();
  });

  it('sem nenhum shape não começa', () => {
    const setup = create();
    for (const shape of setup.chosenShapes()) setup.toggleShape(shape.name);
    expect(setup.canStart()).toBeFalse();
    setup.toggleShape('Dm');
    expect(setup.chosenShapes().map(s => s.name)).toEqual(['Dm']);
  });

  it('restaura os shapes salvos, descartando o que não existe', () => {
    localStorage.setItem(KEY, JSON.stringify({ quality: 'major', shapes: ['Em', 'Cm', 'C'] }));
    expect(create().chosenShapes().map(s => s.name)).toEqual(['C', 'Em']);
  });
});

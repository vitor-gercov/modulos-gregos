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

  const chord = (name: string) => service.chords.find(c => c.name === name)!;

  it('oferece os 12 acordes maiores e os 12 menores', () => {
    expect(service.chords.length).toBe(24);
    expect(service.chords.filter(c => c.quality === 'minor').length).toBe(12);
    expect(chord('Bb').pitch).toBe(10);
    expect(chord('C#m').pitch).toBe(1);
  });

  it('em todos os acordes, formas e graus, os alvos soam o grau perguntado', () => {
    const questions = service.generateQuestions(service.chords, service.shapeLetters, ['root', 'third', 'fifth'], 360);
    expect(questions.length).toBe(360);
    for (const q of questions) {
      expect(q.targets.length).toBeGreaterThan(0);
      for (const string of q.targets) {
        const midi = OPEN_MIDI[string - 1] + q.form.strings[string - 1]!.fret;
        expect((midi - q.chord.pitch) % 12).toBe(SEMITONES[q.degree]);
      }
    }
  });

  it('pergunta a terça menor nos acordes menores', () => {
    const [question] = service.generateQuestions([chord('Am')], ['E'], ['third'], 1);
    expect(question.degree).toBe('3m');
  });

  it('sorteia 10 perguntas só com o que foi escolhido, sem repetir quando há combinações de sobra', () => {
    const chords = [chord('C'), chord('G'), chord('D'), chord('A'), chord('E')];
    const questions = service.generateQuestions(chords, ['A', 'E'], ['root']);
    expect(questions.length).toBe(10);
    expect(new Set(questions.map(q => `${q.chord.name}-${q.form.letter}`)).size).toBe(10);
    expect(questions.every(q => q.asked === 'root')).toBeTrue();
    expect(service.generateQuestions(chords, [], ['root'])).toEqual([]);
  });

  it('só acerta marcando todas as notas do grau e nenhuma outra', () => {
    // G maior na forma de E: tônicas nas cordas 1, 4 e 6.
    const [question] = service.generateQuestions([chord('G')], ['E'], ['root'], 1);
    expect(question.targets).toEqual([1, 4, 6]);
    expect(service.evaluate(question, [6, 1, 4], 1).correct).toBeTrue();
    const answer = service.evaluate(question, [6, 2], 1);
    expect(answer.correct).toBeFalse();
    expect(answer.hits).toEqual([6]);
    expect(answer.wrong).toEqual([2]);
    expect(answer.missed).toEqual([1, 4]);
    expect(service.evaluate(question, [1, 2, 4, 6], 1).correct).toBeFalse();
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

  it('começa com C, D, E, G e A maiores, só tônica, formas A e E e casas numeradas', () => {
    const setup = create();
    expect(setup.chosenChords().map(c => c.name)).toEqual(['C', 'D', 'E', 'G', 'A']);
    expect(setup.chosenDegrees()).toEqual(['root']);
    expect(setup.chosenShapes()).toEqual(['A', 'E']);
    expect(setup.showFretNumbers()).toBeTrue();
    expect(setup.canStart()).toBeTrue();
  });

  it('o tipo de acorde filtra as tônicas marcadas', () => {
    const setup = create();
    setup.quality.set('minor');
    expect(setup.chosenChords().map(c => c.name)).toEqual(['Cm', 'Dm', 'Em', 'Gm', 'Am']);
    setup.quality.set('both');
    expect(setup.chosenChords().length).toBe(10);
  });

  it('"Selecionar todos" vira "Limpar" e sem acorde, grau ou forma não começa', () => {
    const setup = create();
    setup.toggleAllPitches();
    expect(setup.allPitchesSelected()).toBeTrue();
    setup.toggleAllPitches();
    expect(setup.canStart()).toBeFalse();
    setup.togglePitch(0);
    expect(setup.canStart()).toBeTrue();
    setup.toggleDegree('root');
    expect(setup.canStart()).toBeFalse();
  });

  it('restaura o que foi salvo e descarta valores inválidos', () => {
    localStorage.setItem(KEY, JSON.stringify({
      quality: 'dim', pitches: [7, 99], degrees: ['fifth'], shapes: 'E', showFretNumbers: false
    }));
    const setup = create();
    expect(setup.quality()).toBe('major');
    expect(setup.chosenChords().map(c => c.name)).toEqual(['G']);
    expect(setup.chosenDegrees()).toEqual(['fifth']);
    expect(setup.chosenShapes()).toEqual(['A', 'E']);
    expect(setup.showFretNumbers()).toBeFalse();
  });
});

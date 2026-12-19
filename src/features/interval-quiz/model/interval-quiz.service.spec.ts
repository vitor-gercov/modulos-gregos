import { TestBed } from '@angular/core/testing';
import { makeDriveCurve, midiToFrequency, synthesizePluck } from './interval-audio.service';
import { IntervalQuizSetupService } from './interval-quiz-setup.service';
import { IntervalQuizRecordService } from './interval-quiz-record.service';
import { IntervalQuizService } from './interval-quiz.service';

/** Gerador pseudoaleatório fixo, para o ruído da palhetada ser reproduzível nos testes. */
function mulberry(seed: number): () => number {
  let a = seed;
  return () => {
    a = (a + 0x6d2b79f5) | 0;
    let t = Math.imul(a ^ (a >>> 15), 1 | a);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

describe('IntervalQuizService', () => {
  let service: IntervalQuizService;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(IntervalQuizService);
  });

  const pick = (...semitones: number[]) => service.options.filter(o => semitones.includes(o.semitones));

  it('oferece os 12 intervalos de 2ª menor a oitava justa, sem a tônica', () => {
    expect(service.options.length).toBe(12);
    expect(service.options.map(o => o.semitones)).toEqual([1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12]);
    expect(service.options.at(-1)?.symbol).toBe('8J');
  });

  it('com todos os intervalos, sorteia 10 perguntas sem repetir, com a nota de partida dentro da faixa', () => {
    for (let i = 0; i < 30; i++) {
      const questions = service.generateQuestions();
      expect(questions.length).toBe(10);
      expect(new Set(questions.map(q => q.interval.semitones)).size).toBe(10);
      for (const q of questions) {
        expect(q.rootMidi).toBeGreaterThanOrEqual(service.lowestRootMidi);
        expect(q.rootMidi).toBeLessThanOrEqual(service.highestRootMidi);
        expect(q.rootMidi + q.interval.semitones).toBeLessThanOrEqual(71);
      }
    }
  });

  it('com menos de 10 intervalos, mantém 10 perguntas, repete só os escolhidos e os distribui por igual', () => {
    const chosen = pick(3, 4, 7, 12);
    for (let i = 0; i < 30; i++) {
      const questions = service.generateQuestions(chosen);
      expect(questions.length).toBe(10);
      const counts = new Map<number, number>();
      for (const q of questions) counts.set(q.interval.semitones, (counts.get(q.interval.semitones) ?? 0) + 1);
      expect([...counts.keys()].sort((a, b) => a - b)).toEqual([3, 4, 7, 12]);
      for (const n of counts.values()) {
        expect(n).toBeGreaterThanOrEqual(2);
        expect(n).toBeLessThanOrEqual(3);
      }
    }
  });

  it('não repete o mesmo intervalo em perguntas seguidas quando há mais de um escolhido', () => {
    for (let i = 0; i < 50; i++) {
      const questions = service.generateQuestions(pick(3, 12));
      for (let j = 1; j < questions.length; j++) {
        expect(questions[j].interval.semitones).not.toBe(questions[j - 1].interval.semitones);
      }
    }
  });

  it('com um único intervalo, repete esse intervalo nas 10 perguntas; sem nenhum, não gera perguntas', () => {
    const questions = service.generateQuestions(pick(7));
    expect(questions.length).toBe(10);
    expect(questions.every(q => q.interval.semitones === 7)).toBeTrue();
    expect(service.generateQuestions([])).toEqual([]);
  });

  it('com a tônica variando, sorteia notas de partida diferentes; fixa, é sempre a mesma (C3)', () => {
    const varied = new Set<number>();
    for (let i = 0; i < 30; i++) service.generateQuestions(service.options, 10, Math.random, true).forEach(q => varied.add(q.rootMidi));
    expect(varied.size).toBeGreaterThan(3);
    for (let i = 0; i < 30; i++) {
      const fixed = service.generateQuestions(service.options, 10, Math.random, false);
      expect(fixed.every(q => q.rootMidi === service.fixedRootMidi)).toBeTrue();
      expect(fixed.every(q => q.rootMidi + q.interval.semitones <= 71)).toBeTrue();
    }
    expect(service.fixedRootMidi).toBe(48);
  });

  it('avalia pela distância em semitons e resume acertos, tempo médio e erros', () => {
    const [question] = service.generateQuestions(pick(3), 1, () => 0);
    const right = service.evaluate(question, question.interval, 2);
    const wrong = service.evaluate(question, pick(4)[0], 4);
    expect(right.correct).toBeTrue();
    expect(wrong.correct).toBeFalse();
    const summary = service.summarize([right, wrong]);
    expect(summary.correctCount).toBe(1);
    expect(summary.averageSeconds).toBe(3);
    expect(summary.mistakes).toEqual([wrong]);
    expect(service.summarize([]).averageSeconds).toBe(0);
  });

  it('converte MIDI em frequência (A4 = 440 Hz; uma oitava acima dobra)', () => {
    expect(midiToFrequency(69)).toBeCloseTo(440, 5);
    expect(midiToFrequency(81)).toBeCloseTo(880, 5);
    expect(midiToFrequency(60)).toBeCloseTo(261.626, 2);
  });

  it('a curva de saturação passa por zero, é crescente, limita em ±1 e comprime os sinais fortes', () => {
    const curve = makeDriveCurve(5);
    const at = (x: number) => curve[Math.round(((x + 1) / 2) * (curve.length - 1))];
    expect(Math.abs(at(0))).toBeLessThan(0.01);
    for (let i = 1; i < curve.length; i++) expect(curve[i]).toBeGreaterThanOrEqual(curve[i - 1]);
    expect(Math.max(...curve.map(Math.abs))).toBeLessThanOrEqual(1.0001);
    // satura: dobrar um sinal já forte (0,5 → 1) rende bem menos que o primeiro trecho (0 → 0,5)
    expect(at(1) - at(0.5)).toBeLessThan((at(0.5) - at(0)) * 0.5);
  });

  it('sintetiza a corda dedilhada afinada na frequência pedida, normalizada e decaindo', () => {
    const rate = 44100;
    const samples = synthesizePluck(220, rate, 1.5, mulberry(1));
    expect(Math.max(...samples.map(Math.abs))).toBeLessThanOrEqual(0.7 + 1e-6);
    // Conta os cruzamentos de zero de 0,2 s a 0,7 s: cada ciclo tem 2.
    const from = Math.floor(rate * 0.2);
    const to = Math.floor(rate * 0.7);
    let crossings = 0;
    for (let n = from + 1; n < to; n++) if ((samples[n - 1] < 0) !== (samples[n] < 0)) crossings++;
    const measured = crossings / 2 / ((to - from) / rate);
    expect(Math.abs(measured - 220)).toBeLessThan(220 * 0.02);
    // Decai: o fim é bem mais fraco que o começo.
    const energy = (a: number, b: number) => samples.slice(a, b).reduce((sum, v) => sum + v * v, 0);
    expect(energy(Math.floor(rate * 1.2), Math.floor(rate * 1.4))).toBeLessThan(energy(0, Math.floor(rate * 0.2)) * 0.5);
  });
});

describe('IntervalQuizSetupService', () => {
  let setup: IntervalQuizSetupService;

  beforeEach(() => {
    localStorage.removeItem('interval-quiz-setup');
    TestBed.configureTestingModule({});
    setup = TestBed.inject(IntervalQuizSetupService);
  });

  it('começa com 3m, 3M, 5J e 8J marcados e recordes bloqueados', () => {
    expect(setup.chosenIntervals().map(i => i.symbol)).toEqual(['3m', '3M', '5J', '8J']);
    expect(setup.canStart()).toBeTrue();
    expect(setup.recordsEnabled()).toBeFalse();
    expect(setup.varyRoot()).toBeTrue();
  });

  it('libera os recordes só com todos os intervalos marcados e a tônica variando', () => {
    setup.toggleAll();
    expect(setup.allSelected()).toBeTrue();
    expect(setup.recordsEnabled()).toBeTrue();
    setup.setVaryRoot(false);
    expect(setup.recordsEnabled()).toBeFalse();
    setup.setVaryRoot(true);
    expect(setup.recordsEnabled()).toBeTrue();
    setup.toggle(6);
    expect(setup.recordsEnabled()).toBeFalse();
  });

  it('"Selecionar todos" vira "Limpar" e sem intervalo não dá para começar', () => {
    setup.toggleAll();
    setup.toggleAll();
    expect(setup.chosenIntervals().length).toBe(0);
    expect(setup.canStart()).toBeFalse();
  });
});

describe('IntervalQuizRecordService', () => {
  let records: IntervalQuizRecordService;
  const KEY = 'interval-quiz-record';
  const summary = (averageSeconds: number, mistakes = 0) => ({ correctCount: 10 - mistakes, averageSeconds, mistakes: new Array(mistakes).fill(null) });

  beforeEach(() => {
    localStorage.removeItem(KEY);
    TestBed.configureTestingModule({});
    records = TestBed.inject(IntervalQuizRecordService);
  });

  afterEach(() => localStorage.removeItem(KEY));

  it('a primeira sessão sem erros só define a marca; depois só um tempo menor é recorde', () => {
    const first = records.submit(summary(5.04), 10);
    expect(first.isRecord).toBeFalse();
    expect(first.best).toBe(5);
    expect(records.submit(summary(6), 10).isRecord).toBeFalse();
    const better = records.submit(summary(4.2), 10);
    expect(better.isRecord).toBeTrue();
    expect(better.previous).toBe(5);
  });

  it('sessões com erro não valem para recorde', () => {
    const outcome = records.submit(summary(1, 1), 10);
    expect(outcome.eligible).toBeFalse();
    expect(outcome.best).toBeNull();
  });
});

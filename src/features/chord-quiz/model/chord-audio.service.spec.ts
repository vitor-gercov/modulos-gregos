import { TestBed } from '@angular/core/testing';
import { CagedService } from 'entities/theory/lib/caged.service';
import { GuitarPlayerService } from 'shared/lib/guitar-player.service';
import { ChordAudioService, STRUM_GAP_SECONDS, strumNotes } from './chord-audio.service';

describe('ChordAudioService', () => {
  const form = (letter: string, pitch = 0) =>
    TestBed.inject(CagedService).forms(pitch, 'major').find(f => f.letter === letter)!;

  beforeEach(() => TestBed.configureTestingModule({}));

  it('toca da corda grave para a aguda, pulando as que não soam', () => {
    // C aberto: C3 E3 G3 C4 E4 (a 6ª corda não é tocada).
    const notes = strumNotes(form('C'));
    expect(notes.map(n => n.midi)).toEqual([48, 52, 55, 60, 64]);
    notes.forEach((note, i) => expect(note.at).toBeCloseTo(i * STRUM_GAP_SECONDS, 5));
  });

  it('usa as seis cordas na forma de E (G maior na casa 3)', () => {
    expect(strumNotes(form('E', 7)).map(n => n.midi)).toEqual([43, 50, 55, 59, 62, 67]);
  });

  it('pode adiar a batida', () => {
    const play = spyOn(TestBed.inject(GuitarPlayerService), 'play');
    TestBed.inject(ChordAudioService).play(form('C'), 1.5);
    expect(play.calls.mostRecent().args[0][0].at).toBeCloseTo(1.5, 5);
  });

  it('manda as notas ao player com volume reduzido por nota, e para quando pedido', () => {
    const player = TestBed.inject(GuitarPlayerService);
    const play = spyOn(player, 'play');
    const stop = spyOn(player, 'stop');
    const audio = TestBed.inject(ChordAudioService);
    audio.play(form('C'));
    const [notes, seconds, level] = play.calls.mostRecent().args;
    expect(notes.length).toBe(5);
    expect(seconds).toBeGreaterThan(notes[4].at);
    expect(level).toBeLessThan(1);
    audio.stop();
    expect(stop).toHaveBeenCalled();
  });
});

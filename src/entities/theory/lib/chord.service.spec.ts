import { ChordService } from './chord.service';

/** Altura (0–11) de uma nota escrita em cifra, só para conferir o cálculo de forma independente. */
const pitch = (note: string): number => {
  const natural: Record<string, number> = { C: 0, D: 2, E: 4, F: 5, G: 7, A: 9, B: 11 };
  const shift = [...note.slice(1)].reduce((sum, symbol) => sum + (symbol === '#' ? 1 : -1), 0);
  return (natural[note[0]] + shift + 12) % 12;
};

describe('ChordService', () => {
  const service = new ChordService();

  it('monta as tríades de C: maior, menor, diminuta e aumentada', () => {
    expect(service.notes('C', 'major')).toEqual(['C', 'E', 'G']);
    expect(service.notes('C', 'minor')).toEqual(['C', 'Eb', 'G']);
    expect(service.notes('C', 'dim')).toEqual(['C', 'Eb', 'Gb']);
    expect(service.notes('C', 'aug')).toEqual(['C', 'E', 'G#']);
  });

  it('monta suspensos, power chord e acordes com sétima em C', () => {
    expect(service.notes('C', 'sus2')).toEqual(['C', 'D', 'G']);
    expect(service.notes('C', 'sus4')).toEqual(['C', 'F', 'G']);
    expect(service.notes('C', 'power')).toEqual(['C', 'G']);
    expect(service.notes('C', 'dom7')).toEqual(['C', 'E', 'G', 'Bb']);
    expect(service.notes('C', 'maj7')).toEqual(['C', 'E', 'G', 'B']);
    expect(service.notes('C', 'min7')).toEqual(['C', 'Eb', 'G', 'Bb']);
    expect(service.notes('C', 'm7b5')).toEqual(['C', 'Eb', 'Gb', 'Bb']);
  });

  it('a única diferença entre o maior e o menor é a terça', () => {
    const major = service.type('major').tones;
    const minor = service.type('minor').tones;
    expect(major[1].semitones - minor[1].semitones).toBe(1);
    expect(major[0]).toEqual(minor[0]);
    expect(major[2]).toEqual(minor[2]);
  });

  it('escreve cada nota com a letra certa em tons com sustenidos e bemóis', () => {
    expect(service.notes('F#', 'major')).toEqual(['F#', 'A#', 'C#']);
    expect(service.notes('Gb', 'major')).toEqual(['Gb', 'Bb', 'Db']);
    expect(service.notes('Bb', 'minor')).toEqual(['Bb', 'Db', 'F']);
    expect(service.notes('E', 'major')).toEqual(['E', 'G#', 'B']);
  });

  it('cada nota do acorde fica a quantidade de semitons da fórmula acima da tônica, em qualquer tom', () => {
    ['C', 'Db', 'D', 'Eb', 'E', 'F', 'F#', 'G', 'Ab', 'A', 'Bb', 'B'].forEach(root => {
      service.types().forEach(type => {
        const notes = service.notes(root, type.id);
        type.tones.forEach((tone, index) => {
          expect((pitch(notes[index]) - pitch(root) + 12) % 12).toBe(tone.semitones);
        });
      });
    });
  });

  it('a escala maior sai com as letras na ordem', () => {
    expect(service.majorScale('C')).toEqual(['C', 'D', 'E', 'F', 'G', 'A', 'B']);
    expect(service.majorScale('F')).toEqual(['F', 'G', 'A', 'Bb', 'C', 'D', 'E']);
  });

  it('o campo harmônico de C é C Dm Em F G Am Bdim', () => {
    expect(service.harmonicField('C').map(degree => degree.triad)).toEqual(['C', 'Dm', 'Em', 'F', 'G', 'Am', 'Bdim']);
  });

  it('o campo harmônico com sétimas de C é Cmaj7 Dm7 Em7 Fmaj7 G7 Am7 Bm7(b5)', () => {
    expect(service.harmonicField('C').map(degree => degree.seventh)).toEqual([
      'Cmaj7', 'Dm7', 'Em7', 'Fmaj7', 'G7', 'Am7', 'Bm7(b5)'
    ]);
  });

  it('o padrão maior/menor/diminuto se repete em todos os tons', () => {
    ['C', 'D', 'F', 'G', 'Bb', 'F#', 'Gb'].forEach(key => {
      const field = service.harmonicField(key);
      expect(field.map(degree => degree.quality)).toEqual(['major', 'minor', 'minor', 'major', 'major', 'minor', 'dim']);
    });
  });

  it('campo harmônico em outros tons', () => {
    expect(service.harmonicField('G').map(degree => degree.triad)).toEqual(['G', 'Am', 'Bm', 'C', 'D', 'Em', 'F#dim']);
    expect(service.harmonicField('F').map(degree => degree.triad)).toEqual(['F', 'Gm', 'Am', 'Bb', 'C', 'Dm', 'Edim']);
  });

  it('as funções: I, iii e vi são tônica; ii e IV, subdominante; V e vii°, dominante', () => {
    expect(service.harmonicField('C').map(degree => degree.function)).toEqual([
      'tonic', 'subdominant', 'tonic', 'subdominant', 'dominant', 'tonic', 'dominant'
    ]);
    expect(service.harmonicField('C').filter(degree => degree.main).map(degree => degree.triad)).toEqual(['C', 'F', 'G']);
  });

  it('monta progressões pelos graus', () => {
    expect(service.progression('C', [1, 5, 6, 4])).toEqual(['C', 'G', 'Am', 'F']);
    expect(service.progression('C', [2, 5, 1], true)).toEqual(['Dm7', 'G7', 'Cmaj7']);
    expect(service.progression('G', [1, 4, 5])).toEqual(['G', 'C', 'D']);
  });
});

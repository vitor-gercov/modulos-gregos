import { Injectable } from '@angular/core';
import { Shape } from 'entities/scale/model';

const CHROMATIC_SHARPS = ['C', 'C#', 'D', 'D#', 'E', 'F', 'F#', 'G', 'G#', 'A', 'A#', 'B'];
const CHROMATIC_FLATS  = ['C', 'Db', 'D', 'Eb', 'E', 'F', 'Gb', 'G', 'Ab', 'A', 'Bb', 'B'];

const FLAT_KEYS = new Set(['F', 'Bb', 'Eb', 'Ab', 'Db', 'Gb', 'Cb']);

const LETTERS = ['C', 'D', 'E', 'F', 'G', 'A', 'B'];
/** Altura (0–11) de cada nota natural, na mesma ordem de `LETTERS`. */
const NATURAL_PITCH = [0, 2, 4, 5, 7, 9, 11];
/** Distância, em semitons, de cada grau da escala maior até a tônica. */
const MAJOR_SCALE = [0, 2, 4, 5, 7, 9, 11];

export const ALL_KEYS = ['C', 'Db', 'D', 'Eb', 'E', 'F', 'F#', 'G', 'Ab', 'A', 'Bb', 'B'];

@Injectable({ providedIn: 'root' })
export class TranspositionService {

    private noteToSemitone(note: string): number {
        const sharp = CHROMATIC_SHARPS.indexOf(note);
        if (sharp !== -1) return sharp;
        const flat = CHROMATIC_FLATS.indexOf(note);
        if (flat !== -1) return flat;
        // Notas enarmônicas especiais (ex: E# = F, B# = C)
        const enharmonic: Record<string, number> = { 'E#': 5, 'B#': 0, 'Fb': 4, 'Cb': 11 };
        return enharmonic[note] ?? -1;
    }

    private semitoneToNote(semitone: number, preferFlat: boolean): string {
        const normalized = ((semitone % 12) + 12) % 12;
        return preferFlat ? CHROMATIC_FLATS[normalized] : CHROMATIC_SHARPS[normalized];
    }

    /**
     * Soletra uma nota da escala maior de `tonic` com a letra certa para o grau (uma letra por grau),
     * como na armadura de clave. Ex.: o 7º grau de F# é E#, não F; o 4º grau de Db é Gb, não F#.
     * Devolve `null` se a distância não cai num grau da escala maior (ex.: a blue note da Penta Blues).
     */
    private spellMajorDegree(tonic: string, distance: number): string | null {
        const degree = MAJOR_SCALE.indexOf(distance);
        const tonicLetter = LETTERS.indexOf(tonic[0]);
        const tonicPitch = this.noteToSemitone(tonic);
        if (degree === -1 || tonicLetter === -1 || tonicPitch === -1) return null;

        const letterIndex = (tonicLetter + degree) % 7;
        const pitch = (tonicPitch + distance) % 12;
        // Acidente necessário para chegar à altura desejada a partir da letra (−6 a +5 semitons).
        const accidental = ((pitch - NATURAL_PITCH[letterIndex] + 18) % 12) - 6;
        const symbol = accidental > 0 ? '#'.repeat(accidental) : 'b'.repeat(-accidental);
        return LETTERS[letterIndex] + symbol;
    }

    semitoneDistance(from: string, to: string): number {
        const a = this.noteToSemitone(from);
        const b = this.noteToSemitone(to);
        return ((b - a) % 12 + 12) % 12;
    }

    transposeNote(note: string, semitones: number, preferFlat: boolean): string {
        if (!note) return note;
        const base = this.noteToSemitone(note);
        if (base === -1) return note;
        return this.semitoneToNote(base + semitones, preferFlat);
    }

    /**
     * Sobe as casas do shape em `semitones` trastes (as notas sobem o mesmo tanto, então o desenho
     * continua no lugar certo do braço). Se o shape passar da casa 12, volta uma oitava para
     * ficar na região mais grave do braço (a menor casa fica entre 1 e 12).
     */
    transposeFrets(frets: string[], semitones: number): string[] {
        const shifted = frets.map(fret => Number(fret) + semitones);
        if (shifted.some(Number.isNaN)) return frets;
        const lowest = Math.min(...shifted);
        const octaves = lowest > 12 ? Math.floor((lowest - 1) / 12) : 0;
        return shifted.map(fret => String(fret - octaves * 12));
    }

    transposeShapes(shapes: Shape[], targetKey: string): Shape[] {
        const semitones = this.noteToSemitone(targetKey);
        const preferFlat = FLAT_KEYS.has(targetKey);

        if (semitones === 0) return shapes;

        return shapes.map(shape =>
            new Shape(
                shape.title,
                this.transposeFrets(shape.frets, semitones),
                shape.guitarStrings.map(gs => ({
                    guitarString: gs.guitarString,
                    notes: gs.notes.map(note => {
                        if (!note) return note;
                        // Os shapes são escritos em C: a distância até a tônica é a própria altura da nota.
                        const spelled = this.spellMajorDegree(targetKey, this.noteToSemitone(note));
                        return spelled ?? this.transposeNote(note, semitones, preferFlat);
                    })
                }))
            )
        );
    }
}

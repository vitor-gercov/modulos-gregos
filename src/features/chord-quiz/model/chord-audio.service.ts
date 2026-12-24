import { Injectable, inject } from '@angular/core';
import { CagedForm } from 'entities/theory/model/caged.model';
import { OPEN_STRING_MIDI } from 'entities/theory/model/fretboard.const';
import { GuitarPlayerService, PlayedNote } from 'shared/lib/guitar-player.service';

/** Intervalo entre uma corda e a seguinte na batida, em segundos. */
export const STRUM_GAP_SECONDS = 0.035;
/** Quanto o acorde fica soando depois da última corda, para efeito de `isPlaying`. */
const SUSTAIN_SECONDS = 1.5;
/** Cada nota toca mais baixo que sozinha: com até 6 juntas, o volume cheio estouraria a saída. */
const NOTE_LEVEL = 0.35;

/** As notas de uma forma numa batida para baixo: da corda mais grave (6ª) à mais aguda, sem as que não são tocadas. */
export function strumNotes(form: CagedForm): PlayedNote[] {
  return form.strings
    .flatMap((note, index) => (note ? [OPEN_STRING_MIDI[index] + note.fret] : []))
    .reverse()
    .map((midi, order) => ({ midi, at: order * STRUM_GAP_SECONDS }));
}

/** Toca o acorde de uma forma CAGED. O som e o Web Audio ficam no `GuitarPlayerService`. */
@Injectable({ providedIn: 'root' })
export class ChordAudioService {
  private readonly player = inject(GuitarPlayerService);

  /** Verdadeiro enquanto o acorde soa. */
  readonly isPlaying = this.player.isPlaying;

  /**
   * `delaySeconds` adia a batida (para não encavalar com o jingle de acerto ou erro). O atraso é agendado no
   * próprio Web Audio, então o `play` continua acontecendo dentro do clique.
   */
  play(form: CagedForm, delaySeconds = 0): void {
    const notes = strumNotes(form).map(note => ({ ...note, at: note.at + delaySeconds }));
    this.player.play(notes, notes[notes.length - 1].at + SUSTAIN_SECONDS, NOTE_LEVEL);
  }

  stop(): void {
    this.player.stop();
  }
}

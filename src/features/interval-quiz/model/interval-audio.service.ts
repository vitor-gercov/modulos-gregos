import { Injectable, inject } from '@angular/core';
import { GuitarPlayerService } from 'shared/lib/guitar-player.service';

// Reexportados porque o spec do treino de ouvido (e quem já importava daqui) os usa por este caminho.
export { makeDriveCurve, midiToFrequency, synthesizePluck } from 'shared/lib/guitar-synth';

/**
 * Toca um intervalo melódico ascendente: a nota de partida e, em seguida, a nota mais aguda, com a primeira ainda
 * ressoando. O som e o Web Audio ficam no `GuitarPlayerService`.
 */
@Injectable({ providedIn: 'root' })
export class IntervalAudioService {
  private readonly player = inject(GuitarPlayerService);

  /** Verdadeiro enquanto o intervalo soa (o botão "Ouvir" usa para não empilhar toques). */
  readonly isPlaying = this.player.isPlaying;

  /** Intervalo entre o início da primeira e o da segunda nota, em segundos. */
  private readonly noteSeconds = 1;

  play(rootMidi: number, semitones: number): void {
    this.player.play(
      [{ midi: rootMidi, at: 0 }, { midi: rootMidi + semitones, at: this.noteSeconds }],
      this.noteSeconds * 2 + 0.05
    );
  }

  stop(): void {
    this.player.stop();
  }
}

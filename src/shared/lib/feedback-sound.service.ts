import { Injectable, OnDestroy, PLATFORM_ID, inject } from '@angular/core';
import { isPlatformBrowser } from '@angular/common';
import { createGuitarAmp, makeDriveCurve, midiToFrequency, synthesizePluck } from 'shared/lib/guitar-synth';

/** Uma nota do jingle. */
export interface JingleNote {
  /** Nota MIDI (60 = C4). */
  midi: number;
  /** Quando entra, em segundos desde o início do jingle. */
  at: number;
  /** Quanto a corda é puxada para baixo enquanto soa, em cents (alavanca de tremolo), ou 0/ausente para nenhum. */
  dive?: number;
  /** Quanto a nota soa, em segundos (padrão 0,9). */
  ring?: number;
  /** Multiplicador do volume (padrão 1). */
  level?: number;
}

/** Acerto: arpejo de Mi maior subindo rápido (G#4 → B4 → E5), acorde aberto de "ta-da". */
export const CORRECT_JINGLE: readonly JingleNote[] = [
  { midi: 68, at: 0 },
  { midi: 71, at: 0.08 },
  { midi: 76, at: 0.16 }
];

/** Erro: duas notas descendo em trítono (D4 → G#3), a última com a alavanca caindo ("bwomp"). */
export const WRONG_JINGLE: readonly JingleNote[] = [
  { midi: 62, at: 0 },
  { midi: 56, at: 0.14, dive: -350 }
];

/** Resultado: corrida rápida de pentatônica de Mi menor (E4 G4 A4 B4) que termina num Mi5 que ressoa. */
export const RESULT_JINGLE: readonly JingleNote[] = [
  { midi: 64, at: 0, ring: 0.35, level: 0.6 },
  { midi: 67, at: 0.07, ring: 0.35, level: 0.6 },
  { midi: 69, at: 0.14, ring: 0.35, level: 0.6 },
  { midi: 71, at: 0.21, ring: 0.35, level: 0.6 },
  { midi: 76, at: 0.28, ring: 1.4, level: 0.8 }
];

/**
 * Jingles curtos de feedback dos quizzes, no mesmo timbre de guitarra do treino de ouvido (`guitar-synth`):
 * `playCorrect` (arpejo subindo), `playWrong` (duas notas descendo com a alavanca) e
 * `playResult` (corrida de pentatônica terminando num Mi5 que ressoa, para a tela de resultado). Cada nota tem a própria
 * cadeia de amplificador e cada uma soa por cima da anterior. SSR-safe: nada é
 * criado no servidor, e o `AudioContext` só nasce na primeira chamada (que vem do clique da resposta).
 */
@Injectable({ providedIn: 'root' })
export class FeedbackSoundService implements OnDestroy {
  private readonly isBrowser = isPlatformBrowser(inject(PLATFORM_ID));

  private readonly defaultRingSeconds = 0.9;
  /** Volume base da cadeia do amplificador (cada nota o multiplica por `level`). */
  private readonly volume = 0.2;

  private audioContext: AudioContext | null = null;
  private readonly cache = new Map<string, AudioBuffer>();
  private driveCurve: Float32Array | null = null;
  private sources: AudioBufferSourceNode[] = [];

  playCorrect(): void {
    this.play(CORRECT_JINGLE);
  }

  playWrong(): void {
    this.play(WRONG_JINGLE);
  }

  playResult(): void {
    this.play(RESULT_JINGLE);
  }

  stop(): void {
    const ctx = this.audioContext;
    for (const source of this.sources) {
      try {
        source.stop(ctx ? ctx.currentTime + 0.02 : 0);
      } catch {
        // já parou
      }
    }
    this.sources = [];
  }

  ngOnDestroy(): void {
    this.stop();
    if (this.audioContext) {
      void this.audioContext.close();
      this.audioContext = null;
      this.cache.clear();
    }
  }

  private play(notes: readonly JingleNote[]): void {
    if (!this.isBrowser) return;
    this.audioContext ??= new AudioContext();
    const ctx = this.audioContext;
    if (ctx.state === 'suspended') void ctx.resume();

    this.stop();
    const start = ctx.currentTime + 0.02;
    for (const note of notes) this.scheduleNote(ctx, note, start + note.at);
  }

  private scheduleNote(ctx: AudioContext, note: JingleNote, time: number): void {
    const source = ctx.createBufferSource();
    source.buffer = this.bufferFor(ctx, note);
    this.driveCurve ??= makeDriveCurve(5);
    createGuitarAmp(ctx, source, this.driveCurve, this.volume * (note.level ?? 1));
    if (note.dive) {
      // Alavanca: a nota ataca afinada e logo mergulha, como o "bwomp" de uma resposta errada.
      source.detune.setValueAtTime(0, time + 0.05);
      source.detune.linearRampToValueAtTime(note.dive, time + 0.45);
    }
    source.start(time);
    source.onended = () => {
      this.sources = this.sources.filter(item => item !== source);
    };
    this.sources.push(source);
  }

  private bufferFor(ctx: AudioContext, note: JingleNote): AudioBuffer {
    const ring = note.ring ?? this.defaultRingSeconds;
    const key = `${note.midi}:${ring}`;
    let buffer = this.cache.get(key);
    if (!buffer) {
      const samples = synthesizePluck(midiToFrequency(note.midi), ctx.sampleRate, ring);
      buffer = ctx.createBuffer(1, samples.length, ctx.sampleRate);
      buffer.copyToChannel(samples as Float32Array<ArrayBuffer>, 0);
      this.cache.set(key, buffer);
    }
    return buffer;
  }
}

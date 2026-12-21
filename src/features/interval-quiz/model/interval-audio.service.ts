import { Injectable, OnDestroy, PLATFORM_ID, inject, signal } from '@angular/core';
import { isPlatformBrowser } from '@angular/common';
import { PreferencesService } from 'shared/lib/preferences.service';
import { createGuitarAmp, makeDriveCurve, midiToFrequency, synthesizePluck } from 'shared/lib/guitar-synth';

// Reexportados porque o spec do treino de ouvido (e quem já importava daqui) os usa por este caminho.
export { makeDriveCurve, midiToFrequency, synthesizePluck } from 'shared/lib/guitar-synth';

interface Voice {
  source: AudioBufferSourceNode;
  /** Último ganho da cadeia: é nele que o som é abafado ao parar. */
  gain: GainNode;
}

/**
 * Toca um intervalo melódico ascendente (nota de partida e, em seguida, a nota mais aguda) com som de
 * **guitarra elétrica de hard rock**: corda palhetada (`synthesizePluck`) passando por um amplificador
 * valvulado no Web Audio (filtro de graves, pré-ganho, saturação, realce de médios e caixa que corta os
 * agudos). A primeira nota continua ressoando enquanto a segunda começa, como numa corda de verdade, e cada
 * nota tem a própria cadeia de efeitos (senão as duas se misturariam na distorção e o intervalo ficaria turvo). SSR-safe: no servidor nada é criado nem tocado, e o `AudioContext` só
 * nasce no primeiro `play` (que vem de um clique do usuário, exigência dos navegadores).
 */
@Injectable({ providedIn: 'root' })
export class IntervalAudioService implements OnDestroy {
  private readonly isBrowser = isPlatformBrowser(inject(PLATFORM_ID));
  private readonly preferences = inject(PreferencesService);

  /** Verdadeiro enquanto o intervalo soa (o botão "Ouvir" usa para não empilhar toques). */
  readonly isPlaying = signal(false);

  /** Intervalo entre o início da primeira e o da segunda nota, em segundos. */
  private readonly noteSeconds = 1;
  /** Duração do som de cada nota (a primeira ressoa por cima da segunda). */
  private readonly ringSeconds = 2.2;

  private audioContext: AudioContext | null = null;
  private voices: Voice[] = [];
  private endTimer: ReturnType<typeof setTimeout> | null = null;
  /** Notas já sintetizadas (nota MIDI → amostras); são poucas e reaproveitadas entre as perguntas. */
  private readonly cache = new Map<number, AudioBuffer>();
  /** Curva da saturação (a mesma para todas as notas, criada uma vez). */
  private driveCurve: Float32Array | null = null;

  play(rootMidi: number, semitones: number): void {
    if (!this.isBrowser) return;
    const ctx = this.getAudioContext();
    if (!ctx) return;
    if (ctx.state === 'suspended') void ctx.resume();

    this.stop();
    const start = ctx.currentTime + 0.05;
    this.scheduleNote(ctx, rootMidi, start);
    this.scheduleNote(ctx, rootMidi + semitones, start + this.noteSeconds);

    this.isPlaying.set(true);
    this.endTimer = setTimeout(() => this.isPlaying.set(false), (this.noteSeconds * 2 + 0.05) * 1000);
  }

  stop(): void {
    if (this.endTimer !== null) {
      clearTimeout(this.endTimer);
      this.endTimer = null;
    }
    const ctx = this.audioContext;
    for (const { source, gain } of this.voices) {
      try {
        if (ctx) {
          // Abafa em 30 ms em vez de cortar seco (evita estalo).
          gain.gain.cancelScheduledValues(ctx.currentTime);
          gain.gain.setValueAtTime(gain.gain.value, ctx.currentTime);
          gain.gain.linearRampToValueAtTime(0, ctx.currentTime + 0.03);
          source.stop(ctx.currentTime + 0.04);
        } else {
          source.stop();
        }
      } catch {
        // já parou
      }
    }
    this.voices = [];
    this.isPlaying.set(false);
  }

  ngOnDestroy(): void {
    this.stop();
    if (this.audioContext) {
      void this.audioContext.close();
      this.audioContext = null;
      this.cache.clear();
    }
  }

  private getAudioContext(): AudioContext | null {
    if (!this.audioContext) this.audioContext = new AudioContext();
    return this.audioContext;
  }

  private bufferFor(ctx: AudioContext, midi: number): AudioBuffer {
    let buffer = this.cache.get(midi);
    if (!buffer) {
      const samples = synthesizePluck(midiToFrequency(midi), ctx.sampleRate, this.ringSeconds);
      buffer = ctx.createBuffer(1, samples.length, ctx.sampleRate);
      buffer.copyToChannel(samples as Float32Array<ArrayBuffer>, 0);
      this.cache.set(midi, buffer);
    }
    return buffer;
  }

  private scheduleNote(ctx: AudioContext, midi: number, time: number): void {
    const source = ctx.createBufferSource();
    source.buffer = this.bufferFor(ctx, midi);
    this.driveCurve ??= makeDriveCurve(5);
    const gain = createGuitarAmp(ctx, source, this.driveCurve, 0.28 * this.preferences.volumeGain());
    source.start(time);
    this.voices.push({ source, gain });
  }
}

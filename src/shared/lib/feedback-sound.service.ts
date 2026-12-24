import { Injectable, PLATFORM_ID, inject } from '@angular/core';
import { isPlatformBrowser } from '@angular/common';
import { PreferencesService } from 'shared/lib/preferences.service';

/** Jingles de feedback: arquivos `.wav` em `public/audio/` (servidos na raiz do site). */
export const FEEDBACK_SOUND_URLS = {
  correct: '/audio/correct.wav',
  wrong: '/audio/wrong.wav',
  result: '/audio/result.wav'
} as const;

type SoundName = keyof typeof FEEDBACK_SOUND_URLS;

/**
 * Jingles curtos de feedback dos quizzes (acerto, erro e resultado), tocados pelo **Web Audio** a partir dos
 * arquivos de `public/audio/`. Não usa `Audio()`/`<audio>`: no iOS o `volume` desses elementos é somente leitura
 * (o slider de volume não teria efeito) e o sistema os mostra como um player de música.
 * Os arquivos são baixados uma vez (inteiros, por isso funcionam offline) e decodificados no primeiro uso.
 * SSR-safe: no servidor nada é baixado nem criado.
 */
@Injectable({ providedIn: 'root' })
export class FeedbackSoundService {
  private readonly isBrowser = isPlatformBrowser(inject(PLATFORM_ID));
  private readonly preferences = inject(PreferencesService);

  private audioContext: AudioContext | null = null;
  private readonly files = new Map<SoundName, Promise<ArrayBuffer>>();
  private readonly buffers = new Map<SoundName, Promise<AudioBuffer>>();
  private readonly playing = new Map<SoundName, AudioBufferSourceNode>();

  constructor() {
    if (!this.isBrowser) return;
    for (const name of Object.keys(FEEDBACK_SOUND_URLS) as SoundName[]) {
      this.file(name).catch(() => undefined);
    }
  }

  /**
   * Libera o áudio. Chame de dentro de um gesto (toque ou clique) quando o som só for tocado depois: o iOS não
   * deixa o `AudioContext` começar fora de um gesto.
   */
  unlock(): void {
    if (!this.isBrowser) return;
    this.audioContext ??= new AudioContext();
    // Além de `suspended`, o iOS tem o estado `interrupted` (ligação, tela bloqueada).
    if (this.audioContext.state !== 'running') void this.audioContext.resume().catch(() => undefined);
  }

  playCorrect(): void {
    void this.play('correct');
  }

  playWrong(): void {
    void this.play('wrong');
  }

  playResult(): void {
    void this.play('result');
  }

  private async play(name: SoundName): Promise<void> {
    if (!this.isBrowser || this.preferences.volumeGain() === 0) return;
    this.unlock();
    const ctx = this.audioContext;
    if (!ctx) return;
    try {
      const buffer = await this.buffer(ctx, name);
      // O mesmo jingle recomeça do início; jingles diferentes podem se sobrepor.
      this.playing.get(name)?.stop();
      const source = ctx.createBufferSource();
      const gain = ctx.createGain();
      source.buffer = buffer;
      gain.gain.value = this.preferences.volumeGain();
      source.connect(gain);
      gain.connect(ctx.destination);
      source.start();
      this.playing.set(name, source);
    } catch {
      // sem o arquivo ou sem suporte: fica sem som
    }
  }

  private file(name: SoundName): Promise<ArrayBuffer> {
    let file = this.files.get(name);
    if (!file) {
      file = fetch(FEEDBACK_SOUND_URLS[name]).then(response => {
        if (!response.ok) throw new Error(`HTTP ${response.status}`);
        return response.arrayBuffer();
      });
      // Se falhar, a próxima tentativa baixa de novo.
      file.catch(() => this.files.delete(name));
      this.files.set(name, file);
    }
    return file;
  }

  private buffer(ctx: AudioContext, name: SoundName): Promise<AudioBuffer> {
    let buffer = this.buffers.get(name);
    if (!buffer) {
      // `decodeAudioData` consome o ArrayBuffer, por isso o resultado é guardado.
      buffer = this.file(name).then(data => ctx.decodeAudioData(data));
      buffer.catch(() => {
        this.buffers.delete(name);
        this.files.delete(name);
      });
      this.buffers.set(name, buffer);
    }
    return buffer;
  }
}

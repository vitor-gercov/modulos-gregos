import { Injectable, PLATFORM_ID, inject } from '@angular/core';
import { isPlatformBrowser } from '@angular/common';
import { PreferencesService } from 'shared/lib/preferences.service';

/** Jingles de feedback: arquivos `.wav` em `public/audio/` (servidos na raiz do site). */
export const FEEDBACK_SOUND_URLS = {
  correct: '/audio/correct.wav',
  wrong: '/audio/wrong.wav',
  result: '/audio/result.wav'
} as const;

/**
 * Jingles curtos de feedback dos quizzes (acerto, erro e resultado), tocados com `Audio()` a partir dos
 * arquivos de `public/audio/`. Os três são criados e pré-carregados uma vez. SSR-safe: no servidor nada é criado.
 */
@Injectable({ providedIn: 'root' })
export class FeedbackSoundService {
  private readonly preferences = inject(PreferencesService);
  private readonly sounds = new Map<keyof typeof FEEDBACK_SOUND_URLS, HTMLAudioElement>();

  constructor() {
    if (!isPlatformBrowser(inject(PLATFORM_ID))) return;
    for (const [name, url] of Object.entries(FEEDBACK_SOUND_URLS)) {
      const audio = new Audio(url);
      audio.preload = 'auto';
      this.sounds.set(name as keyof typeof FEEDBACK_SOUND_URLS, audio);
    }
  }

  playCorrect(): void {
    this.play('correct');
  }

  playWrong(): void {
    this.play('wrong');
  }

  playResult(): void {
    this.play('result');
  }

  private play(name: keyof typeof FEEDBACK_SOUND_URLS): void {
    const audio = this.sounds.get(name);
    if (!audio) return;
    audio.volume = this.preferences.volumeGain();
    audio.currentTime = 0;
    void audio.play().catch(() => undefined);
  }
}

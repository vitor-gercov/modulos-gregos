import { FEEDBACK_SOUND_URLS } from './feedback-sound.service';

describe('jingles de feedback', () => {
  it('cada jingle aponta para um .wav em /audio/', () => {
    for (const url of Object.values(FEEDBACK_SOUND_URLS)) {
      expect(url).toMatch(/^\/audio\/[a-z]+\.wav$/);
    }
  });
});

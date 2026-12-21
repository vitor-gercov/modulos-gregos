import { TestBed } from '@angular/core/testing';
import { PreferencesService } from './preferences.service';

describe('PreferencesService (volume)', () => {
  let preferences: PreferencesService;

  beforeEach(() => {
    preferences = TestBed.inject(PreferencesService);
  });

  it('começa no volume máximo', () => {
    expect(preferences.volume()).toBe(100);
    expect(preferences.volumeGain()).toBe(1);
  });

  it('o ganho segue uma curva quadrática e 0 é mudo', () => {
    preferences.volume.set(50);
    expect(preferences.volumeGain()).toBeCloseTo(0.25, 5);
    preferences.volume.set(0);
    expect(preferences.volumeGain()).toBe(0);
  });
});

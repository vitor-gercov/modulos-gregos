import { TestBed } from '@angular/core/testing';
import { IntervalAudioService } from './interval-audio.service';

/** `AudioContext` de mentira: guarda o que foi agendado, sem tocar nada. */
function fakeContext() {
  const param = () => ({ value: 0, cancelScheduledValues: () => {}, setValueAtTime: () => {}, linearRampToValueAtTime: () => {} });
  const node = () => ({ connect: () => {}, gain: param(), frequency: param(), Q: param() });
  const sources: { starts: number[]; stops: number }[] = [];
  const context = {
    currentTime: 10,
    sampleRate: 8000,
    state: 'running',
    destination: {},
    createGain: node,
    createBiquadFilter: node,
    createWaveShaper: node,
    createBuffer: () => ({ copyToChannel: () => {} }),
    createBufferSource: () => {
      const record = { starts: [] as number[], stops: 0 };
      sources.push(record);
      return { ...node(), start: (time: number) => record.starts.push(time), stop: () => record.stops++ };
    },
    close: () => Promise.resolve()
  };
  return { context, sources };
}

describe('IntervalAudioService', () => {
  let fake: ReturnType<typeof fakeContext>;
  let service: IntervalAudioService;

  beforeEach(() => {
    jasmine.clock().install();
    fake = fakeContext();
    spyOn(window, 'AudioContext').and.callFake(function () { return fake.context as unknown as AudioContext; });
    TestBed.configureTestingModule({});
    service = TestBed.inject(IntervalAudioService);
  });

  afterEach(() => jasmine.clock().uninstall());

  it('agenda a segunda nota 1 s depois da primeira e libera o botão ao terminar', () => {
    service.play(48, 7);
    expect(fake.sources.map(s => s.starts[0])).toEqual([10.05, 11.05]);
    expect(service.isPlaying()).toBeTrue();
    jasmine.clock().tick(2049);
    expect(service.isPlaying()).toBeTrue();
    jasmine.clock().tick(2);
    expect(service.isPlaying()).toBeFalse();
  });

  it('parar (ou tocar de novo) abafa o que estava soando', () => {
    service.play(48, 7);
    service.play(50, 4);
    expect(fake.sources.map(s => s.stops)).toEqual([1, 1, 0, 0]);
    service.stop();
    expect(fake.sources.map(s => s.stops)).toEqual([1, 1, 1, 1]);
    expect(service.isPlaying()).toBeFalse();
  });
});

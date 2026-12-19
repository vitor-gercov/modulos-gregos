// Som de guitarra elétrica (hard rock) compartilhado: corda palhetada por Karplus-Strong + amplificador valvulado
// no Web Audio. Usado pelo treino de ouvido (`IntervalAudioService`) e pelos jingles de acerto e erro
// (`FeedbackSoundService`). Nada aqui toca em APIs de navegador fora das funções que recebem um `AudioContext`.

/** Frequência em Hz de uma nota MIDI (69 = A4 = 440 Hz). */
export function midiToFrequency(midi: number): number {
  return 440 * Math.pow(2, (midi - 69) / 12);
}

/**
 * Gera as amostras de uma corda palhetada pelo algoritmo de Karplus-Strong: um sopro de ruído (a palhetada)
 * circula numa linha de atraso com média entre amostras vizinhas, que vai tirando os agudos aos poucos.
 * O atraso é fracionário (interpolação linear) para a afinação ficar exata, e a média já atrasa meia amostra,
 * descontada no cálculo. É a matéria-prima do som de guitarra: a distorção vem depois, no amplificador
 * (`createAmp`). Função pura (testável sem áudio).
 */
export function synthesizePluck(frequency: number, sampleRate: number, seconds: number, random: () => number = Math.random): Float32Array {
  const length = Math.max(1, Math.floor(sampleRate * seconds));
  const out = new Float32Array(length);
  const delay = sampleRate / frequency - 0.5;
  const whole = Math.floor(delay);
  const frac = delay - whole;
  // A cada volta do laço o som perde um pouco; mantém o decaimento parecido em todas as alturas (~4 s até −60 dB:
  // corda de guitarra elétrica sustenta bastante, ainda mais com o amplificador comprimindo).
  const loopGain = Math.min(0.9995, Math.pow(0.001, 1 / (frequency * 4)));

  // Palhetada: ruído pouco suavizado, para o ataque sair brilhante (captador + palheta dura).
  let smooth = 0;
  const attack = Math.min(length, whole + 2);
  for (let n = 0; n < attack; n++) {
    smooth = smooth * 0.15 + (random() * 2 - 1) * 0.85;
    out[n] = smooth;
  }
  for (let n = attack; n < length; n++) {
    const a = (1 - frac) * out[n - whole] + frac * out[n - whole - 1];
    const b = (1 - frac) * out[n - whole - 1] + frac * out[n - whole - 2];
    out[n] = loopGain * 0.5 * (a + b);
  }

  // Normaliza o pico e termina com um fade curto (sem estalo no corte).
  let peak = 0;
  for (let n = 0; n < length; n++) peak = Math.max(peak, Math.abs(out[n]));
  const scale = peak > 0 ? 0.7 / peak : 1;
  const fade = Math.min(length, Math.floor(sampleRate * 0.05));
  for (let n = 0; n < length; n++) {
    const tail = length - n < fade ? (length - n) / fade : 1;
    out[n] *= scale * tail;
  }
  return out;
}

/**
 * Curva de saturação de válvula para o `WaveShaper`: tanh assimétrico (o pequeno deslocamento deixa os semiciclos
 * desiguais, o que acrescenta harmônicos pares e dá o "calor" de amp valvulado). `drive` maior = mais sujo.
 * Função pura.
 */
export function makeDriveCurve(drive: number, samples = 2048): Float32Array {
  const bias = 0.03;
  const curve = new Float32Array(samples);
  const offset = Math.tanh(drive * bias);
  let peak = 0;
  for (let i = 0; i < samples; i++) {
    const x = (i / (samples - 1)) * 2 - 1;
    curve[i] = Math.tanh(drive * (x + bias)) - offset;
    peak = Math.max(peak, Math.abs(curve[i]));
  }
  // Normaliza para o pico ser 1 (o lado negativo, mais "cheio", fica em −1 e o positivo em ~0,75).
  for (let i = 0; i < samples; i++) curve[i] /= peak;
  return curve;
}

/**
 * Amplificador de guitarra no Web Audio: `source` → corta graves (evita lama) → pré-ganho alto → saturação
 * (`makeDriveCurve`, 4x de oversampling contra serrilhado) → realce de médios (a "mordida" do hard rock) → caixa
 * (corta acima de ~4,5 kHz) → volume. Devolve o ganho final, ligado à saída (é nele que se abafa o som).
 * `driveCurve` vem de fora para ser criada uma vez só por serviço.
 */
export function createGuitarAmp(ctx: AudioContext, source: AudioNode, driveCurve: Float32Array, volumeGain: number): GainNode {
  const lowCut = ctx.createBiquadFilter();
  lowCut.type = 'highpass';
  lowCut.frequency.value = 90;

  const preGain = ctx.createGain();
  preGain.gain.value = 4;

  const shaper = ctx.createWaveShaper();
  shaper.curve = driveCurve as Float32Array<ArrayBuffer>;
  shaper.oversample = '4x';

  const mids = ctx.createBiquadFilter();
  mids.type = 'peaking';
  mids.frequency.value = 1600;
  mids.Q.value = 0.9;
  mids.gain.value = 5;

  const cabinet = ctx.createBiquadFilter();
  cabinet.type = 'lowpass';
  cabinet.frequency.value = 4500;
  cabinet.Q.value = 0.7;

  const volume = ctx.createGain();
  volume.gain.value = volumeGain;

  source.connect(lowCut);
  lowCut.connect(preGain);
  preGain.connect(shaper);
  shaper.connect(mids);
  mids.connect(cabinet);
  cabinet.connect(volume);
  volume.connect(ctx.destination);
  return volume;
}

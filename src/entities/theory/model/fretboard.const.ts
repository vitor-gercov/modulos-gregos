export const ALL_NOTES = ['C', 'C#', 'D', 'D#', 'E', 'F', 'F#', 'G', 'G#', 'A', 'A#', 'B'] as const;
export type Note = typeof ALL_NOTES[number];

// Strings in tablature order (1st/high → 6th/low). `startNote` = índice em ALL_NOTES da corda solta.
export const GUITAR_STRINGS = [
  { number: '1ª', label: 'e', startNote: 4 },  // E4
  { number: '2ª', label: 'B', startNote: 11 }, // B3
  { number: '3ª', label: 'G', startNote: 7 },  // G3
  { number: '4ª', label: 'D', startNote: 2 },  // D3
  { number: '5ª', label: 'A', startNote: 9 },  // A2
  { number: '6ª', label: 'E', startNote: 4 },  // E2
] as const;

/** Número MIDI de cada corda solta na afinação padrão, na mesma ordem de `GUITAR_STRINGS` (1ª → 6ª). */
export const OPEN_STRING_MIDI = [64, 59, 55, 50, 45, 40] as const;

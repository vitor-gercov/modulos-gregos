/**
 * Músicas de referência para reconhecer intervalos de ouvido: nas duas primeiras notas da melodia (ou do riff)
 * o intervalo é ascendente. `note` esclarece quando o intervalo não está logo no começo.
 */
export interface IntervalSong {
  symbol: string;
  name: string;
  songs: readonly string[];
  note?: string;
}

export const INTERVAL_SONGS: readonly IntervalSong[] = [
  { symbol: '2m', name: 'Segunda menor', songs: ['Tubarão (tema do filme)'] },
  {
    symbol: '2M',
    name: 'Segunda maior',
    songs: ['Parabéns pra você (Happy Birthday)'],
    note: 'O intervalo está entre a 2ª e a 3ª nota: a 1ª se repete'
  },
  { symbol: '3m', name: 'Terça menor', songs: ['Smoke on the Water', 'Seven Nation Army'] },
  { symbol: '3M', name: 'Terça maior', songs: ['When the Saints Go Marching In'] },
  { symbol: '4J', name: 'Quarta justa', songs: ['Marcha nupcial (Here Comes the Bride)', 'Amazing Grace'] },
  { symbol: 'TT', name: 'Trítono', songs: ['Os Simpsons (tema)', 'Maria (West Side Story)'] },
  { symbol: '5J', name: 'Quinta justa', songs: ['Star Wars (tema principal)', 'Twinkle, Twinkle, Little Star'] },
  { symbol: '6m', name: 'Sexta menor', songs: ['The Entertainer'] },
  { symbol: '6M', name: 'Sexta maior', songs: ['My Bonnie Lies Over the Ocean'] },
  { symbol: '7m', name: 'Sétima menor', songs: ['Star Trek (tema original)'] },
  { symbol: '7M', name: 'Sétima maior', songs: ['Take On Me'] },
  { symbol: '8J', name: 'Oitava justa', songs: ['Somewhere Over the Rainbow'] }
];

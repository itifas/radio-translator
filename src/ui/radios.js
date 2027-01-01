// kind: 'fm' = handheld or FM mobile, clean with squelch. 'hf' = mostly SSB, with constant noise.
export const RADIOS = [
  { name: 'Baofeng UV-5R', kind: 'fm' },
  { name: 'Baofeng UV-9R', kind: 'fm' },
  { name: 'Quansheng UV-K5', kind: 'fm' },
  { name: 'Icom IC-705', kind: 'hf' },
  { name: 'Icom IC-7100', kind: 'hf' },
  { name: 'Icom IC-7300', kind: 'hf' },
  { name: 'Kenwood TS-590SG', kind: 'hf' },
  { name: 'Xiegu G90', kind: 'hf' },
  { name: 'Yaesu FT-710', kind: 'hf' },
  { name: 'Yaesu FT-857D', kind: 'hf' },
  { name: 'Yaesu FT-891', kind: 'hf' },
  { name: 'Yaesu FT-991A', kind: 'hf' },
];
// How far above the noise speech must be, and how long a pause ends a piece.
export const PRESETS = { fm: { ratio: 1.7, hangMs: 800 }, hf: { ratio: 1.4, hangMs: 1000 } };

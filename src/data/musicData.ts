export const CHROMATIC_NOTES = ["C", "C#/Db", "D", "D#/Eb", "E", "F", "F#/Gb", "G", "G#/Ab", "A", "A#/Bb", "B"];
export const NOTES_SHARP = ["C", "C#", "D", "D#", "E", "F", "F#", "G", "G#", "A", "A#", "B"];
export const NOTES_FLAT =  ["C", "Db", "D", "Eb", "E", "F", "Gb", "G", "Ab", "A", "Bb", "B"];

export const NOTE_COLORS: Record<string, string> = {
  "C":  "#ef4444",
  "C#": "#f97316", "Db": "#f97316",
  "D":  "#eab308",
  "D#": "#84cc16", "Eb": "#84cc16",
  "E":  "#22c55e",
  "F":  "#06b6d4",
  "F#": "#3b82f6", "Gb": "#3b82f6",
  "G":  "#6366f1",
  "G#": "#a855f7", "Ab": "#a855f7",
  "A":  "#ec4899",
  "A#": "#f43f5e", "Bb": "#f43f5e",
  "B":  "#fb923c",
};

// Major scale formula: W W H W W W H  (2 2 1 2 2 2 1)
export const MAJOR_SCALE_STEPS = [2, 2, 1, 2, 2, 2, 1];
// Natural minor scale: W H W W H W W  (2 1 2 2 1 2 2)
export const MINOR_SCALE_STEPS = [2, 1, 2, 2, 1, 2, 2];
// Pentatonic major: W W 1.5 W 1.5  (2 2 3 2 3)
export const PENT_MAJOR_STEPS = [2, 2, 3, 2, 3];
// Pentatonic minor: 1.5 W W 1.5 W  (3 2 2 3 2)
export const PENT_MINOR_STEPS = [3, 2, 2, 3, 2];
// Blues scale: (3 2 1 1 3 2)
export const BLUES_SCALE_STEPS = [3, 2, 1, 1, 3, 2];

export function buildScale(root: string, steps: number[]): string[] {
  const rootIdx = NOTES_SHARP.indexOf(root);
  if (rootIdx === -1) {
    // try flat
    const flatIdx = NOTES_FLAT.indexOf(root);
    if (flatIdx === -1) return [];
    const scale = [NOTES_FLAT[flatIdx]];
    let cur = flatIdx;
    for (const step of steps.slice(0, -1)) {
      cur = (cur + step) % 12;
      scale.push(NOTES_FLAT[cur]);
    }
    return scale;
  }
  const scale = [NOTES_SHARP[rootIdx]];
  let cur = rootIdx;
  for (const step of steps.slice(0, -1)) {
    cur = (cur + step) % 12;
    scale.push(NOTES_SHARP[cur]);
  }
  return scale;
}

export const INTERVALS = [
  { semitones: 0,  short: "P1",  name: "Perfect Unison",   quality: "Consonant", feeling: "Same note — home" },
  { semitones: 1,  short: "m2",  name: "Minor 2nd",        quality: "Dissonant", feeling: "Tense, horror film" },
  { semitones: 2,  short: "M2",  name: "Major 2nd",        quality: "Mild",      feeling: "Stepwise motion" },
  { semitones: 3,  short: "m3",  name: "Minor 3rd",        quality: "Consonant", feeling: "Sad, dark" },
  { semitones: 4,  short: "M3",  name: "Major 3rd",        quality: "Consonant", feeling: "Happy, bright" },
  { semitones: 5,  short: "P4",  name: "Perfect 4th",      quality: "Consonant", feeling: "Strong, open" },
  { semitones: 6,  short: "TT",  name: "Tritone (dim5)",   quality: "Dissonant", feeling: "Evil, unstable" },
  { semitones: 7,  short: "P5",  name: "Perfect 5th",      quality: "Consonant", feeling: "Powerful, stable" },
  { semitones: 8,  short: "m6",  name: "Minor 6th",        quality: "Consonant", feeling: "Bittersweet" },
  { semitones: 9,  short: "M6",  name: "Major 6th",        quality: "Consonant", feeling: "Warm, nostalgic" },
  { semitones: 10, short: "m7",  name: "Minor 7th",        quality: "Mild",      feeling: "Bluesy, funky" },
  { semitones: 11, short: "M7",  name: "Major 7th",        quality: "Dissonant", feeling: "Dreamy, jazzy" },
  { semitones: 12, short: "P8",  name: "Perfect Octave",   quality: "Consonant", feeling: "Same note, higher" },
];

export const GUITAR_STRINGS = ["e (high)", "B", "G", "D", "A", "E (low)"];
export const GUITAR_TUNING = [4, 11, 7, 2, 9, 4]; // EADGBE as note indices (E=4,A=9,D=2,G=7,B=11,e=4)
// Low E=0, A=1, D=2, G=3, B=4, High E=5
export const OPEN_STRINGS_IDX = [4, 9, 2, 7, 11, 4]; // E A D G B E

export const MODES = [
  {
    name: "Ionian (Major)",
    steps: [2,2,1,2,2,2,1],
    feeling: "Happy, bright, uplifting",
    use: "Pop, folk, country",
    color: "#eab308",
    relativeMode: "1st mode",
    example: "C D E F G A B",
  },
  {
    name: "Dorian",
    steps: [2,1,2,2,2,1,2],
    feeling: "Minor but funky, jazzy",
    use: "Blues, jazz, rock",
    color: "#22c55e",
    relativeMode: "2nd mode",
    example: "D E F G A B C",
  },
  {
    name: "Phrygian",
    steps: [1,2,2,2,1,2,2],
    feeling: "Dark, Spanish, exotic",
    use: "Metal, flamenco",
    color: "#ef4444",
    relativeMode: "3rd mode",
    example: "E F G A B C D",
  },
  {
    name: "Lydian",
    steps: [2,2,2,1,2,2,1],
    feeling: "Dreamy, floating, magical",
    use: "Film scores, Joe Satriani",
    color: "#a855f7",
    relativeMode: "4th mode",
    example: "F G A B C D E",
  },
  {
    name: "Mixolydian",
    steps: [2,2,1,2,2,1,2],
    feeling: "Bluesy major, rock & roll",
    use: "Blues rock, classic rock",
    color: "#f97316",
    relativeMode: "5th mode",
    example: "G A B C D E F",
  },
  {
    name: "Aeolian (Natural Minor)",
    steps: [2,1,2,2,1,2,2],
    feeling: "Sad, dark, emotional",
    use: "Rock, metal, pop",
    color: "#3b82f6",
    relativeMode: "6th mode",
    example: "A B C D E F G",
  },
  {
    name: "Locrian",
    steps: [1,2,2,1,2,2,2],
    feeling: "Very dark, unstable, tense",
    use: "Metal, experimental",
    color: "#6b7280",
    relativeMode: "7th mode",
    example: "B C D E F G A",
  },
];

export const CIRCLE_OF_FIFTHS = [
  { key: "C",  major: "C major",  minor: "A minor",  sharps: 0, flats: 0 },
  { key: "G",  major: "G major",  minor: "E minor",  sharps: 1, flats: 0 },
  { key: "D",  major: "D major",  minor: "B minor",  sharps: 2, flats: 0 },
  { key: "A",  major: "A major",  minor: "F# minor", sharps: 3, flats: 0 },
  { key: "E",  major: "E major",  minor: "C# minor", sharps: 4, flats: 0 },
  { key: "B",  major: "B major",  minor: "G# minor", sharps: 5, flats: 0 },
  { key: "F#", major: "F#/Gb major", minor: "D#/Eb minor", sharps: 6, flats: 6 },
  { key: "Db", major: "Db major", minor: "Bb minor", sharps: 0, flats: 5 },
  { key: "Ab", major: "Ab major", minor: "F minor",  sharps: 0, flats: 4 },
  { key: "Eb", major: "Eb major", minor: "C minor",  sharps: 0, flats: 3 },
  { key: "Bb", major: "Bb major", minor: "G minor",  sharps: 0, flats: 2 },
  { key: "F",  major: "F major",  minor: "D minor",  sharps: 0, flats: 1 },
];

export const CHORD_FORMULAS: Record<string, { intervals: number[]; symbol: string; feeling: string }> = {
  "Major":       { intervals: [0, 4, 7],     symbol: "",    feeling: "Happy, stable" },
  "Minor":       { intervals: [0, 3, 7],     symbol: "m",   feeling: "Sad, emotional" },
  "Diminished":  { intervals: [0, 3, 6],     symbol: "dim", feeling: "Tense, unstable" },
  "Augmented":   { intervals: [0, 4, 8],     symbol: "aug", feeling: "Mysterious, dreamy" },
  "Major 7":     { intervals: [0, 4, 7, 11], symbol: "maj7",feeling: "Jazzy, sophisticated" },
  "Dominant 7":  { intervals: [0, 4, 7, 10], symbol: "7",   feeling: "Bluesy, tense" },
  "Minor 7":     { intervals: [0, 3, 7, 10], symbol: "m7",  feeling: "Smooth, jazzy" },
  "Minor 7b5":   { intervals: [0, 3, 6, 10], symbol: "m7b5",feeling: "Dark, jazz" },
  "Suspended 2": { intervals: [0, 2, 7],     symbol: "sus2",feeling: "Open, airy" },
  "Suspended 4": { intervals: [0, 5, 7],     symbol: "sus4",feeling: "Anticipation" },
  "Add 9":       { intervals: [0, 4, 7, 14], symbol: "add9",feeling: "Colorful, pop" },
};

export const DIATONIC_CHORDS_MAJOR = [
  { degree: "I",   quality: "Major",     role: "Tonic",      roman: "I" },
  { degree: "II",  quality: "Minor",     role: "Supertonic", roman: "ii" },
  { degree: "III", quality: "Minor",     role: "Mediant",    roman: "iii" },
  { degree: "IV",  quality: "Major",     role: "Subdominant",roman: "IV" },
  { degree: "V",   quality: "Major",     role: "Dominant",   roman: "V" },
  { degree: "VI",  quality: "Minor",     role: "Submediant", roman: "vi" },
  { degree: "VII", quality: "Diminished",role: "Leading Tone",roman: "vii°" },
];

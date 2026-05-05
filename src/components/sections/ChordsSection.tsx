import { useState } from "react";
import SectionWrapper, { Card, CardTitle, Badge } from "../SectionWrapper";
import { NOTES_SHARP, NOTE_COLORS, CHORD_FORMULAS } from "../../data/musicData";

function ChordDiagram({ name, frets, fingers }: { name: string; frets: (number | "x")[]; fingers: (number | "")[]; }) {
  const minFret = Math.min(...frets.filter(f => typeof f === "number" && f > 0) as number[]);
  const maxFret = Math.max(...frets.filter(f => typeof f === "number") as number[]);
  const startFret = minFret <= 1 ? 1 : minFret;
  const numFrets = Math.max(4, maxFret - startFret + 1);

  const strings = ["e", "B", "G", "D", "A", "E"];

  return (
    <div className="flex flex-col items-center">
      <div className="text-white font-bold text-sm mb-1">{name}</div>
      <div className="relative" style={{ width: `${6 * 28}px`, height: `${numFrets * 28 + 32}px` }}>
        {/* Nut or fret number */}
        {startFret === 1 ? (
          <div className="absolute top-6 left-0 right-0 h-2 bg-gray-300 rounded" />
        ) : (
          <div className="absolute top-0 right-0 text-xs text-gray-400">{startFret}fr</div>
        )}
        {/* Strings */}
        {strings.map((_, i) => (
          <div key={i} className="absolute top-6 bottom-0 w-0.5 bg-gray-600"
            style={{ left: `${i * 28 + 13}px` }} />
        ))}
        {/* Frets */}
        {Array.from({ length: numFrets }).map((_, f) => (
          <div key={f} className="absolute left-0 right-0 h-0.5 bg-gray-600"
            style={{ top: `${f * 28 + 34}px` }} />
        ))}
        {/* Dots */}
        {frets.map((fret, i) => {
          if (fret === "x" || fret === 0) return null;
          const fretNum = fret as number;
          const row = fretNum - startFret;
          return (
            <div key={i}
              className="absolute w-6 h-6 rounded-full flex items-center justify-center text-xs font-bold text-white z-10"
              style={{
                left: `${i * 28 + 1}px`,
                top: `${row * 28 + 21}px`,
                backgroundColor: fretNum === 0 ? "transparent" : "#f59e0b"
              }}
            >
              {fingers[i] || ""}
            </div>
          );
        })}
        {/* Open/muted */}
        {frets.map((fret, i) => (
          <div key={i} className="absolute text-xs flex items-center justify-center"
            style={{ left: `${i * 28 + 5}px`, top: "0px", width: "18px", height: "18px" }}>
            {fret === "x" ? <span className="text-red-400 font-bold text-sm">×</span>
              : fret === 0 ? <span className="text-green-400 font-bold text-sm">○</span>
              : null}
          </div>
        ))}
        {/* String labels */}
        {strings.map((s, i) => (
          <div key={i} className="absolute text-xs text-gray-500 text-center"
            style={{ left: `${i * 28 + 5}px`, bottom: "-16px", width: "18px" }}>
            {s}
          </div>
        ))}
      </div>
    </div>
  );
}

const OPEN_CHORDS: Array<{ name: string; frets: (number | "x")[]; fingers: (number | "")[]; type: string }> = [
  { name: "E major", frets: [0, 2, 2, 1, 0, 0], fingers: ["", 2, 3, 1, "", ""], type: "major" },
  { name: "A major", frets: ["x", 0, 2, 2, 2, 0], fingers: ["", "", 2, 1, 3, ""], type: "major" },
  { name: "D major", frets: ["x", "x", 0, 2, 3, 2], fingers: ["", "", "", 1, 3, 2], type: "major" },
  { name: "G major", frets: [3, 2, 0, 0, 0, 3], fingers: [2, 1, "", "", "", 3], type: "major" },
  { name: "C major", frets: ["x", 3, 2, 0, 1, 0], fingers: ["", 3, 2, "", 1, ""], type: "major" },
  { name: "F major", frets: [1, 1, 2, 3, 3, 1], fingers: [1, 1, 2, 3, 4, 1], type: "major" },
  { name: "E minor", frets: [0, 2, 2, 0, 0, 0], fingers: ["", 2, 3, "", "", ""], type: "minor" },
  { name: "A minor", frets: ["x", 0, 2, 2, 1, 0], fingers: ["", "", 3, 2, 1, ""], type: "minor" },
  { name: "D minor", frets: ["x", "x", 0, 2, 3, 1], fingers: ["", "", "", 2, 3, 1], type: "minor" },
  { name: "G minor", frets: [3, 1, 0, 0, 3, 3], fingers: [3, 1, "", "", 4, 4], type: "minor" },
  { name: "B minor", frets: ["x", 2, 4, 4, 3, 2], fingers: ["", 1, 3, 4, 2, 1], type: "minor" },
  { name: "E7",      frets: [0, 2, 0, 1, 0, 0], fingers: ["", 2, "", 1, "", ""], type: "7th" },
  { name: "A7",      frets: ["x", 0, 2, 0, 2, 0], fingers: ["", "", 2, "", 3, ""], type: "7th" },
  { name: "D7",      frets: ["x", "x", 0, 2, 1, 2], fingers: ["", "", "", 2, 1, 3], type: "7th" },
  { name: "G7",      frets: [3, 2, 0, 0, 0, 1], fingers: [3, 2, "", "", "", 1], type: "7th" },
  { name: "C7",      frets: ["x", 3, 2, 3, 1, 0], fingers: ["", 3, 2, 4, 1, ""], type: "7th" },
  { name: "Asus2",   frets: ["x", 0, 2, 2, 0, 0], fingers: ["", "", 1, 2, "", ""], type: "sus" },
  { name: "Dsus2",   frets: ["x", "x", 0, 2, 3, 0], fingers: ["", "", "", 1, 2, ""], type: "sus" },
  { name: "Esus4",   frets: [0, 2, 2, 2, 0, 0], fingers: ["", 2, 3, 4, "", ""], type: "sus" },
];

export default function ChordsSection() {
  const [chordRoot, setChordRoot] = useState("C");
  const [chordType, setChordType] = useState("Major");
  const [filter, setFilter] = useState<"all" | "major" | "minor" | "7th" | "sus">("all");

  const rootIdx = NOTES_SHARP.indexOf(chordRoot);
  const formula = CHORD_FORMULAS[chordType];
  const chordNotes = formula ? formula.intervals.map(semis => NOTES_SHARP[(rootIdx + semis) % 12]) : [];

  const filteredChords = filter === "all" ? OPEN_CHORDS : OPEN_CHORDS.filter(c => c.type === filter);

  return (
    <SectionWrapper
      icon="🎹"
      title="Chords & Harmony"
      subtitle="Triads, 7ths, chord formulas — the language of harmony"
      tip="A chord is 3 or more notes played together. Every chord is built from intervals above a root note. Once you understand the formula, you can build ANY chord from ANY root!"
    >
      {/* What is a chord */}
      <Card>
        <CardTitle>🤔 What Makes a Chord?</CardTitle>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 text-sm">
          <div className="bg-gray-800 rounded-xl p-4">
            <h4 className="text-amber-400 font-bold mb-2">Triads (3 notes)</h4>
            <p className="text-gray-400">The simplest chords. Built by stacking <strong className="text-white">thirds</strong> on top of a root note. Major, minor, diminished, and augmented are all triads.</p>
          </div>
          <div className="bg-gray-800 rounded-xl p-4">
            <h4 className="text-amber-400 font-bold mb-2">7th Chords (4 notes)</h4>
            <p className="text-gray-400">Add a 4th note (a 7th interval above root). Creates richer, more colorful harmony. Dominant 7th is the blues chord!</p>
          </div>
          <div className="bg-gray-800 rounded-xl p-4">
            <h4 className="text-amber-400 font-bold mb-2">Extended Chords (5+ notes)</h4>
            <p className="text-gray-400">Add 9ths, 11ths, 13ths. Common in jazz and funk. Cmaj9, Am11, G13...</p>
          </div>
        </div>
      </Card>

      {/* Formula Builder */}
      <Card>
        <CardTitle>🔧 Chord Formula Builder</CardTitle>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div>
            <label className="text-sm text-gray-400 block mb-2">Root Note:</label>
            <div className="flex flex-wrap gap-2 mb-4">
              {NOTES_SHARP.map(n => (
                <button key={n} onClick={() => setChordRoot(n)}
                  className={`px-2.5 py-1 rounded-lg text-xs font-bold transition-all ${chordRoot === n ? "text-gray-900 scale-110" : "bg-gray-800 text-gray-300 hover:bg-gray-700"}`}
                  style={chordRoot === n ? { backgroundColor: NOTE_COLORS[n] } : {}}>
                  {n}
                </button>
              ))}
            </div>
            <label className="text-sm text-gray-400 block mb-2">Chord Type:</label>
            <div className="grid grid-cols-2 gap-2">
              {Object.keys(CHORD_FORMULAS).map(type => (
                <button key={type} onClick={() => setChordType(type)}
                  className={`px-3 py-2 rounded-xl text-xs font-semibold text-left transition-all border ${
                    chordType === type ? "border-amber-500 bg-amber-500/20 text-amber-300" : "border-gray-700 bg-gray-800 text-gray-300 hover:border-gray-600"
                  }`}>
                  {chordRoot}{CHORD_FORMULAS[type].symbol || ""} — {type}
                </button>
              ))}
            </div>
          </div>

          <div>
            {formula && (
              <div>
                <h4 className="text-white font-semibold mb-3">
                  {chordRoot}{formula.symbol} — {chordType}
                </h4>
                <div className="flex gap-2 flex-wrap mb-4">
                  {chordNotes.map((note, i) => (
                    <div key={i} className="flex flex-col items-center">
                      <div className="w-14 h-14 rounded-xl flex flex-col items-center justify-center font-black text-gray-900 shadow"
                        style={{ backgroundColor: NOTE_COLORS[note] || "#6b7280" }}>
                        <span className="text-sm">{note}</span>
                        <span className="text-xs opacity-75">
                          {["R", "3", "5", "7", "9"][i]}
                        </span>
                      </div>
                      <span className="text-xs text-gray-500 mt-1">+{formula.intervals[i]} st</span>
                    </div>
                  ))}
                </div>
                <div className="bg-gray-800 rounded-xl p-4 text-sm space-y-2">
                  <div className="flex gap-2"><span className="text-gray-400">Symbol:</span><span className="text-white font-mono font-bold">{chordRoot}{formula.symbol}</span></div>
                  <div className="flex gap-2"><span className="text-gray-400">Notes:</span><span className="text-white">{chordNotes.join(" – ")}</span></div>
                  <div className="flex gap-2"><span className="text-gray-400">Intervals:</span><span className="text-white font-mono">{formula.intervals.join(" – ")} semitones</span></div>
                  <div className="flex gap-2"><span className="text-gray-400">Feeling:</span><em className="text-amber-200">{formula.feeling}</em></div>
                </div>
              </div>
            )}
          </div>
        </div>
      </Card>

      {/* Chord quality explained */}
      <Card>
        <CardTitle>🎭 Chord Qualities — What Each Type Feels Like</CardTitle>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-3 text-sm">
          {[
            { type: "Major", symbol: "", color: "amber", feel: "Happy, bright, resolved", ex: "C, G, D, A, E, F" },
            { type: "Minor", symbol: "m", color: "blue", feel: "Sad, dark, emotional", ex: "Am, Em, Dm" },
            { type: "Diminished", symbol: "°", color: "red", feel: "Very tense, unstable", ex: "Bdim, used as vii°" },
            { type: "Augmented", symbol: "+", color: "purple", feel: "Mysterious, floating", ex: "Caug, E+, rare" },
            { type: "Dominant 7", symbol: "7", color: "red", feel: "Bluesy tension", ex: "G7, A7, E7" },
            { type: "Major 7", symbol: "maj7", color: "amber", feel: "Jazz, sophisticated", ex: "Cmaj7, Gmaj7" },
            { type: "Minor 7", symbol: "m7", color: "blue", feel: "Smooth, jazz", ex: "Am7, Dm7, Em7" },
            { type: "Suspended", symbol: "sus", color: "green", feel: "Ambiguous, open, floaty", ex: "Dsus2, Asus4" },
          ].map(c => (
            <div key={c.type} className={`rounded-xl p-3 border ${
              c.color === "amber" ? "bg-amber-500/10 border-amber-500/20" :
              c.color === "blue" ? "bg-blue-500/10 border-blue-500/20" :
              c.color === "red" ? "bg-red-500/10 border-red-500/20" :
              c.color === "green" ? "bg-green-500/10 border-green-500/20" :
              "bg-purple-500/10 border-purple-500/20"
            }`}>
              <div className="font-mono font-black text-white text-sm">X{c.symbol}</div>
              <div className="font-semibold text-xs text-gray-200 mt-1">{c.type}</div>
              <p className="text-xs text-gray-400 mt-1">{c.feel}</p>
              <p className="text-xs text-gray-500 mt-1">{c.ex}</p>
            </div>
          ))}
        </div>
      </Card>

      {/* Open chord diagrams */}
      <Card>
        <CardTitle>🎸 Essential Open Chord Diagrams</CardTitle>
        <div className="flex gap-2 mb-4 flex-wrap">
          {(["all", "major", "minor", "7th", "sus"] as const).map(f => (
            <button key={f} onClick={() => setFilter(f)}
              className={`px-3 py-1.5 rounded-lg text-xs font-bold transition-all capitalize ${
                filter === f ? "bg-amber-500 text-gray-900" : "bg-gray-800 text-gray-300 hover:bg-gray-700"
              }`}>
              {f === "all" ? "All Chords" : f === "7th" ? "7th Chords" : f === "sus" ? "Sus Chords" : f.charAt(0).toUpperCase() + f.slice(1)}
            </button>
          ))}
        </div>
        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6 gap-6 py-4">
          {filteredChords.map(chord => (
            <ChordDiagram key={chord.name} {...chord} />
          ))}
        </div>
        <div className="mt-4 bg-gray-800 rounded-xl p-4 text-xs text-gray-400">
          <span className="text-green-400 font-bold mr-2">○ = Open string (play unfretted)</span>
          <span className="text-red-400 font-bold mr-2">× = Muted (don't play)</span>
          <span className="text-amber-400 font-bold">Numbers = Suggested fingers (1=index, 2=middle, 3=ring, 4=pinky)</span>
        </div>
      </Card>

      {/* Power chords */}
      <Card>
        <CardTitle>⚡ Power Chords (5th Chords)</CardTitle>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 text-sm">
          <div>
            <p className="text-gray-400 mb-3">
              Power chords are 2-note chords: <strong className="text-white">Root + Perfect 5th</strong>. They're neither major nor minor — just powerful and distortion-friendly. The backbone of rock and punk.
            </p>
            <div className="bg-gray-800 rounded-xl p-4 space-y-2 text-xs">
              <div className="font-mono text-gray-300">
                <div className="text-amber-400 font-bold mb-1">E5 Power Chord (open):</div>
                <div>e  |──────|</div>
                <div>B  |──────|</div>
                <div>G  |──────|</div>
                <div>D  |──────|</div>
                <div>A  |──2───|</div>
                <div>E  |──0───|</div>
                <div className="text-gray-500 mt-1">Frets: 0-2-2 (E, B, E)</div>
              </div>
            </div>
            <div className="bg-gray-800 rounded-xl p-4 mt-3 space-y-1 text-xs">
              <div className="font-mono text-gray-300">
                <div className="text-amber-400 font-bold mb-1">A5 Power Chord:</div>
                <div>D  |──2───|</div>
                <div>A  |──0───|</div>
                <div>E  |──────|</div>
                <div className="text-gray-500 mt-1">Any root on E or A string!</div>
              </div>
            </div>
          </div>
          <div>
            <h4 className="text-amber-400 font-bold mb-3">Movable Power Chord (Root on E string)</h4>
            <div className="bg-gray-800 rounded-xl p-4 text-xs text-gray-300 space-y-1 mb-3">
              <p>Put index on fret N on low E → that's your root</p>
              <p>Ring finger fret N+2 on A string</p>
              <p>Pinky fret N+2 on D string (optional)</p>
            </div>
            <div className="grid grid-cols-2 gap-2">
              {[["F5","1"],["G5","3"],["A5","5"],["B5","7"],["C5","8"],["D5","10"]].map(([name, fret]) => (
                <div key={name} className="bg-gray-800 rounded-lg p-2 flex justify-between items-center">
                  <span className="font-bold text-amber-400">{name}</span>
                  <span className="text-gray-400 text-xs">Fret {fret} on Low E</span>
                </div>
              ))}
            </div>
            <p className="text-amber-300 text-xs mt-3">🎸 Learn Smoke on the Water, Smells Like Teen Spirit, and Come As You Are to master power chords!</p>
          </div>
        </div>
      </Card>

      {/* Chord progressions */}
      <Card>
        <CardTitle>🎵 Most Popular Chord Progressions</CardTitle>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-sm">
          {[
            { prog: "I – V – vi – IV", name: "The Axis of Awesome", feel: "Millions of pop songs", example: "C – G – Am – F", songs: "Let It Be, No Woman No Cry, Don't Stop Believin', With or Without You" },
            { prog: "I – IV – V", name: "The 3-Chord Trick", feel: "Blues, country, rock & roll", example: "A – D – E", songs: "Johnny B. Goode, La Bamba, Twist and Shout" },
            { prog: "i – VI – III – VII", name: "Minor Pop Progression", feel: "Emotional, anthemic", example: "Am – F – C – G", songs: "Numb, Animal I Have Become, Every Breath You Take" },
            { prog: "I – V – IV – I", name: "Classic Rock", feel: "Driving, powerful", example: "E – B – A – E", songs: "Born to Be Wild, Louie Louie" },
            { prog: "ii – V – I", name: "Jazz Cadence", feel: "Resolved, sophisticated", example: "Dm7 – G7 – Cmaj7", songs: "Autumn Leaves, countless jazz standards" },
            { prog: "I – vi – IV – V", name: "50s Progression", feel: "Nostalgic, classic", example: "C – Am – F – G", songs: "Stand By Me, Blue Moon, Earth Angel" },
          ].map(p => (
            <div key={p.prog} className="bg-gray-800 rounded-xl p-4">
              <div className="flex items-start justify-between gap-2 mb-2">
                <div>
                  <div className="font-mono text-amber-400 font-bold">{p.prog}</div>
                  <div className="text-white font-semibold text-sm">{p.name}</div>
                </div>
                <Badge color="amber">{p.feel}</Badge>
              </div>
              <div className="text-gray-300 text-sm mb-1">In C: <strong>{p.example}</strong></div>
              <div className="text-gray-500 text-xs">{p.songs}</div>
            </div>
          ))}
        </div>
      </Card>
    </SectionWrapper>
  );
}

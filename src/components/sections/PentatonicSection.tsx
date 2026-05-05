import { useState } from "react";
import SectionWrapper, { Card, CardTitle, Badge } from "../SectionWrapper";
import { NOTES_SHARP, NOTE_COLORS, PENT_MINOR_STEPS, PENT_MAJOR_STEPS, BLUES_SCALE_STEPS, buildScale } from "../../data/musicData";

// Pentatonic box patterns (fret offsets relative to root on low E string)
const PENT_MINOR_BOX1 = [
  [0, 3],          // low E
  [0, 3],          // A
  [0, 2],          // D
  [0, 2],          // G
  [0, 3],          // B
  [0, 3],          // high e
];
const BLUES_EXTRA = [2]; // blue note on D string (+1 fret from D pentatonic)

export default function PentatonicSection() {
  const [root, setRoot] = useState("A");
  const [scaleType, setScaleType] = useState<"minor" | "major" | "blues">("minor");

  const steps = scaleType === "minor" ? PENT_MINOR_STEPS : scaleType === "major" ? PENT_MAJOR_STEPS : BLUES_SCALE_STEPS;
  const scale = buildScale(root, steps);
  const rootIdx = NOTES_SHARP.indexOf(root);

  const scaleColor = scaleType === "minor" ? "#3b82f6" : scaleType === "major" ? "#eab308" : "#ef4444";

  // Build visual fretboard for box 1
  const stringTuning = [4, 9, 2, 7, 11, 4]; // E A D G B e (reversed: low to high)
  const FRETS = 5;
  const startFret = rootIdx >= 0 ? rootIdx : 0;

  function getFretNote(stringOpenIdx: number, fret: number): string {
    return NOTES_SHARP[(stringOpenIdx + fret) % 12];
  }

  return (
    <SectionWrapper
      icon="🎸"
      title="Pentatonic & Blues Scales"
      subtitle="The guitarist's best friend — 5 notes that work over almost anything"
      tip="Start here if you want to improvise IMMEDIATELY! The minor pentatonic is the most-used scale in all of rock, blues, pop, and metal. Learn Box 1 first and you can solo over almost any backing track!"
    >
      {/* What is pentatonic */}
      <Card>
        <CardTitle>🤔 Why Pentatonic?</CardTitle>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 text-sm">
          <div className="bg-blue-500/10 border border-blue-500/20 rounded-xl p-4">
            <h4 className="text-blue-300 font-bold mb-2">5 Notes = Less Wrong Notes</h4>
            <p className="text-gray-400">The major scale has 7 notes — some create tension when held. Pentatonic removes the 2 most "clashing" notes, leaving 5 that nearly always sound good!</p>
          </div>
          <div className="bg-amber-500/10 border border-amber-500/20 rounded-xl p-4">
            <h4 className="text-amber-300 font-bold mb-2">Shapes, Not Just Notes</h4>
            <p className="text-gray-400">Guitarists learn pentatonic as <strong className="text-white">box shapes</strong> — patterns on the fretboard that are easy to memorize and move around.</p>
          </div>
          <div className="bg-green-500/10 border border-green-500/20 rounded-xl p-4">
            <h4 className="text-green-300 font-bold mb-2">Universal</h4>
            <p className="text-gray-400">Used in rock, blues, country, pop, metal, funk, jazz. Jimi Hendrix, Eric Clapton, Slash, BB King all built careers on this scale.</p>
          </div>
        </div>
      </Card>

      {/* Scale selector */}
      <Card>
        <CardTitle>🎵 Scale Builder</CardTitle>
        <div className="flex gap-3 mb-4 flex-wrap">
          {(["minor", "major", "blues"] as const).map(type => (
            <button
              key={type}
              onClick={() => setScaleType(type)}
              className={`px-4 py-2 rounded-xl font-bold text-sm capitalize transition-all ${
                scaleType === type ? "text-gray-900 shadow-lg" : "bg-gray-800 text-gray-300 hover:bg-gray-700"
              }`}
              style={scaleType === type ? { backgroundColor: scaleColor } : {}}
            >
              {type === "blues" ? "🎵 Blues" : type === "minor" ? "🌙 Minor Pent." : "☀️ Major Pent."}
            </button>
          ))}
        </div>

        <div className="mb-4">
          <label className="text-sm text-gray-400 block mb-2">Root note:</label>
          <div className="flex flex-wrap gap-2">
            {NOTES_SHARP.map(n => (
              <button
                key={n}
                onClick={() => setRoot(n)}
                className={`px-3 py-1.5 rounded-lg text-sm font-bold transition-all ${
                  root === n ? "text-gray-900 shadow-lg scale-110" : "bg-gray-800 text-gray-300 hover:bg-gray-700"
                }`}
                style={root === n ? { backgroundColor: NOTE_COLORS[n] } : {}}
              >
                {n}
              </button>
            ))}
          </div>
        </div>

        <h4 className="text-sm text-gray-400 mb-3">{root} {scaleType === "minor" ? "Minor Pentatonic" : scaleType === "major" ? "Major Pentatonic" : "Blues Scale"} — {scale.length} notes:</h4>
        <div className="flex gap-3 flex-wrap mb-4">
          {scale.map((note, i) => (
            <div key={i} className="flex flex-col items-center gap-1">
              <div
                className="w-14 h-14 rounded-xl flex flex-col items-center justify-center font-black text-gray-900 shadow"
                style={{ backgroundColor: NOTE_COLORS[note] || "#6b7280" }}
              >
                <span className="text-lg">{note}</span>
                {scaleType === "blues" && i === 3 && <span className="text-xs">♭5</span>}
              </div>
              <span className="text-xs text-gray-500">{["R","b3","4","b5","5","b7","",][i] || (i+1)}</span>
            </div>
          ))}
        </div>

        {/* Minor vs Major comparison */}
        <div className="bg-gray-800 rounded-xl p-4 text-sm">
          <h4 className="text-white font-semibold mb-2">📊 Formula Comparison:</h4>
          <div className="space-y-2">
            <div className="flex gap-3 items-center">
              <span className="text-blue-400 w-36 font-semibold">Minor Pentatonic:</span>
              <div className="flex gap-1">
                {[3,2,2,3,2].map((s,i) => (
                  <span key={i} className="bg-blue-500/20 text-blue-300 px-2 py-0.5 rounded text-xs font-mono">{s}</span>
                ))}
              </div>
              <span className="text-gray-500 text-xs">= 1,♭3,4,5,♭7</span>
            </div>
            <div className="flex gap-3 items-center">
              <span className="text-amber-400 w-36 font-semibold">Major Pentatonic:</span>
              <div className="flex gap-1">
                {[2,2,3,2,3].map((s,i) => (
                  <span key={i} className="bg-amber-500/20 text-amber-300 px-2 py-0.5 rounded text-xs font-mono">{s}</span>
                ))}
              </div>
              <span className="text-gray-500 text-xs">= 1,2,3,5,6</span>
            </div>
            <div className="flex gap-3 items-center">
              <span className="text-red-400 w-36 font-semibold">Blues Scale:</span>
              <div className="flex gap-1">
                {[3,2,1,1,3,2].map((s,i) => (
                  <span key={i} className="bg-red-500/20 text-red-300 px-2 py-0.5 rounded text-xs font-mono">{s}</span>
                ))}
              </div>
              <span className="text-gray-500 text-xs">= 1,♭3,4,♭5,5,♭7</span>
            </div>
          </div>
        </div>
      </Card>

      {/* Box 1 Pattern */}
      <Card>
        <CardTitle>📦 The Essential Box 1 Pattern (Minor Pentatonic)</CardTitle>
        <p className="text-gray-400 text-sm mb-4">
          Box 1 is the starting point for ALL guitarists. The <strong className="text-white">root is on the low E string</strong>. Move this entire pattern up/down the neck to change keys!
        </p>

        {/* Visual fretboard diagram */}
        <div className="bg-gray-950 rounded-xl p-4 mb-4 overflow-x-auto">
          <div className="min-w-[300px]">
            {/* Fret numbers */}
            <div className="flex mb-2 ml-8">
              {[...Array(6)].map((_, f) => (
                <div key={f} className="w-12 text-center text-xs text-gray-500">{f === 0 ? "Root" : `+${f}`}</div>
              ))}
            </div>
            {/* Strings */}
            {["e (high)", "B", "G", "D", "A", "E (low)"].map((str, sIdx) => {
              const stringIdx = [4, 11, 7, 2, 9, 4][sIdx]; // High e to Low E
              const reverseIdx = 5 - sIdx; // 0=low E, 5=high e
              return (
                <div key={str} className="flex items-center mb-1">
                  <div className="w-8 text-xs text-gray-500 text-right pr-2 shrink-0">{str}</div>
                  {[...Array(6)].map((_, f) => {
                    const note = NOTES_SHARP[(stringIdx + f) % 12];
                    const inScale = scale.includes(note);
                    const isRoot = note === root;
                    // Box pattern: frets 0,3 on E and A strings; 0,2 on D,G,B; 0,3 on high e
                    const boxFrets = reverseIdx === 0 || reverseIdx === 1 ? [0, 3] :
                                     reverseIdx === 2 || reverseIdx === 3 ? [0, 2] :
                                     reverseIdx === 4 ? [0, 3] : [0, 3];
                    const inBox = boxFrets.includes(f);

                    return (
                      <div key={f} className="w-12 flex justify-center relative">
                        <div className="absolute top-1/2 left-0 right-0 h-0.5 bg-gray-600 -translate-y-1/2" />
                        {inBox ? (
                          <div
                            className={`relative z-10 w-8 h-8 rounded-full flex items-center justify-center text-xs font-bold border-2 ${
                              isRoot ? "border-white scale-110 text-gray-900" : "text-gray-900"
                            }`}
                            style={{ backgroundColor: isRoot ? NOTE_COLORS[root] : scaleColor + "cc", borderColor: isRoot ? "white" : scaleColor }}
                          >
                            {isRoot ? "R" : note}
                          </div>
                        ) : (
                          <div className="relative z-10 w-2 h-2 rounded-full bg-gray-700" />
                        )}
                      </div>
                    );
                  })}
                </div>
              );
            })}
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-sm">
          <div className="bg-gray-800 rounded-xl p-4">
            <h4 className="text-amber-400 font-bold mb-2">In A Minor (fret 5):</h4>
            <div className="font-mono text-xs space-y-1 text-gray-300">
              <div>e  |─────<span className="text-blue-400 font-bold">5</span>──<span className="text-blue-400 font-bold">8</span>─|</div>
              <div>B  |─────<span className="text-blue-400 font-bold">5</span>──<span className="text-blue-400 font-bold">8</span>─|</div>
              <div>G  |─────<span className="text-blue-400 font-bold">5</span>──<span className="text-blue-400 font-bold">7</span>─|</div>
              <div>D  |─────<span className="text-blue-400 font-bold">5</span>──<span className="text-blue-400 font-bold">7</span>─|</div>
              <div>A  |─────<span className="text-blue-400 font-bold">5</span>──<span className="text-blue-400 font-bold">8</span>─|</div>
              <div>E  |─<span className="text-amber-400 font-bold">R→5</span>──<span className="text-blue-400 font-bold">8</span>─|</div>
            </div>
          </div>
          <div className="bg-gray-800 rounded-xl p-4">
            <h4 className="text-amber-400 font-bold mb-2">Move to any key:</h4>
            <div className="space-y-1 text-xs text-gray-300">
              {[["E minor","open/12"],["F minor","1"],["G minor","3"],["A minor","5"],["B minor","7"],["C minor","8"],["D minor","10"]].map(([key, fret]) => (
                <div key={key} className="flex justify-between">
                  <span className="text-white">{key}:</span>
                  <span>Root on fret <strong className="text-amber-400">{fret}</strong></span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </Card>

      {/* Blue note */}
      <Card>
        <CardTitle>😈 The Blue Note — What Makes Blues Special</CardTitle>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-sm">
          <div>
            <p className="text-gray-400 mb-3">
              The <strong className="text-white">Blues Scale</strong> adds one extra note to the minor pentatonic — the <strong className="text-red-400">♭5 (flat 5th)</strong>, also called the <strong className="text-red-400">"blue note"</strong> or tritone.
            </p>
            <p className="text-gray-400 mb-3">
              This note creates <em>tension and grit</em>. You don't stay on it — you <strong className="text-white">bend through it</strong> or use it as a passing note. That's what gives blues its signature "crying" sound.
            </p>
            <div className="bg-red-500/10 border border-red-500/20 rounded-xl p-3">
              <p className="text-red-300 font-semibold">In A blues:</p>
              <p className="text-gray-300">A – C – D – <span className="text-red-400 font-bold">D#/Eb</span> – E – G – A</p>
              <p className="text-gray-500 text-xs mt-1">↑ The D#/Eb is the blue note!</p>
            </div>
          </div>
          <div className="bg-gray-800 rounded-xl p-4">
            <h4 className="text-amber-400 font-bold mb-3">🎸 How to Use the Blue Note:</h4>
            <div className="space-y-2 text-gray-300 text-xs">
              <div className="flex gap-2"><span className="text-amber-400">1.</span><span><strong>Bend from 4th to ♭5:</strong> Bend up on the D string from fret to fret</span></div>
              <div className="flex gap-2"><span className="text-amber-400">2.</span><span><strong>Passing note:</strong> Hit it briefly between D and E</span></div>
              <div className="flex gap-2"><span className="text-amber-400">3.</span><span><strong>Hammer-on:</strong> Ham from D → D# → E for that classic BB King lick</span></div>
              <div className="flex gap-2"><span className="text-amber-400">4.</span><span><strong>Vibrato:</strong> Land on it and add vibrato for maximum expression</span></div>
            </div>
          </div>
        </div>
      </Card>

      {/* 5 Pentatonic Positions */}
      <Card>
        <CardTitle>🗺️ The 5 Pentatonic Positions Overview</CardTitle>
        <p className="text-gray-400 text-sm mb-4">The minor pentatonic has 5 different "box" positions that cover the entire fretboard. They all use the same notes, just starting from different places!</p>
        <div className="grid grid-cols-1 sm:grid-cols-5 gap-3 text-center text-xs">
          {[
            { box: 1, desc: "Root on low E", priority: "🌟 Learn first!" },
            { box: 2, desc: "Connects below box 1", priority: "Learn 2nd" },
            { box: 3, desc: "Mid-neck position", priority: "Learn 3rd" },
            { box: 4, desc: "High position", priority: "Learn 4th" },
            { box: 5, desc: "Connects above box 4", priority: "Learn last" },
          ].map(b => (
            <div key={b.box} className={`rounded-xl p-3 border ${b.box === 1 ? "border-amber-500 bg-amber-500/10" : "border-gray-700 bg-gray-800"}`}>
              <div className={`text-2xl font-black mb-1 ${b.box === 1 ? "text-amber-400" : "text-gray-400"}`}>Box {b.box}</div>
              <p className="text-gray-400 mb-1">{b.desc}</p>
              <span className={`text-xs font-bold ${b.box === 1 ? "text-amber-300" : "text-gray-500"}`}>{b.priority}</span>
            </div>
          ))}
        </div>
        <div className="mt-4 bg-amber-500/10 border border-amber-500/20 rounded-xl p-4 text-sm">
          <p className="text-amber-200">🎯 <strong>Pro tip:</strong> Master Box 1 first. Many professional guitarists spend years in Box 1 before exploring the others. Jimi Hendrix was 90% Box 1!</p>
        </div>
      </Card>

      {/* Famous solos */}
      <Card>
        <CardTitle>🔥 Famous Pentatonic Solos to Learn</CardTitle>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-3 text-xs">
          {[
            { song: "Smoke on the Water", artist: "Deep Purple", key: "G minor", diff: "Beginner" },
            { song: "Back in Black (riff)", artist: "AC/DC", key: "A minor", diff: "Beginner" },
            { song: "Johnny B. Goode", artist: "Chuck Berry", key: "Bb major", diff: "Intermediate" },
            { song: "Sunshine of Your Love", artist: "Cream", key: "D minor", diff: "Beginner" },
            { song: "Pride and Joy", artist: "SRV", key: "E blues", diff: "Intermediate" },
            { song: "La Grange", artist: "ZZ Top", key: "A blues", diff: "Intermediate" },
            { song: "Whole Lotta Love", artist: "Led Zeppelin", key: "A minor", diff: "Intermediate" },
            { song: "November Rain (solo)", artist: "G N' R", key: "Db minor", diff: "Advanced" },
          ].map(s => (
            <div key={s.song} className="bg-gray-800 rounded-xl p-3">
              <div className="font-semibold text-white">{s.song}</div>
              <div className="text-gray-400">{s.artist}</div>
              <div className="flex gap-1 mt-1 flex-wrap">
                <Badge color="blue">{s.key}</Badge>
                <Badge color={s.diff === "Beginner" ? "green" : s.diff === "Intermediate" ? "amber" : "red"}>{s.diff}</Badge>
              </div>
            </div>
          ))}
        </div>
      </Card>
    </SectionWrapper>
  );
}

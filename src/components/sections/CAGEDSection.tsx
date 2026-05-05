import { useState } from "react";
import SectionWrapper, { Card, CardTitle } from "../SectionWrapper";

const CAGED_SHAPES = [
  {
    letter: "C",
    color: "#ef4444",
    openChord: "C major open",
    rootString: "A string",
    desc: "The C shape — root is on the A string (2nd string from bottom). Most recognizable as the open C chord.",
    fretPattern: [
      ["x", "3", "2", "0", "1", "0"],
    ],
    notes: "Root on A string → barre or use this shape at any fret",
    usedIn: "Many pop and rock songs in open position or as barre chord",
  },
  {
    letter: "A",
    color: "#f97316",
    openChord: "A major open",
    rootString: "A string",
    desc: "The A shape — root is on the low A string. Very common barre chord shape (barre at fret N, root on A string).",
    fretPattern: [
      ["x", "0", "2", "2", "2", "0"],
    ],
    notes: "Barre at any fret on A string = that major chord",
    usedIn: "B major barre (fret 2), C major barre (fret 3), etc.",
  },
  {
    letter: "G",
    color: "#eab308",
    openChord: "G major open",
    rootString: "Low E string",
    desc: "The G shape — root is on the low E string. Open G is one of the trickiest open chords but the shape is very flexible.",
    fretPattern: [
      ["3", "2", "0", "0", "0", "3"],
    ],
    notes: "Root on low E string. G shape covers a lot of the neck",
    usedIn: "Open G very common. Barre form less common than E shape.",
  },
  {
    letter: "E",
    color: "#22c55e",
    openChord: "E major open",
    rootString: "Low E string",
    desc: "The E shape — THE most important barre chord shape. Root on low E. Slide it up the neck for any major chord.",
    fretPattern: [
      ["0", "2", "2", "1", "0", "0"],
    ],
    notes: "Barre at fret N on low E = that major chord",
    usedIn: "F major (fret 1), G major (fret 3), A major (fret 5)...",
  },
  {
    letter: "D",
    color: "#3b82f6",
    openChord: "D major open",
    rootString: "D string",
    desc: "The D shape — root is on the D string. Great for higher positions on the neck. Often used in open chords and as a partial barre.",
    fretPattern: [
      ["x", "x", "0", "2", "3", "2"],
    ],
    notes: "Root on D string. Very practical for playing high on the neck.",
    usedIn: "Great combined with partial capo techniques",
  },
];

export default function CAGEDSection() {
  const [activeShape, setActiveShape] = useState(0);
  const shape = CAGED_SHAPES[activeShape];

  return (
    <SectionWrapper
      icon="🗝️"
      title="The CAGED System"
      subtitle="5 shapes that unlock the entire fretboard — navigate everywhere with confidence"
      tip="CAGED is based on 5 open chord shapes: C, A, G, E, D. Each shape can be moved up the neck (using a barre or fingering adjustment) to play any major chord anywhere. Together they tile the entire fretboard!"
    >
      {/* What is CAGED */}
      <Card>
        <CardTitle>🤔 What is the CAGED System?</CardTitle>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 text-sm">
          <div className="space-y-3 text-gray-300">
            <p>
              The <strong className="text-white">CAGED system</strong> is a way of organizing the guitar fretboard using <strong className="text-amber-400">5 chord shapes</strong> derived from the 5 open major chords: <strong className="text-white">C, A, G, E, D</strong>.
            </p>
            <p>
              Each shape can be slid up the neck (using a barre or capo) to play the same chord type from any root note. The shapes connect in sequence across the fretboard, covering the entire neck.
            </p>
            <p>
              The beauty: each CAGED shape has a corresponding <strong className="text-white">scale and arpeggio shape</strong> — so you can play both rhythm and lead using the same visual pattern!
            </p>
          </div>
          <div className="bg-gray-800 rounded-xl p-4">
            <h4 className="text-amber-400 font-bold mb-3">🔑 The Key Insight</h4>
            <div className="space-y-2 text-xs text-gray-300">
              <div className="flex gap-2 items-start">
                <span className="text-amber-400">1.</span>
                <span>Learn 5 open chord shapes (C A G E D)</span>
              </div>
              <div className="flex gap-2 items-start">
                <span className="text-amber-400">2.</span>
                <span>Move any shape up the neck by barring the appropriate fret</span>
              </div>
              <div className="flex gap-2 items-start">
                <span className="text-amber-400">3.</span>
                <span>The 5 shapes connect and repeat — they tile the entire fretboard!</span>
              </div>
              <div className="flex gap-2 items-start">
                <span className="text-amber-400">4.</span>
                <span>Each shape has a pentatonic + major scale shape built around it</span>
              </div>
              <div className="flex gap-2 items-start">
                <span className="text-amber-400">5.</span>
                <span>Result: you can play in any key, anywhere on the neck</span>
              </div>
            </div>
          </div>
        </div>
      </Card>

      {/* Shape selector */}
      <div className="flex gap-3 flex-wrap">
        {CAGED_SHAPES.map((s, i) => (
          <button key={i} onClick={() => setActiveShape(i)}
            className={`w-16 h-16 rounded-2xl font-black text-3xl transition-all border-2 ${
              activeShape === i ? "text-gray-900 scale-110 border-white shadow-2xl" : "text-gray-300 border-gray-700 hover:border-gray-500 bg-gray-800"
            }`}
            style={activeShape === i ? { backgroundColor: s.color, borderColor: s.color } : {}}>
            {s.letter}
          </button>
        ))}
        <div className="flex items-center ml-4 text-sm text-gray-400">
          ← Click a letter!
        </div>
      </div>

      {/* Shape detail */}
      <Card>
        <div className="flex items-center gap-3 mb-4">
          <div className="w-12 h-12 rounded-xl flex items-center justify-center font-black text-2xl text-gray-900"
            style={{ backgroundColor: shape.color }}>
            {shape.letter}
          </div>
          <div>
            <h3 className="text-xl font-black text-white">The {shape.letter} Shape</h3>
            <p className="text-sm text-gray-400">Root: {shape.rootString}</p>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div>
            <p className="text-gray-300 text-sm mb-3">{shape.desc}</p>

            {/* Tab representation */}
            <div className="bg-gray-950 rounded-xl p-4 font-mono text-xs mb-3">
              <div className="text-amber-400 font-bold mb-2 font-sans">Open {shape.openChord}:</div>
              {["e", "B", "G", "D", "A", "E"].map((str, i) => {
                const fret = shape.fretPattern[0][i];
                return (
                  <div key={str} className="flex items-center gap-2 mb-0.5">
                    <span className="text-gray-500 w-4">{str}</span>
                    <span className="text-gray-600">|─</span>
                    <span className={`font-bold ${
                      fret === "x" ? "text-red-400" :
                      fret === "0" ? "text-green-400" :
                      "text-amber-400"
                    }`}>{fret === "x" ? "×" : fret === "0" ? "○" : fret}</span>
                    <span className="text-gray-600">─|</span>
                    {fret === "0" && <span className="text-green-400 text-xs font-sans">open</span>}
                    {fret === "x" && <span className="text-red-400 text-xs font-sans">muted</span>}
                  </div>
                );
              })}
            </div>

            <div className="space-y-2 text-sm">
              <div className="bg-gray-800 rounded-xl p-3">
                <span className="text-amber-300 font-semibold text-xs">Barre Tip:</span>
                <p className="text-gray-400 text-xs mt-1">{shape.notes}</p>
              </div>
              <div className="bg-gray-800 rounded-xl p-3">
                <span className="text-green-300 font-semibold text-xs">Example Uses:</span>
                <p className="text-gray-400 text-xs mt-1">{shape.usedIn}</p>
              </div>
            </div>
          </div>

          {/* Visual fretboard position */}
          <div>
            <h4 className="text-sm text-gray-400 mb-3">Where this shape sits on the neck (in G major):</h4>
            <div className="bg-gray-950 rounded-xl p-4 text-xs">
              {shape.letter === "C" && (
                <div className="font-mono text-gray-300 space-y-1">
                  <div className="text-amber-400 mb-2">C shape in G → fret 10 area</div>
                  <div>e  |─10─12─|</div>
                  <div>B  |─12────|</div>
                  <div>G  |─12────|</div>
                  <div>D  |─12────|</div>
                  <div>A  |─10────| ← <span className="text-red-400">Root (G)</span></div>
                  <div>E  |───────|</div>
                </div>
              )}
              {shape.letter === "A" && (
                <div className="font-mono text-gray-300 space-y-1">
                  <div className="text-amber-400 mb-2">A shape in G → fret 10 area</div>
                  <div>e  |─10────|</div>
                  <div>B  |─10────|</div>
                  <div>G  |─11────|</div>
                  <div>D  |─12────|</div>
                  <div>A  |─10────| ← <span className="text-red-400">Root (G)</span></div>
                  <div>E  |───────|</div>
                </div>
              )}
              {shape.letter === "G" && (
                <div className="font-mono text-gray-300 space-y-1">
                  <div className="text-amber-400 mb-2">G shape at open (G major open)</div>
                  <div>e  |─3─────| ← G</div>
                  <div>B  |─0─────| ← B (open)</div>
                  <div>G  |─0─────| ← G (open)</div>
                  <div>D  |─0─────| ← D (open)</div>
                  <div>A  |─2─────| ← B</div>
                  <div>E  |─3─────| ← <span className="text-red-400">Root (G)</span></div>
                </div>
              )}
              {shape.letter === "E" && (
                <div className="font-mono text-gray-300 space-y-1">
                  <div className="text-amber-400 mb-2">E shape in G → fret 3 (G barre)</div>
                  <div>e  |─3─────| ← G</div>
                  <div>B  |─3─────| ← D</div>
                  <div>G  |─4─────| ← B</div>
                  <div>D  |─5─────| ← G</div>
                  <div>A  |─5─────| ← D</div>
                  <div>E  |─3─────| ← <span className="text-red-400">Root (G)</span></div>
                </div>
              )}
              {shape.letter === "D" && (
                <div className="font-mono text-gray-300 space-y-1">
                  <div className="text-amber-400 mb-2">D shape in G → fret 7</div>
                  <div>e  |─7─────| ← B</div>
                  <div>B  |─8─────| ← G</div>
                  <div>G  |─7─────| ← D</div>
                  <div>D  |─5─────| ← <span className="text-red-400">Root (G)</span></div>
                  <div>A  |───────|</div>
                  <div>E  |───────|</div>
                </div>
              )}
            </div>
          </div>
        </div>
      </Card>

      {/* CAGED on the full neck */}
      <Card>
        <CardTitle>🗺️ CAGED Across the Neck — Key of G</CardTitle>
        <p className="text-gray-400 text-sm mb-4">Here's how all 5 G major shapes connect across the fretboard. Notice how they tile seamlessly!</p>
        <div className="bg-gray-950 rounded-xl p-4 overflow-x-auto">
          <div className="min-w-[700px] text-xs font-mono">
            <div className="flex mb-2">
              <div className="w-4 mr-2" />
              {Array.from({ length: 13 }).map((_, f) => (
                <div key={f} className="w-10 text-center text-gray-500">{f}</div>
              ))}
            </div>
            <div className="relative">
              {/* Shape backgrounds */}
              <div className="absolute inset-0 flex" style={{ height: "100%" }}>
                {[
                  { start: 0, end: 2.5, color: "#eab308", label: "G" },
                  { start: 2.5, end: 4.5, color: "#22c55e", label: "E" },
                  { start: 4.5, end: 6.5, color: "#3b82f6", label: "D" },
                  { start: 6.5, end: 9, color: "#ef4444", label: "C" },
                  { start: 9, end: 11.5, color: "#f97316", label: "A" },
                ].map(s => (
                  <div key={s.label}
                    className="absolute top-0 bottom-0 opacity-10 border-r border-white/20"
                    style={{
                      left: `${(s.start / 12) * 100}%`,
                      width: `${((s.end - s.start) / 12) * 100}%`,
                      backgroundColor: s.color,
                    }}
                  />
                ))}
              </div>

              {/* Labels */}
              <div className="flex mb-2 relative">
                {[
                  { fret: 0, label: "G shape", color: "#eab308" },
                  { fret: 3, label: "E shape", color: "#22c55e" },
                  { fret: 5, label: "D shape", color: "#3b82f6" },
                  { fret: 7, label: "C shape", color: "#ef4444" },
                  { fret: 10, label: "A shape", color: "#f97316" },
                ].map(l => (
                  <div key={l.fret} className="absolute text-xs font-sans font-bold" style={{
                    left: `${(l.fret / 12) * 100 + 3}%`,
                    top: "-20px",
                    color: l.color,
                  }}>
                    {l.label}
                  </div>
                ))}
              </div>

              {[
                { str: "e", notes: ["─","─","─","G","─","B","─","D","─","─","G","─","─"] },
                { str: "B", notes: ["─","─","─","D","─","G","─","B","─","─","D","─","─"] },
                { str: "G", notes: ["─","─","─","B","─","D","─","G","─","─","B","─","─"] },
                { str: "D", notes: ["─","─","─","G","─","B","─","D","─","─","G","─","─"] },
                { str: "A", notes: ["─","─","G","─","─","D","─","G","─","─","D","─","─"] },
                { str: "E", notes: ["G","─","─","G","─","B","─","G","─","─","G","─","G"] },
              ].map(s => (
                <div key={s.str} className="flex items-center mb-1.5 relative">
                  <span className="text-gray-500 w-4 mr-2">{s.str}</span>
                  <div className="relative flex-1 h-0.5 bg-gray-600 my-3" />
                  {s.notes.map((n, fi) => (
                    <div key={fi} className="w-10 text-center relative">
                      <div className="absolute top-1/2 left-0 right-0 h-0.5 bg-gray-600 -translate-y-1/2" />
                      {n !== "─" ? (
                        <div className={`relative z-10 w-7 h-7 rounded-full flex items-center justify-center font-bold text-gray-900 mx-auto text-xs ${n === "G" ? "ring-2 ring-white" : ""}`}
                          style={{ backgroundColor: n === "G" ? "#eab308" : "#6366f1" }}>
                          {n}
                        </div>
                      ) : <div className="w-2 h-2 rounded-full bg-gray-700 mx-auto relative z-10" />}
                    </div>
                  ))}
                </div>
              ))}
            </div>
            <div className="mt-3 flex gap-4 text-xs font-sans text-gray-400">
              <div className="flex items-center gap-1"><div className="w-4 h-4 rounded-full ring-2 ring-white" style={{ backgroundColor: "#eab308" }} /><span>Root (G)</span></div>
              <div className="flex items-center gap-1"><div className="w-4 h-4 rounded-full" style={{ backgroundColor: "#6366f1" }} /><span>Other chord tones</span></div>
            </div>
          </div>
        </div>
      </Card>

      {/* Practice Guide */}
      <Card>
        <CardTitle>📚 How to Practice CAGED</CardTitle>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-sm">
          <div className="space-y-3">
            <h4 className="text-amber-400 font-bold">Step-by-Step Practice:</h4>
            {[
              { step: "1", text: "Master all 5 open chord shapes (C A G E D) cleanly", time: "Week 1-2" },
              { step: "2", text: "Learn the E shape barre chord — most important!", time: "Week 2-3" },
              { step: "3", text: "Learn the A shape barre chord", time: "Week 3-4" },
              { step: "4", text: "Practice moving between E and A shapes up the neck", time: "Week 4-6" },
              { step: "5", text: "Add G, D, C shapes — connect all 5 positions", time: "Month 2-3" },
              { step: "6", text: "Link each CAGED shape to its pentatonic scale box", time: "Month 3+" },
            ].map(s => (
              <div key={s.step} className="flex gap-3 bg-gray-800 rounded-xl p-3">
                <div className="w-7 h-7 rounded-full bg-amber-500 flex items-center justify-center font-black text-gray-900 text-sm shrink-0">
                  {s.step}
                </div>
                <div className="flex-1">
                  <div className="text-gray-200">{s.text}</div>
                  <div className="text-xs text-gray-500 mt-0.5">{s.time}</div>
                </div>
              </div>
            ))}
          </div>
          <div>
            <h4 className="text-amber-400 font-bold mb-3">Why CAGED is a Game Changer:</h4>
            <div className="space-y-2 text-sm text-gray-300">
              {[
                "You'll never be stuck in one position again",
                "You can find any chord in 5 different places on the neck",
                "Lead guitar solos can flow through all positions smoothly",
                "You'll understand why chord voicings sound different in different positions",
                "Connecting scales to chord shapes makes improvisation visual",
                "Used by Eric Clapton, Jimmy Page, Slash, and virtually every pro",
              ].map((b, i) => (
                <div key={i} className="flex gap-2 items-start">
                  <span className="text-green-400 mt-0.5">✓</span>
                  <span>{b}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </Card>
    </SectionWrapper>
  );
}

import { useState } from "react";
import SectionWrapper, { Card, CardTitle, Badge } from "../SectionWrapper";
import { MODES, NOTE_COLORS, NOTES_SHARP, buildScale } from "../../data/musicData";

export default function ModesSection() {
  const [selectedMode, setSelectedMode] = useState(0);
  const [root, setRoot] = useState("C");

  const mode = MODES[selectedMode];
  const scale = buildScale(root, mode.steps);

  return (
    <SectionWrapper
      icon="🌈"
      title="Modes"
      subtitle="7 colors of the musical rainbow — each with its own unique feeling"
      tip="Modes are just major scales starting from different notes. You don't need to memorize 7 new scales — just learn which degree of the major scale each mode starts from. Start with Dorian and Mixolydian — most useful for rock/blues guitarists!"
    >
      {/* What are modes */}
      <Card>
        <CardTitle>🤔 What Are Modes?</CardTitle>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 text-sm">
          <div className="space-y-3 text-gray-300">
            <p>
              Take the <strong className="text-white">C major scale</strong>: C D E F G A B. If you play those same notes but start from D, you get <strong className="text-amber-400">D Dorian</strong>. Start from E → <strong className="text-amber-400">E Phrygian</strong>. And so on.
            </p>
            <p>
              Each starting point creates a different <em>mood</em> because the pattern of whole steps and half steps changes relative to the new root.
            </p>
            <p>
              There are <strong className="text-white">7 modes</strong>, one starting from each degree of the major scale. Each has its own name, sound, and common uses.
            </p>
          </div>
          <div className="bg-gray-800 rounded-xl p-4 text-xs">
            <div className="text-white font-semibold mb-3">C Major scale → 7 modes:</div>
            {MODES.map((m, i) => (
              <div key={i} className="flex items-center gap-2 mb-1.5">
                <div className="w-3 h-3 rounded-full shrink-0" style={{ backgroundColor: m.color }} />
                <span className="text-gray-400 w-4">{i + 1}.</span>
                <span className="text-white font-semibold w-28">{m.name.split("(")[0].trim()}</span>
                <span className="text-gray-400">{m.example}</span>
              </div>
            ))}
          </div>
        </div>
      </Card>

      {/* Mode selector */}
      <div className="grid grid-cols-2 sm:grid-cols-4 md:grid-cols-7 gap-2">
        {MODES.map((m, i) => (
          <button key={i} onClick={() => setSelectedMode(i)}
            className={`p-3 rounded-xl border text-left transition-all ${
              selectedMode === i ? "border-2" : "border border-gray-700 bg-gray-900 hover:border-gray-600"
            }`}
            style={selectedMode === i ? {
              borderColor: m.color,
              backgroundColor: m.color + "20",
            } : {}}>
            <div className="text-xs text-gray-400 font-mono mb-1">{m.relativeMode}</div>
            <div className="font-bold text-xs text-white leading-tight">{m.name.split("(")[0].trim()}</div>
            {m.name.includes("(") && (
              <div className="text-xs mt-0.5" style={{ color: m.color }}>
                ({m.name.match(/\(([^)]+)\)/)?.[1]})
              </div>
            )}
          </button>
        ))}
      </div>

      {/* Mode detail */}
      <Card>
        <div className="border-l-4 pl-4 mb-4" style={{ borderColor: mode.color }}>
          <h3 className="text-2xl font-black text-white">{mode.name}</h3>
          <p className="text-gray-400 text-sm">{mode.relativeMode} of the major scale</p>
        </div>

        {/* Root selector */}
        <div className="mb-4">
          <label className="text-sm text-gray-400 block mb-2">Root note for {mode.name.split("(")[0].trim()}:</label>
          <div className="flex flex-wrap gap-2">
            {NOTES_SHARP.map(n => (
              <button key={n} onClick={() => setRoot(n)}
                className={`px-2.5 py-1 rounded-lg text-xs font-bold transition-all ${root === n ? "text-gray-900 scale-110" : "bg-gray-800 text-gray-300 hover:bg-gray-700"}`}
                style={root === n ? { backgroundColor: NOTE_COLORS[n] } : {}}>
                {n}
              </button>
            ))}
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div>
            <h4 className="text-sm text-gray-400 mb-3">{root} {mode.name.split("(")[0].trim()} — Scale Notes:</h4>
            <div className="flex gap-2 flex-wrap mb-4">
              {scale.map((note, i) => (
                <div key={i} className="flex flex-col items-center">
                  <div className="w-12 h-12 rounded-xl flex flex-col items-center justify-center font-black text-gray-900 shadow"
                    style={{ backgroundColor: NOTE_COLORS[note] || "#6b7280" }}>
                    <span className="text-sm">{note}</span>
                    <span className="text-xs opacity-60">{i + 1}</span>
                  </div>
                </div>
              ))}
            </div>

            {/* Step formula */}
            <div className="flex gap-1 flex-wrap mb-4">
              {mode.steps.map((s, i) => (
                <span key={i} className={`px-2 py-1 rounded text-xs font-bold ${
                  s === 1 ? "bg-red-500/20 text-red-300 border border-red-500/30" :
                  s === 2 ? "bg-green-500/20 text-green-300 border border-green-500/30" :
                  "bg-purple-500/20 text-purple-300 border border-purple-500/30"
                }`}>
                  {s === 1 ? "H" : s === 2 ? "W" : "W+H"}
                </span>
              ))}
            </div>
          </div>

          <div className="space-y-3 text-sm">
            <div className="rounded-xl p-4" style={{ backgroundColor: mode.color + "15", borderLeft: `3px solid ${mode.color}` }}>
              <div className="text-xs text-gray-400 mb-1">Sound / Feeling</div>
              <div className="text-white font-semibold">{mode.feeling}</div>
            </div>
            <div className="bg-gray-800 rounded-xl p-4">
              <div className="text-xs text-gray-400 mb-1">Used in</div>
              <div className="text-white">{mode.use}</div>
            </div>
            <div className="bg-gray-800 rounded-xl p-4">
              <div className="text-xs text-gray-400 mb-1">Example (from C major)</div>
              <div className="text-white font-mono">{mode.example}</div>
            </div>
            <div className="bg-gray-800 rounded-xl p-4">
              <div className="text-xs text-gray-400 mb-1">How it compares to major</div>
              <div className="text-white text-xs">
                {selectedMode === 0 && "This IS the major scale. Bright and happy."}
                {selectedMode === 1 && "Minor but with a raised 6th (♮6). More funky/jazzy than natural minor."}
                {selectedMode === 2 && "Minor with a flat 2nd (♭2). Very dark, Spanish, exotic."}
                {selectedMode === 3 && "Major with a raised 4th (♯4). Dreamy and floating."}
                {selectedMode === 4 && "Major with a flat 7th (♭7). Bluesy rock major feel."}
                {selectedMode === 5 && "This IS the natural minor scale (Aeolian). Dark and emotional."}
                {selectedMode === 6 && "Minor with flat 2nd AND flat 5th. Very unstable, rarely used in full."}
              </div>
            </div>
          </div>
        </div>
      </Card>

      {/* Mode comparison */}
      <Card>
        <CardTitle>📊 All 7 Modes — Side by Side</CardTitle>
        <div className="overflow-x-auto">
          <table className="w-full text-xs min-w-[600px]">
            <thead>
              <tr className="text-gray-400 border-b border-gray-700">
                <th className="text-left pb-2 pr-3">Mode</th>
                <th className="text-left pb-2 pr-3">Formula</th>
                <th className="text-left pb-2 pr-3">Feeling</th>
                <th className="text-left pb-2 pr-3">Use In</th>
                <th className="text-left pb-2">Major/Minor?</th>
              </tr>
            </thead>
            <tbody>
              {MODES.map((m, i) => (
                <tr key={i}
                  onClick={() => setSelectedMode(i)}
                  className={`border-b border-gray-800 cursor-pointer transition-colors hover:bg-gray-800`}
                  style={{ backgroundColor: selectedMode === i ? m.color + "15" : "" }}>
                  <td className="py-2 pr-3">
                    <div className="flex items-center gap-2">
                      <div className="w-2 h-2 rounded-full shrink-0" style={{ backgroundColor: m.color }} />
                      <span className="font-bold text-white">{m.name.split("(")[0].trim()}</span>
                    </div>
                  </td>
                  <td className="py-2 pr-3 font-mono text-gray-300">
                    {m.steps.map((s) => s === 1 ? "H" : s === 2 ? "W" : "W½").join("-")}
                  </td>
                  <td className="py-2 pr-3 text-gray-400 italic">{m.feeling}</td>
                  <td className="py-2 pr-3 text-gray-400">{m.use}</td>
                  <td className="py-2">
                    <Badge color={
                      i === 0 || i === 3 || i === 4 ? "amber" :
                      i === 6 ? "red" : "blue"
                    }>
                      {i === 0 || i === 3 || i === 4 ? "Major feel" : "Minor feel"}
                    </Badge>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </Card>

      {/* When to use which mode */}
      <Card>
        <CardTitle>🎸 When to Use Each Mode — Guitar Practical Guide</CardTitle>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-sm">
          {[
            {
              mode: "Ionian (Major)",
              when: "Over major chords (I chord), happy songs, pop, country",
              how: "Same as major scale — use when playing over the I chord in a major key",
              color: "#eab308",
            },
            {
              mode: "Dorian",
              when: "Minor chord progressions with a funky/jazzy vibe, blues-rock",
              how: "Play Dorian over a i–IV progression (minor i, major IV). Classic example: Santana",
              color: "#22c55e",
            },
            {
              mode: "Phrygian",
              when: "Metal, flamenco, Spanish music, exotic/aggressive sound",
              how: "Use over a i–♭II progression. E Phrygian (E F G A B C D) over an E minor chord",
              color: "#ef4444",
            },
            {
              mode: "Lydian",
              when: "Dreamy sections, film scores, Joe Satriani-style lead guitar",
              how: "Use over a I chord when you want a floating, magical quality",
              color: "#a855f7",
            },
            {
              mode: "Mixolydian",
              when: "Classic rock, blues-rock, dominant 7th chords, rock leads",
              how: "Play Mixolydian over a dominant 7th chord or the V chord. Every AC/DC riff!",
              color: "#f97316",
            },
            {
              mode: "Aeolian (Natural Minor)",
              when: "Rock, metal, pop — anytime you want dark/emotional sound",
              how: "Your default minor mode. Use over i chord in minor key. Most-used minor mode.",
              color: "#3b82f6",
            },
            {
              mode: "Locrian",
              when: "Extreme metal, tension passages — very rarely used in full",
              how: "Avoid unless you want a very dissonant, unstable sound. Use it sparingly!",
              color: "#6b7280",
            },
          ].map(m => (
            <div key={m.mode} className="bg-gray-800 rounded-xl p-4" style={{ borderLeft: `3px solid ${m.color}` }}>
              <div className="font-bold text-white mb-1">{m.mode}</div>
              <div className="text-xs text-gray-400 mb-1"><span className="text-amber-300">When:</span> {m.when}</div>
              <div className="text-xs text-gray-400"><span className="text-green-300">How:</span> {m.how}</div>
            </div>
          ))}
        </div>
      </Card>
    </SectionWrapper>
  );
}

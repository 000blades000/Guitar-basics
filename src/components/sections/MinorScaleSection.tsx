import { useState } from "react";
import SectionWrapper, { Card, CardTitle, Badge } from "../SectionWrapper";
import { NOTES_SHARP, NOTE_COLORS, MINOR_SCALE_STEPS, MAJOR_SCALE_STEPS, buildScale } from "../../data/musicData";

const MINOR_STEP_LABELS = ["W", "H", "W", "W", "H", "W", "W"];
const MAJOR_STEP_LABELS = ["W", "W", "H", "W", "W", "W", "H"];

const MINOR_CHORD_QUALITIES = ["Minor", "Diminished", "Major", "Minor", "Minor", "Major", "Major"];
const MINOR_CHORD_ROMANS = ["i", "ii°", "III", "iv", "v", "VI", "VII"];

export default function MinorScaleSection() {
  const [root, setRoot] = useState("A");
  const [showHarmonic, setShowHarmonic] = useState(false);
  const [showMelodic, setShowMelodic] = useState(false);

  const minorScale = buildScale(root, MINOR_SCALE_STEPS);
  // Relative major is built from 3rd degree of minor
  const relMajorRoot = minorScale[2] || "C";
  const relMajorScale = buildScale(relMajorRoot, MAJOR_SCALE_STEPS);

  // Harmonic minor: raise 7th by 1 semitone
  const harmonicMinor = minorScale.map((n, i) => {
    if (i === 6) {
      const idx = (NOTES_SHARP.indexOf(n) + 1) % 12;
      return NOTES_SHARP[idx];
    }
    return n;
  });

  // Melodic minor (ascending): raise 6th and 7th
  const melodicMinor = minorScale.map((n, i) => {
    if (i === 5 || i === 6) {
      const idx = (NOTES_SHARP.indexOf(n) + 1) % 12;
      return NOTES_SHARP[idx];
    }
    return n;
  });

  const diatonicMinor = MINOR_CHORD_QUALITIES.map((quality, i) => ({
    note: minorScale[i] || "?",
    quality,
    roman: MINOR_CHORD_ROMANS[i],
  }));

  return (
    <SectionWrapper
      icon="🌙"
      title="The Minor Scale"
      subtitle="Dark, emotional, powerful — the heart of blues, rock, and metal"
      tip="The natural minor scale is the most-used scale in guitar music. It shares all the same notes as its relative major scale — just starting on a different note. A minor = C major!"
    >
      {/* Formula comparison */}
      <Card>
        <CardTitle>📐 Minor vs Major Formula</CardTitle>
        <div className="space-y-4 text-sm">
          <div>
            <div className="flex items-center gap-2 mb-2">
              <span className="text-blue-400 font-bold w-32">Natural Minor:</span>
              <div className="flex gap-1 flex-wrap">
                {MINOR_STEP_LABELS.map((s, i) => (
                  <span key={i} className={`w-8 h-8 rounded flex items-center justify-center font-bold text-xs ${
                    s === "W" ? "bg-blue-500/20 text-blue-300 border border-blue-500/30" : "bg-red-500/20 text-red-300 border border-red-500/30"
                  }`}>{s}</span>
                ))}
              </div>
              <Badge color="blue">W H W W H W W</Badge>
            </div>
          </div>
          <div>
            <div className="flex items-center gap-2 mb-2">
              <span className="text-amber-400 font-bold w-32">Major:</span>
              <div className="flex gap-1 flex-wrap">
                {MAJOR_STEP_LABELS.map((s, i) => (
                  <span key={i} className={`w-8 h-8 rounded flex items-center justify-center font-bold text-xs ${
                    s === "W" ? "bg-green-500/20 text-green-300 border border-green-500/30" : "bg-red-500/20 text-red-300 border border-red-500/30"
                  }`}>{s}</span>
                ))}
              </div>
              <Badge color="amber">W W H W W W H</Badge>
            </div>
          </div>
        </div>
        <div className="mt-4 bg-gray-800 rounded-xl p-4 text-sm text-gray-300">
          <p>🔑 Key difference: Minor has a <strong className="text-white">flattened 3rd, 6th, and 7th</strong> compared to major. That's what gives it its dark, emotional character.</p>
        </div>
      </Card>

      {/* Root selector */}
      <Card>
        <CardTitle>🎵 Interactive Minor Scale Builder</CardTitle>
        <div className="mb-4">
          <label className="text-sm text-gray-400 block mb-2">Select a root note:</label>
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

        <div className="mb-4">
          <h4 className="text-sm text-gray-400 mb-3">{root} Natural Minor Scale:</h4>
          <div className="flex items-end gap-2 flex-wrap">
            {minorScale.map((note, i) => (
              <div key={i} className="flex flex-col items-center gap-1">
                <div
                  className="w-12 h-12 rounded-xl flex flex-col items-center justify-center font-black text-gray-900 shadow"
                  style={{ backgroundColor: NOTE_COLORS[note] || "#6b7280" }}
                >
                  <span className="text-sm">{note}</span>
                  <span className="text-xs opacity-75">{i + 1}</span>
                </div>
                <span className="text-xs text-gray-500">{MINOR_STEP_LABELS[i]}</span>
              </div>
            ))}
          </div>
        </div>

        {/* Relative major connection */}
        <div className="bg-blue-500/10 border border-blue-500/20 rounded-xl p-4 text-sm">
          <h4 className="text-blue-300 font-bold mb-2">🔗 Relative Major: {relMajorRoot} Major</h4>
          <p className="text-gray-400 mb-3">
            Every minor scale shares the <strong className="text-white">exact same notes</strong> as a major scale! The relative major starts on the <strong className="text-white">3rd degree</strong> of the minor scale.
          </p>
          <div className="flex gap-2 flex-wrap">
            {relMajorScale.map((note, i) => (
              <div key={i}
                className={`px-2 py-1 rounded-lg text-xs font-bold text-gray-900 ${minorScale.includes(note) ? "" : "opacity-50"}`}
                style={{ backgroundColor: NOTE_COLORS[note] || "#6b7280" }}
              >
                {note}
              </div>
            ))}
          </div>
          <p className="text-xs text-gray-500 mt-2">Both scales use exactly the same notes! The difference is which note you treat as "home".</p>
        </div>
      </Card>

      {/* Diatonic chords minor */}
      <Card>
        <CardTitle>🎸 Diatonic Chords in {root} Minor</CardTitle>
        <div className="grid grid-cols-2 sm:grid-cols-4 md:grid-cols-7 gap-2 mb-4">
          {diatonicMinor.map((chord, i) => (
            <div
              key={i}
              className="rounded-xl p-3 text-center border"
              style={{
                backgroundColor: NOTE_COLORS[chord.note] + "20",
                borderColor: NOTE_COLORS[chord.note] + "40"
              }}
            >
              <div className="text-xs text-gray-400 font-mono">{chord.roman}</div>
              <div className="text-lg font-black text-white my-1">{chord.note}</div>
              <div className="text-xs text-gray-300">{chord.quality}</div>
            </div>
          ))}
        </div>
        <div className="bg-gray-800 rounded-xl p-4 text-sm">
          <h4 className="text-white font-semibold mb-2">🔥 Common Minor Progressions:</h4>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-3 text-gray-300">
            <div><span className="text-amber-400 font-mono">i – VI – III – VII</span><br /><span className="text-xs text-gray-500">Most popular minor progression — Stairway to Heaven, Numb, etc.</span></div>
            <div><span className="text-amber-400 font-mono">i – iv – VII – III</span><br /><span className="text-xs text-gray-500">Spanish/rock feel</span></div>
            <div><span className="text-amber-400 font-mono">i – VII – VI – VII</span><br /><span className="text-xs text-gray-500">Classic metal riff progression</span></div>
            <div><span className="text-amber-400 font-mono">i – VI – VII – i</span><br /><span className="text-xs text-gray-500">Common ending cadence</span></div>
          </div>
          <div className="mt-3 text-xs text-amber-300">
            In {root} minor: i = <strong>{diatonicMinor[0]?.note}m</strong>, VI = <strong>{diatonicMinor[5]?.note}</strong>, III = <strong>{diatonicMinor[2]?.note}</strong>, VII = <strong>{diatonicMinor[6]?.note}</strong>
          </div>
        </div>
      </Card>

      {/* Minor variations */}
      <Card>
        <CardTitle>🔀 Minor Scale Variations</CardTitle>
        <div className="space-y-4">
          {/* Natural */}
          <div className="bg-gray-800 rounded-xl p-4">
            <div className="flex items-center justify-between mb-2">
              <h4 className="text-white font-semibold">Natural Minor (Aeolian)</h4>
              <Badge color="blue">Most common</Badge>
            </div>
            <div className="flex gap-2 flex-wrap">
              {minorScale.map((n, i) => (
                <span key={i} className="px-2 py-1 rounded font-bold text-xs text-gray-900"
                  style={{ backgroundColor: NOTE_COLORS[n] || "#6b7280" }}>
                  {n}{i === 0 ? "🏠" : ""}
                </span>
              ))}
            </div>
            <p className="text-gray-500 text-xs mt-2">W–H–W–W–H–W–W. The default minor scale. Rock, pop, metal.</p>
          </div>

          {/* Harmonic */}
          <div className="bg-gray-800 rounded-xl p-4">
            <div className="flex items-center justify-between mb-2">
              <h4 className="text-white font-semibold">Harmonic Minor</h4>
              <button
                onClick={() => setShowHarmonic(!showHarmonic)}
                className="text-xs bg-purple-500/20 text-purple-300 px-2 py-1 rounded border border-purple-500/30 hover:bg-purple-500/30"
              >
                {showHarmonic ? "Hide" : "Show"} notes
              </button>
            </div>
            <p className="text-gray-400 text-sm mb-2">Raise the 7th by 1 semitone. Creates an exotic, Spanish/classical sound with a strong pull back to the root.</p>
            {showHarmonic && (
              <div className="flex gap-2 flex-wrap mt-2">
                {harmonicMinor.map((n, i) => (
                  <span key={i} className={`px-2 py-1 rounded font-bold text-xs text-gray-900 ${i === 6 ? "ring-2 ring-yellow-400" : ""}`}
                    style={{ backgroundColor: NOTE_COLORS[n] || "#6b7280" }}>
                    {n}{i === 6 ? "⬆️" : ""}
                  </span>
                ))}
              </div>
            )}
            <p className="text-gray-500 text-xs mt-2">Used in classical, neo-classical metal (Yngwie Malmsteen), flamenco.</p>
          </div>

          {/* Melodic */}
          <div className="bg-gray-800 rounded-xl p-4">
            <div className="flex items-center justify-between mb-2">
              <h4 className="text-white font-semibold">Melodic Minor (Jazz Minor)</h4>
              <button
                onClick={() => setShowMelodic(!showMelodic)}
                className="text-xs bg-green-500/20 text-green-300 px-2 py-1 rounded border border-green-500/30 hover:bg-green-500/30"
              >
                {showMelodic ? "Hide" : "Show"} notes
              </button>
            </div>
            <p className="text-gray-400 text-sm mb-2">Raise both the 6th AND 7th going up; use natural minor coming down. In jazz, the ascending form is used both ways.</p>
            {showMelodic && (
              <div className="flex gap-2 flex-wrap mt-2">
                {melodicMinor.map((n, i) => (
                  <span key={i} className={`px-2 py-1 rounded font-bold text-xs text-gray-900 ${(i === 5 || i === 6) ? "ring-2 ring-yellow-400" : ""}`}
                    style={{ backgroundColor: NOTE_COLORS[n] || "#6b7280" }}>
                    {n}{(i === 5 || i === 6) ? "⬆️" : ""}
                  </span>
                ))}
              </div>
            )}
            <p className="text-gray-500 text-xs mt-2">Popular in jazz, fusion, and modern playing. Sounds smooth and sophisticated.</p>
          </div>
        </div>
      </Card>

      {/* Famous minor songs */}
      <Card>
        <CardTitle>🎵 Songs in Minor Keys</CardTitle>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-3 text-xs">
          {[
            { song: "Stairway to Heaven", key: "A minor", genre: "Rock" },
            { song: "Nothing Else Matters", key: "E minor", genre: "Metal" },
            { song: "Comfortably Numb", key: "B minor", genre: "Rock" },
            { song: "Sultans of Swing", key: "D minor", genre: "Rock" },
            { song: "Hotel California", key: "B minor", genre: "Rock" },
            { song: "Smells Like Teen Spirit", key: "F minor", genre: "Grunge" },
            { song: "Eruption – Van Halen", key: "E minor", genre: "Rock" },
            { song: "Hurt – NIN/Cash", key: "A minor", genre: "Rock/Alt" },
          ].map(s => (
            <div key={s.song} className="bg-gray-800 rounded-xl p-3">
              <div className="font-semibold text-white">{s.song}</div>
              <Badge color="blue">{s.key}</Badge>
              <span className="text-gray-500 text-xs ml-1">{s.genre}</span>
            </div>
          ))}
        </div>
      </Card>
    </SectionWrapper>
  );
}

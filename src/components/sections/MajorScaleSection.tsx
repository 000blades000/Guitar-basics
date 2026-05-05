import { useState } from "react";
import SectionWrapper, { Card, CardTitle, Badge } from "../SectionWrapper";
import { NOTES_SHARP, NOTE_COLORS, MAJOR_SCALE_STEPS, buildScale, DIATONIC_CHORDS_MAJOR } from "../../data/musicData";

const STEP_LABELS = ["W", "W", "H", "W", "W", "W", "H"];

function MiniGuitar({ scale, root }: { scale: string[]; root: string }) {
  // Show the major scale on E string (6th string), one octave
  const rootIdx = NOTES_SHARP.indexOf(root);


  return (
    <div className="overflow-x-auto">
      <div className="flex items-center gap-1 min-w-max">
        {Array.from({ length: 15 }).map((_, fret) => {
          const noteIdx = (rootIdx + fret) % 12;
          const note = NOTES_SHARP[noteIdx];
          const inScale = scale.includes(note);
          const isRoot = note === root && (fret === 0 || fret === 12);
          return (
            <div key={fret} className="flex flex-col items-center">
              <div className={`w-10 h-10 rounded-full flex items-center justify-center text-xs font-bold border-2 transition-all ${
                isRoot
                  ? "border-amber-500 text-gray-900 scale-110"
                  : inScale
                  ? "border-transparent text-gray-900"
                  : "border-gray-700 bg-gray-800 text-gray-600"
              }`}
                style={inScale ? { backgroundColor: NOTE_COLORS[note], borderColor: NOTE_COLORS[note] } : {}}
              >
                {inScale ? note : "·"}
              </div>
              <div className="w-10 h-0.5 bg-gray-600 mt-0" />
              <span className="text-xs text-gray-500 mt-1">{fret}</span>
            </div>
          );
        })}
      </div>
    </div>
  );
}

export default function MajorScaleSection() {
  const [root, setRoot] = useState("C");
  const scale = buildScale(root, MAJOR_SCALE_STEPS);
  const diatonic = DIATONIC_CHORDS_MAJOR.map((d, i) => ({
    ...d,
    note: scale[i] || "?",
  }));

  return (
    <SectionWrapper
      icon="☀️"
      title="The Major Scale"
      subtitle="The foundation of Western music — happy, bright, and uplifting"
      tip="The major scale is THE most important scale. Almost all Western music is based on it. Learn it in the key of C first (all natural notes), then transpose to other keys!"
    >
      {/* Formula */}
      <Card>
        <CardTitle>📐 The Major Scale Formula</CardTitle>
        <p className="text-gray-400 text-sm mb-4">
          The major scale is built using a specific pattern of <strong className="text-white">Whole steps (W)</strong> and <strong className="text-white">Half steps (H)</strong>. This pattern is always the same, no matter what note you start on.
        </p>
        <div className="flex items-center gap-2 flex-wrap mb-4">
          <span className="text-amber-400 font-bold text-sm">Formula:</span>
          {STEP_LABELS.map((s, i) => (
            <div key={i} className="flex items-center gap-2">
              <div className={`w-10 h-10 rounded-lg flex items-center justify-center font-black text-sm ${
                s === "W" ? "bg-green-500/20 border border-green-500/40 text-green-300" : "bg-red-500/20 border border-red-500/40 text-red-300"
              }`}>
                {s}
              </div>
              {i < 6 && <span className="text-gray-600">→</span>}
            </div>
          ))}
        </div>
        <div className="grid grid-cols-3 gap-4 text-sm">
          <div className="bg-green-500/10 border border-green-500/20 rounded-xl p-3">
            <span className="text-green-400 font-bold">W = Whole Step</span>
            <p className="text-gray-400 mt-1">= 2 frets on guitar</p>
          </div>
          <div className="bg-red-500/10 border border-red-500/20 rounded-xl p-3">
            <span className="text-red-400 font-bold">H = Half Step</span>
            <p className="text-gray-400 mt-1">= 1 fret on guitar</p>
          </div>
          <div className="bg-amber-500/10 border border-amber-500/20 rounded-xl p-3">
            <span className="text-amber-400 font-bold">7 notes total</span>
            <p className="text-gray-400 mt-1">+ octave (root again)</p>
          </div>
        </div>
      </Card>

      {/* Root selector + scale display */}
      <Card>
        <CardTitle>🎵 Interactive Major Scale Builder</CardTitle>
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

        {/* Scale notes with intervals */}
        <div className="mb-6">
          <h4 className="text-sm text-gray-400 mb-3">{root} Major Scale — notes & scale degrees:</h4>
          <div className="flex items-end gap-2 flex-wrap">
            {scale.map((note, i) => (
              <div key={i} className="flex flex-col items-center gap-1">
                <span className="text-xs text-gray-500 font-mono">
                  {i < 6 ? (STEP_LABELS[i] === "W" ? "─W─" : "H") : ""}
                </span>
                <div
                  className="w-14 h-14 rounded-xl flex flex-col items-center justify-center font-black text-gray-900 shadow-lg"
                  style={{ backgroundColor: NOTE_COLORS[note] || "#6b7280" }}
                >
                  <span className="text-lg">{note}</span>
                  <span className="text-xs opacity-75">{i + 1}{i === 0 ? "(R)" : ""}</span>
                </div>
                <span className="text-xs text-gray-400 font-semibold">{
                  ["Tonic","Super-","Mediant","Sub-","Dom.","Sub-","Lead."][i]
                }</span>
              </div>
            ))}
            {/* Octave */}
            <div className="flex flex-col items-center gap-1">
              <span className="text-xs text-gray-500 font-mono">H</span>
              <div className="w-14 h-14 rounded-xl flex flex-col items-center justify-center font-black text-gray-900 shadow-lg border-4 border-amber-400"
                style={{ backgroundColor: NOTE_COLORS[scale[0]] || "#6b7280" }}>
                <span className="text-lg">{scale[0]}</span>
                <span className="text-xs opacity-75">8 (Oct)</span>
              </div>
            </div>
          </div>
        </div>

        {/* Guitar string */}
        <h4 className="text-sm text-gray-400 mb-3">On the Low E string (6th string):</h4>
        <MiniGuitar scale={scale} root={root} />
      </Card>

      {/* Degrees */}
      <Card>
        <CardTitle>🔢 Scale Degrees — Each Note Has a Role</CardTitle>
        <div className="grid grid-cols-2 sm:grid-cols-4 md:grid-cols-7 gap-2 text-center text-sm mb-4">
          {[
            { deg: "1", name: "Root/Tonic", desc: "Home base", color: "amber" },
            { deg: "2", name: "Supertonic", desc: "Stepwise tension", color: "gray" },
            { deg: "3", name: "Mediant", desc: "Major/Minor character", color: "green" },
            { deg: "4", name: "Subdominant", desc: "Movement away", color: "gray" },
            { deg: "5", name: "Dominant", desc: "Most important after root", color: "blue" },
            { deg: "6", name: "Submediant", desc: "Relative minor", color: "gray" },
            { deg: "7", name: "Leading Tone", desc: "Strong pull to root", color: "red" },
          ].map(d => (
            <div key={d.deg} className="bg-gray-800 rounded-xl p-3">
              <div className="text-2xl font-black text-white">{d.deg}</div>
              <div className="font-semibold text-xs text-gray-200">{d.name}</div>
              <div className="text-xs text-gray-500 mt-1">{d.desc}</div>
            </div>
          ))}
        </div>
        <p className="text-sm text-gray-400">The <strong className="text-amber-400">1st (Tonic)</strong> is home. The <strong className="text-blue-400">5th (Dominant)</strong> creates tension wanting to return home. The <strong className="text-green-400">3rd</strong> defines whether it's major (happy) or minor (sad).</p>
      </Card>

      {/* Diatonic Chords */}
      <Card>
        <CardTitle>🎸 Diatonic Chords in {root} Major</CardTitle>
        <p className="text-gray-400 text-sm mb-4">
          Every key has 7 chords built from its scale notes. These are called <strong className="text-white">diatonic chords</strong> — they all "belong" to the key and sound good together!
        </p>
        <div className="grid grid-cols-2 sm:grid-cols-4 md:grid-cols-7 gap-2 mb-4">
          {diatonic.map((chord, i) => (
            <div
              key={i}
              className="rounded-xl p-3 text-center border"
              style={{
                backgroundColor: NOTE_COLORS[chord.note] + "20",
                borderColor: NOTE_COLORS[chord.note] + "40"
              }}
            >
              <div className="text-xs text-gray-400 font-mono">{chord.roman}</div>
              <div className="text-xl font-black text-white my-1">{chord.note}</div>
              <div className="text-xs text-gray-300">{chord.quality}</div>
              <div className="text-xs text-gray-500 mt-1">{chord.role}</div>
            </div>
          ))}
        </div>
        <div className="bg-gray-800 rounded-xl p-4 text-sm">
          <h4 className="text-white font-semibold mb-2">🔑 The Golden Rule of Diatonic Chords:</h4>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-3 text-gray-300">
            <div><span className="text-amber-400 font-bold">I, IV, V:</span> The "3 chord trick" — most pop/rock/blues songs use ONLY these 3!</div>
            <div><span className="text-amber-400 font-bold">I → V → vi → IV:</span> The most popular chord progression ever (Axis of Awesome)</div>
            <div><span className="text-amber-400 font-bold">ii → V → I:</span> The jazz cadence — very common in jazz standards</div>
          </div>
        </div>
      </Card>

      {/* C major on guitar */}
      <Card>
        <CardTitle>🎸 Common Major Scale Patterns on Guitar</CardTitle>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-sm">
          <div className="bg-gray-800 rounded-xl p-4">
            <h4 className="text-amber-400 font-bold mb-3">Pattern 1 — Position 1 (Root on low E)</h4>
            <div className="font-mono text-xs space-y-1 text-gray-300">
              <div>e: <span className="text-amber-400">–1–3–</span></div>
              <div>B: <span className="text-amber-400">–1–3–</span></div>
              <div>G: <span className="text-amber-400">–0–2–</span></div>
              <div>D: <span className="text-amber-400">–0–2–</span></div>
              <div>A: <span className="text-amber-400">–0–2–</span></div>
              <div>E: <span className="text-amber-400">–0–2–3</span></div>
            </div>
            <p className="text-gray-500 mt-2 text-xs">In C major: Start from open E=0... but use fret 8 for C major!</p>
          </div>
          <div className="bg-gray-800 rounded-xl p-4">
            <h4 className="text-amber-400 font-bold mb-3">One-String Major Scale (Low E)</h4>
            <div className="text-gray-300 text-xs space-y-2">
              <p>C major starting at fret 8:</p>
              <div className="font-mono bg-gray-900 rounded p-2">
                Frets: 8–10–(12–13)–(15–17)–19–20<br/>
                Notes: C  D   E   F   G   A   B  C
              </div>
              <p className="text-gray-500">Pattern: W W H W W W H</p>
              <p className="text-amber-300">👆 Practice this until it's automatic!</p>
            </div>
          </div>
        </div>
      </Card>

      {/* Famous songs */}
      <Card>
        <CardTitle>🎵 Songs That Use the Major Scale</CardTitle>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-3 text-sm">
          {[
            { song: "Happy Birthday", key: "C major", note: "Pure major scale melody" },
            { song: "Twinkle Twinkle", key: "C major", note: "Great beginner melody" },
            { song: "Let It Be – Beatles", key: "C major", note: "I–V–vi–IV progression" },
            { song: "Can't Help Falling – Elvis", key: "Db major", note: "Beautiful diatonic melody" },
            { song: "Don't Stop Believin' – Journey", key: "E major", note: "Classic I–V–vi–IV" },
            { song: "No Woman No Cry – Marley", key: "C major", note: "Reggae diatonic groove" },
            { song: "Blackbird – Beatles", key: "G major", note: "Fingerstyle masterpiece" },
            { song: "Hey Jude – Beatles", key: "F major", note: "Soulful major melody" },
          ].map(s => (
            <div key={s.song} className="bg-gray-800 rounded-xl p-3">
              <div className="font-semibold text-white text-xs">{s.song}</div>
              <Badge color="amber">{s.key}</Badge>
              <p className="text-gray-500 text-xs mt-1">{s.note}</p>
            </div>
          ))}
        </div>
      </Card>
    </SectionWrapper>
  );
}

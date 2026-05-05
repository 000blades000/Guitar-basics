import { useState } from "react";
import SectionWrapper, { Card, CardTitle } from "../SectionWrapper";
import { NOTES_SHARP, NOTE_COLORS, MAJOR_SCALE_STEPS, MINOR_SCALE_STEPS, PENT_MINOR_STEPS, BLUES_SCALE_STEPS, buildScale } from "../../data/musicData";

const STRING_TUNING = [4, 9, 2, 7, 11, 4]; // Low E to High e (E=4, A=9, D=2, G=7, B=11, e=4)
const STRING_NAMES = ["Low E", "A", "D", "G", "B", "High e"];
const FRET_DOTS = [3, 5, 7, 9, 12, 15, 17, 19, 21];
const DOUBLE_DOTS = [12];
const NUM_FRETS = 22;

function getFretNote(stringIdx: number, fret: number): string {
  return NOTES_SHARP[(STRING_TUNING[stringIdx] + fret) % 12];
}

export default function FretboardSection() {
  const [root, setRoot] = useState("A");
  const [scaleType, setScaleType] = useState("Minor Pentatonic");
  const [showAllNotes, setShowAllNotes] = useState(false);
  const [highlightRoot, setHighlightRoot] = useState(true);
  const [selectedNote, setSelectedNote] = useState<string | null>(null);

  const scales: Record<string, number[]> = {
    "Major": MAJOR_SCALE_STEPS,
    "Natural Minor": MINOR_SCALE_STEPS,
    "Minor Pentatonic": PENT_MINOR_STEPS,
    "Blues": BLUES_SCALE_STEPS,
  };

  const currentScale = buildScale(root, scales[scaleType] || PENT_MINOR_STEPS);

  function getNoteStatus(stringIdx: number, fret: number): "root" | "scale" | "none" {
    const note = getFretNote(stringIdx, fret);
    if (note === root) return "root";
    if (currentScale.includes(note)) return "scale";
    return "none";
  }

  return (
    <SectionWrapper
      icon="🎯"
      title="Interactive Fretboard Explorer"
      subtitle="Visualize any scale across all 6 strings and 22 frets"
      tip="Use this tool to see where your scale notes live on the entire fretboard. Knowing the fretboard is the key to freedom — you stop thinking in boxes and start thinking in notes!"
    >
      {/* Controls */}
      <Card>
        <CardTitle>⚙️ Fretboard Controls</CardTitle>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          <div>
            <label className="text-sm text-gray-400 block mb-2">Root Note:</label>
            <div className="flex flex-wrap gap-1.5">
              {NOTES_SHARP.map(n => (
                <button key={n} onClick={() => setRoot(n)}
                  className={`px-2.5 py-1 rounded-lg text-xs font-bold transition-all ${root === n ? "text-gray-900 scale-110" : "bg-gray-800 text-gray-300 hover:bg-gray-700"}`}
                  style={root === n ? { backgroundColor: NOTE_COLORS[n] } : {}}>
                  {n}
                </button>
              ))}
            </div>
          </div>
          <div>
            <label className="text-sm text-gray-400 block mb-2">Scale Type:</label>
            <div className="space-y-1.5">
              {Object.keys(scales).map(s => (
                <button key={s} onClick={() => setScaleType(s)}
                  className={`w-full text-left px-3 py-1.5 rounded-lg text-xs font-semibold transition-all ${
                    scaleType === s ? "bg-amber-500 text-gray-900" : "bg-gray-800 text-gray-300 hover:bg-gray-700"
                  }`}>
                  {s}
                </button>
              ))}
            </div>
          </div>
          <div>
            <label className="text-sm text-gray-400 block mb-2">Display Options:</label>
            <div className="space-y-2">
              <label className="flex items-center gap-2 text-sm cursor-pointer">
                <div onClick={() => setShowAllNotes(!showAllNotes)}
                  className={`w-10 h-5 rounded-full transition-colors relative ${showAllNotes ? "bg-amber-500" : "bg-gray-700"}`}>
                  <div className={`w-4 h-4 rounded-full bg-white absolute top-0.5 transition-all ${showAllNotes ? "left-5" : "left-0.5"}`} />
                </div>
                <span className="text-gray-300">Show all note names</span>
              </label>
              <label className="flex items-center gap-2 text-sm cursor-pointer">
                <div onClick={() => setHighlightRoot(!highlightRoot)}
                  className={`w-10 h-5 rounded-full transition-colors relative ${highlightRoot ? "bg-amber-500" : "bg-gray-700"}`}>
                  <div className={`w-4 h-4 rounded-full bg-white absolute top-0.5 transition-all ${highlightRoot ? "left-5" : "left-0.5"}`} />
                </div>
                <span className="text-gray-300">Highlight root notes</span>
              </label>
            </div>
            <div className="mt-3 bg-gray-800 rounded-xl p-3 text-xs">
              <div className="text-white font-semibold mb-1">{root} {scaleType}</div>
              <div className="flex flex-wrap gap-1">
                {currentScale.map(n => (
                  <span key={n} className="px-1.5 py-0.5 rounded font-bold text-gray-900 text-xs"
                    style={{ backgroundColor: NOTE_COLORS[n] || "#6b7280" }}>
                    {n}
                  </span>
                ))}
              </div>
            </div>
          </div>
        </div>
      </Card>

      {/* Main Fretboard */}
      <Card className="overflow-x-auto">
        <CardTitle>🎸 Full Fretboard — {root} {scaleType}</CardTitle>
        <div className="min-w-[900px]">
          {/* Fret numbers */}
          <div className="flex mb-1 ml-14">
            <div className="w-8 text-center text-xs text-gray-500 shrink-0">0</div>
            {Array.from({ length: NUM_FRETS }).map((_, f) => (
              <div key={f + 1} className={`text-center text-xs shrink-0 ${DOUBLE_DOTS.includes(f + 1) ? "text-amber-400 font-bold" : FRET_DOTS.includes(f + 1) ? "text-gray-400" : "text-gray-600"}`}
                style={{ width: "36px" }}>
                {f + 1}
              </div>
            ))}
          </div>

          {/* Strings */}
          {[5, 4, 3, 2, 1, 0].map((strIdx) => (
            <div key={strIdx} className="flex items-center mb-1">
              <div className="w-14 text-xs text-gray-400 text-right pr-2 shrink-0">{STRING_NAMES[strIdx]}</div>

              {/* Open string */}
              {(() => {
                const note = getFretNote(strIdx, 0);
                const status = getNoteStatus(strIdx, 0);
                const isRoot = status === "root" && highlightRoot;
                const inScale = status === "scale" || status === "root";
                return (
                  <div className="w-8 flex justify-center shrink-0">
                    <div
                      onClick={() => setSelectedNote(note === selectedNote ? null : note)}
                      className={`w-7 h-7 rounded-full flex items-center justify-center text-xs font-bold border cursor-pointer transition-all ${
                        isRoot ? "border-white scale-110 text-gray-900" :
                        inScale ? "border-transparent text-gray-900" :
                        "border-gray-600 bg-transparent text-gray-600 hover:border-gray-400"
                      } ${selectedNote === note ? "ring-2 ring-white" : ""}`}
                      style={inScale ? { backgroundColor: isRoot ? NOTE_COLORS[root] : NOTE_COLORS[note] } : {}}
                    >
                      {inScale || showAllNotes ? note : ""}
                    </div>
                  </div>
                );
              })()}

              {/* Fretted notes */}
              {Array.from({ length: NUM_FRETS }).map((_, fret) => {
                const note = getFretNote(strIdx, fret + 1);
                const status = getNoteStatus(strIdx, fret + 1);
                const isRoot = status === "root" && highlightRoot;
                const inScale = status === "scale" || status === "root";
                const isDot = FRET_DOTS.includes(fret + 1);
                const isDoubleDot = DOUBLE_DOTS.includes(fret + 1);

                return (
                  <div key={fret} className="relative shrink-0" style={{ width: "36px", height: "28px" }}>
                    {/* Fret wire */}
                    <div className="absolute top-1/2 left-0 right-0 h-0.5 bg-gray-600 -translate-y-1/2" />
                    {/* Fret bar */}
                    <div className={`absolute top-0 bottom-0 right-0 w-0.5 ${isDoubleDot ? "bg-amber-400" : "bg-gray-500"}`} />
                    {/* Dot marker */}
                    {isDot && !inScale && (
                      <div className={`absolute bottom-0 left-1/2 -translate-x-1/2 ${isDoubleDot ? "w-1.5 h-1.5 bg-amber-400" : "w-1 h-1 bg-gray-500"} rounded-full`} />
                    )}
                    {/* Note */}
                    <div
                      onClick={() => setSelectedNote(note === selectedNote ? null : note)}
                      className={`absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-7 h-7 rounded-full flex items-center justify-center text-xs font-bold cursor-pointer transition-all z-10 ${
                        isRoot ? "border-2 border-white text-gray-900 scale-110" :
                        inScale ? "border-none text-gray-900" :
                        "text-gray-700 hover:text-gray-500"
                      } ${selectedNote === note ? "ring-2 ring-white" : ""}`}
                      style={inScale ? { backgroundColor: isRoot ? NOTE_COLORS[root] : NOTE_COLORS[note] } : {}}
                    >
                      {inScale || showAllNotes ? note : ""}
                    </div>
                  </div>
                );
              })}
            </div>
          ))}

          {/* Legend */}
          <div className="flex gap-4 mt-3 flex-wrap text-xs text-gray-400">
            <div className="flex items-center gap-1">
              <div className="w-5 h-5 rounded-full" style={{ backgroundColor: NOTE_COLORS[root] }} />
              <span>Root ({root})</span>
            </div>
            <div className="flex items-center gap-1">
              <div className="w-5 h-5 rounded-full bg-blue-500" />
              <span>Scale notes</span>
            </div>
            <div className="flex items-center gap-1">
              <div className="w-5 h-5 rounded-full bg-gray-700 border border-gray-600" />
              <span>Not in scale</span>
            </div>
            <div className="flex items-center gap-1">
              <div className="w-1.5 h-5 bg-amber-400 rounded" />
              <span>12th fret (octave)</span>
            </div>
          </div>
        </div>
      </Card>

      {/* Note on each string */}
      <Card>
        <CardTitle>📍 Find Any Note — Fretboard Navigation</CardTitle>
        <p className="text-gray-400 text-sm mb-4">Knowing where every note lives on each string is essential. Here's a reference for the natural notes:</p>
        <div className="overflow-x-auto">
          <table className="w-full text-xs min-w-[600px]">
            <thead>
              <tr className="text-gray-400 border-b border-gray-700">
                <th className="text-left pb-2 pr-2">String</th>
                {Array.from({ length: 13 }).map((_, f) => (
                  <th key={f} className={`pb-2 text-center ${f === 12 ? "text-amber-400" : ""}`}>{f}</th>
                ))}
              </tr>
            </thead>
            <tbody>
              {[5, 4, 3, 2, 1, 0].map(strIdx => (
                <tr key={strIdx} className="border-b border-gray-800">
                  <td className="py-2 pr-2 text-gray-300 font-semibold">{STRING_NAMES[strIdx]}</td>
                  {Array.from({ length: 13 }).map((_, fret) => {
                    const note = getFretNote(strIdx, fret);
                    const inScale = currentScale.includes(note);
                    const isRoot = note === root;
                    return (
                      <td key={fret} className="py-2 text-center">
                        <span className={`px-1 py-0.5 rounded font-bold ${
                          isRoot ? "text-gray-900 px-1.5 py-0.5" :
                          inScale ? "text-gray-900 px-1.5 py-0.5" :
                          "text-gray-600"
                        }`}
                          style={inScale || isRoot ? { backgroundColor: NOTE_COLORS[note] || "#6b7280" } : {}}
                        >
                          {note}
                        </span>
                      </td>
                    );
                  })}
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </Card>

      {/* Tips */}
      <Card>
        <CardTitle>🧠 Fretboard Memorization Tips</CardTitle>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 text-sm">
          <div className="bg-gray-800 rounded-xl p-4">
            <h4 className="text-amber-400 font-bold mb-2">1. Learn Open Strings First</h4>
            <p className="text-gray-400">E–A–D–G–B–e. Use the phrase: <em className="text-gray-200">"Eddie Ate Dynamite Good Bye Eddie"</em></p>
          </div>
          <div className="bg-gray-800 rounded-xl p-4">
            <h4 className="text-amber-400 font-bold mb-2">2. Use the Octave Trick</h4>
            <p className="text-gray-400">An octave up on adjacent strings is: 2 frets higher, 2 strings up. E.g., C on A string fret 3 = C on G string fret 5.</p>
          </div>
          <div className="bg-gray-800 rounded-xl p-4">
            <h4 className="text-amber-400 font-bold mb-2">3. Learn Root Notes First</h4>
            <p className="text-gray-400">Know where your root note is on the low E and A strings. All chord and scale positions are relative to those.</p>
          </div>
          <div className="bg-gray-800 rounded-xl p-4">
            <h4 className="text-amber-400 font-bold mb-2">4. Fret Markers = Guides</h4>
            <p className="text-gray-400">The dots at frets 3, 5, 7, 9 and double dot at 12. Fret 12 = same note as open string, one octave up.</p>
          </div>
          <div className="bg-gray-800 rounded-xl p-4">
            <h4 className="text-amber-400 font-bold mb-2">5. 5th Fret Tuning Trick</h4>
            <p className="text-gray-400">Each open string = 5th fret of string below it (except G→B = 4th fret). E.g., A string fret 5 = D string open.</p>
          </div>
          <div className="bg-gray-800 rounded-xl p-4">
            <h4 className="text-amber-400 font-bold mb-2">6. Practice Slowly</h4>
            <p className="text-gray-400">Say the note name out loud as you play it. 5 minutes/day of this will have you knowing the fretboard in weeks!</p>
          </div>
        </div>
      </Card>
    </SectionWrapper>
  );
}

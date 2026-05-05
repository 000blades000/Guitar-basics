import { useState } from "react";
import SectionWrapper, { Card, CardTitle, Badge } from "../SectionWrapper";
import { INTERVALS, NOTES_SHARP, NOTE_COLORS } from "../../data/musicData";

export default function IntervalsSection() {
  const [rootNote, setRootNote] = useState("C");
  const [selectedInterval, setSelectedInterval] = useState<number | null>(null);

  const selected = selectedInterval !== null ? INTERVALS[selectedInterval] : null;
  const rootIdx = NOTES_SHARP.indexOf(rootNote);
  const targetIdx = selected ? (rootIdx + selected.semitones) % 12 : -1;
  const targetNote = targetIdx >= 0 ? NOTES_SHARP[targetIdx] : null;

  const qualityColor = (q: string) => {
    if (q === "Consonant") return "green";
    if (q === "Dissonant") return "red";
    return "amber";
  };

  return (
    <SectionWrapper
      icon="↔️"
      title="Intervals"
      subtitle="The distance between two notes — the building blocks of scales, chords, and melody"
      tip="Intervals are the most important concept in music theory. Every scale and chord is defined by its intervals. Learn to hear them and you'll understand ANY music by ear!"
    >
      {/* What is an interval */}
      <Card>
        <CardTitle>📖 What is an Interval?</CardTitle>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div className="text-sm text-gray-300 space-y-3">
            <p>An <strong className="text-white">interval</strong> is simply the distance between two notes, measured in <strong className="text-white">semitones (half steps)</strong>.</p>
            <p>For example: C to E is <strong className="text-amber-400">4 semitones</strong> = a <strong className="text-amber-400">Major 3rd</strong>. This interval sounds happy and bright.</p>
            <p>Intervals have two qualities:
              <br />• <strong className="text-green-400">Consonant</strong> — stable, pleasing to the ear
              <br />• <strong className="text-red-400">Dissonant</strong> — tense, wants to resolve
            </p>
            <p>When you hear music and feel tension or resolution, that's intervals at work!</p>
          </div>
          <div className="bg-gray-800 rounded-xl p-4">
            <h4 className="text-white font-semibold mb-3">🎸 On Guitar</h4>
            <div className="space-y-2 text-sm text-gray-300">
              <div>• <strong className="text-white">Same string:</strong> frets apart = semitones</div>
              <div>• <strong className="text-white">Different string:</strong> use interval patterns (shapes)</div>
              <div>• <strong className="text-white">Power chords:</strong> Root + Perfect 5th (7 semitones)</div>
              <div>• <strong className="text-white">Octave:</strong> 12 frets up on same string</div>
            </div>
          </div>
        </div>
      </Card>

      {/* Interactive Interval Explorer */}
      <Card>
        <CardTitle>🎯 Interactive Interval Explorer</CardTitle>
        <div className="mb-4">
          <label className="text-sm text-gray-400 block mb-2">Choose a root note:</label>
          <div className="flex flex-wrap gap-2">
            {NOTES_SHARP.map(n => (
              <button
                key={n}
                onClick={() => setRootNote(n)}
                className={`px-3 py-1.5 rounded-lg text-sm font-bold transition-all ${
                  rootNote === n ? "text-gray-900 shadow-lg" : "bg-gray-800 text-gray-300 hover:bg-gray-700"
                }`}
                style={rootNote === n ? { backgroundColor: NOTE_COLORS[n] } : {}}
              >
                {n}
              </button>
            ))}
          </div>
        </div>

        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-7 gap-2 mb-4">
          {INTERVALS.map((interval, i) => {
            const targetNote = NOTES_SHARP[(rootIdx + interval.semitones) % 12];
            const isSelected = selectedInterval === i;
            return (
              <button
                key={i}
                onClick={() => setSelectedInterval(isSelected ? null : i)}
                className={`flex flex-col items-center p-3 rounded-xl border transition-all text-sm ${
                  isSelected
                    ? "border-amber-500 bg-amber-500/20"
                    : "border-gray-700 bg-gray-800 hover:border-gray-600"
                }`}
              >
                <span className="font-black text-white text-lg">{interval.short}</span>
                <span className="text-xs text-gray-400">{interval.semitones} st</span>
                <span className="text-xs font-bold mt-1" style={{ color: NOTE_COLORS[targetNote] }}>{targetNote}</span>
              </button>
            );
          })}
        </div>

        {selected && targetNote && (
          <div className="bg-gray-800 rounded-xl p-5 border border-amber-500/30">
            <div className="flex items-center gap-4 mb-4 flex-wrap">
              <div className="flex items-center gap-3">
                <div className="w-12 h-12 rounded-xl flex items-center justify-center font-black text-xl text-gray-900"
                  style={{ backgroundColor: NOTE_COLORS[rootNote] }}>
                  {rootNote}
                </div>
                <div className="text-gray-400 text-sm text-center">
                  <div className="text-lg">→</div>
                  <div>{selected.semitones} semitones</div>
                </div>
                <div className="w-12 h-12 rounded-xl flex items-center justify-center font-black text-xl text-gray-900"
                  style={{ backgroundColor: NOTE_COLORS[targetNote] }}>
                  {targetNote}
                </div>
              </div>
              <div className="flex-1 min-w-[200px]">
                <h4 className="text-white font-bold text-lg">{selected.short} — {selected.name}</h4>
                <div className="flex gap-2 mt-1 flex-wrap">
                  <Badge color={qualityColor(selected.quality)}>{selected.quality}</Badge>
                  <Badge color="amber">{selected.semitones} semitones</Badge>
                </div>
                <p className="text-gray-400 text-sm mt-2">🎭 Feeling: <em className="text-gray-200">{selected.feeling}</em></p>
              </div>
            </div>

            {/* Guitar fret visualization */}
            <div>
              <p className="text-xs text-gray-500 mb-2">On the Low E string, starting from fret 0 ({rootNote} at open):</p>
              <div className="flex gap-1 overflow-x-auto pb-1">
                {Array.from({ length: 13 }).map((_, fret) => {
                  const noteAtFret = NOTES_SHARP[(rootIdx + fret) % 12];
                  const isRoot = fret === 0;
                  const isTarget = fret === selected.semitones;
                  return (
                    <div key={fret} className="flex flex-col items-center shrink-0">
                      <div className={`w-9 h-9 rounded-full flex items-center justify-center text-xs font-bold border-2 ${
                        isRoot ? "border-amber-500 text-gray-900" :
                        isTarget ? "border-blue-400 text-gray-900" :
                        "border-gray-600 bg-gray-700 text-gray-400"
                      }`}
                        style={isRoot ? { backgroundColor: NOTE_COLORS[rootNote] } : isTarget ? { backgroundColor: NOTE_COLORS[targetNote] } : {}}
                      >
                        {noteAtFret}
                      </div>
                      <span className="text-xs text-gray-500 mt-1">{fret}</span>
                    </div>
                  );
                })}
              </div>
            </div>
          </div>
        )}
      </Card>

      {/* All intervals table */}
      <Card>
        <CardTitle>📋 All 13 Intervals — Complete Reference</CardTitle>
        <div className="overflow-x-auto">
          <table className="w-full text-sm">
            <thead>
              <tr className="text-gray-400 border-b border-gray-700">
                <th className="text-left pb-2 pr-4">Symbol</th>
                <th className="text-left pb-2 pr-4">Name</th>
                <th className="text-left pb-2 pr-4">Semitones</th>
                <th className="text-left pb-2 pr-4">Quality</th>
                <th className="text-left pb-2">Sound / Feeling</th>
              </tr>
            </thead>
            <tbody className="space-y-1">
              {INTERVALS.map((iv, i) => (
                <tr key={i} className="border-b border-gray-800 hover:bg-gray-800/50 transition-colors">
                  <td className="py-2 pr-4 font-mono font-bold text-white">{iv.short}</td>
                  <td className="py-2 pr-4 text-gray-200">{iv.name}</td>
                  <td className="py-2 pr-4">
                    <span className="bg-gray-700 px-2 py-0.5 rounded font-mono text-amber-300">{iv.semitones}</span>
                  </td>
                  <td className="py-2 pr-4">
                    <Badge color={qualityColor(iv.quality)}>{iv.quality}</Badge>
                  </td>
                  <td className="py-2 text-gray-400 italic">{iv.feeling}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </Card>

      {/* Songs to learn intervals */}
      <Card>
        <CardTitle>🎧 Learn Intervals By Sound — Famous Song References</CardTitle>
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-3 text-sm">
          {[
            { iv: "m2", song: "Jaws theme", desc: "The scariest 2-note riff ever" },
            { iv: "M2", song: "Happy Birthday (first 2 notes)", desc: "Smooth stepwise motion" },
            { iv: "m3", song: "Smoke on the Water (riff)", desc: "That dark, heavy feel" },
            { iv: "M3", song: "When the Saints Go Marching In", desc: "Bright, happy" },
            { iv: "P4", song: "Here Comes the Bride", desc: "Strong, uplifting" },
            { iv: "TT", song: "The Simpsons theme", desc: "Weird & dissonant" },
            { iv: "P5", song: "Twinkle Twinkle Little Star (bars 1–2)", desc: "Powerful & open" },
            { iv: "m6", song: "The Entertainer", desc: "Bittersweet" },
            { iv: "M6", song: "My Way (Frank Sinatra, opening)", desc: "Nostalgic warmth" },
            { iv: "m7", song: "Somewhere (West Side Story)", desc: "Longing, bluesy" },
            { iv: "M7", song: "Take On Me (A-ha)", desc: "Dreamy surprise" },
            { iv: "P8", song: "Somewhere Over the Rainbow", desc: "Same pitch, doubled" },
          ].map(ref => (
            <div key={ref.iv} className="bg-gray-800 rounded-xl p-3">
              <div className="flex items-center gap-2 mb-1">
                <span className="font-mono font-black text-amber-400">{ref.iv}</span>
                <span className="text-white font-semibold text-xs">{ref.song}</span>
              </div>
              <p className="text-gray-500 text-xs">{ref.desc}</p>
            </div>
          ))}
        </div>
      </Card>
    </SectionWrapper>
  );
}

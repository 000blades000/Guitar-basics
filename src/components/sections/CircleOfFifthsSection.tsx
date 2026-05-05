import { useState } from "react";
import SectionWrapper, { Card, CardTitle } from "../SectionWrapper";
import { CIRCLE_OF_FIFTHS, buildScale, MAJOR_SCALE_STEPS, MINOR_SCALE_STEPS, NOTE_COLORS } from "../../data/musicData";

export default function CircleOfFifthsSection() {
  const [selected, setSelected] = useState<number | null>(null);
  const [mode, setMode] = useState<"major" | "minor">("major");

  const sel = selected !== null ? CIRCLE_OF_FIFTHS[selected] : null;
  const selScale = sel
    ? buildScale(
        mode === "major" ? sel.key : sel.minor.replace(" minor", "").replace("♭", "b").replace("♯", "#").split("/")[0],
        mode === "major" ? MAJOR_SCALE_STEPS : MINOR_SCALE_STEPS
      )
    : [];

  // SVG Circle of Fifths
  const cx = 200, cy = 200;
  const items = CIRCLE_OF_FIFTHS;

  function getPos(i: number, radius: number) {
    const angle = (i / 12) * 2 * Math.PI - Math.PI / 2;
    return {
      x: cx + radius * Math.cos(angle),
      y: cy + radius * Math.sin(angle),
    };
  }

  function getSlicePath(i: number, innerR: number, outerR: number) {
    const startAngle = ((i - 0.5) / 12) * 2 * Math.PI - Math.PI / 2;
    const endAngle = ((i + 0.5) / 12) * 2 * Math.PI - Math.PI / 2;
    const x1 = cx + outerR * Math.cos(startAngle);
    const y1 = cy + outerR * Math.sin(startAngle);
    const x2 = cx + outerR * Math.cos(endAngle);
    const y2 = cy + outerR * Math.sin(endAngle);
    const x3 = cx + innerR * Math.cos(endAngle);
    const y3 = cy + innerR * Math.sin(endAngle);
    const x4 = cx + innerR * Math.cos(startAngle);
    const y4 = cy + innerR * Math.sin(startAngle);
    return `M ${x1} ${y1} A ${outerR} ${outerR} 0 0 1 ${x2} ${y2} L ${x3} ${y3} A ${innerR} ${innerR} 0 0 0 ${x4} ${y4} Z`;
  }

  const sliceColors = [
    "#ef4444","#f97316","#f59e0b","#eab308","#84cc16",
    "#22c55e","#10b981","#06b6d4","#3b82f6","#6366f1",
    "#a855f7","#ec4899"
  ];

  return (
    <SectionWrapper
      icon="⭕"
      title="Circle of Fifths"
      subtitle="The map of all musical keys and their relationships"
      tip="The Circle of Fifths shows all 12 major keys arranged by how closely related they are. Adjacent keys share 6 of their 7 notes! This is the most useful reference tool in all of music theory."
    >
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {/* SVG Circle */}
        <Card>
          <CardTitle>🗺️ The Circle</CardTitle>
          <p className="text-gray-400 text-xs mb-3">Click any key to see its details. Outer ring = major keys, inner = relative minors.</p>
          <div className="flex justify-center">
            <svg width="400" height="400" viewBox="0 0 400 400" className="w-full max-w-[400px]">
              {/* Outer slices */}
              {items.map((item, i) => {
                const outerPos = getPos(i, 168);
                const isSelected = selected === i;
                return (
                  <g key={i} onClick={() => setSelected(isSelected ? null : i)} className="cursor-pointer">
                    <path
                      d={getSlicePath(i, 110, 180)}
                      fill={isSelected ? sliceColors[i] : sliceColors[i] + "40"}
                      stroke="#1f2937"
                      strokeWidth={2}
                      className="transition-all duration-200 hover:brightness-125"
                    />
                    <text
                      x={outerPos.x}
                      y={outerPos.y}
                      textAnchor="middle"
                      dominantBaseline="central"
                      fill={isSelected ? "#111827" : "#f3f4f6"}
                      fontSize="14"
                      fontWeight="bold"
                    >
                      {item.key}
                    </text>
                  </g>
                );
              })}

              {/* Inner ring (relative minors) */}
              {items.map((item, i) => {
                const innerPos = getPos(i, 78);
                const minorKey = item.minor.replace(" minor", "");
                const isSelected = selected === i;
                return (
                  <g key={`inner-${i}`} onClick={() => setSelected(isSelected ? null : i)} className="cursor-pointer">
                    <path
                      d={getSlicePath(i, 45, 107)}
                      fill={isSelected ? sliceColors[i] + "90" : sliceColors[i] + "20"}
                      stroke="#1f2937"
                      strokeWidth={1.5}
                    />
                    <text
                      x={innerPos.x}
                      y={innerPos.y}
                      textAnchor="middle"
                      dominantBaseline="central"
                      fill={isSelected ? "#1f2937" : "#9ca3af"}
                      fontSize="10"
                      fontWeight="600"
                    >
                      {minorKey}m
                    </text>
                  </g>
                );
              })}

              {/* Center */}
              <circle cx={cx} cy={cy} r={42} fill="#111827" stroke="#374151" strokeWidth={2} />
              <text x={cx} y={cy - 8} textAnchor="middle" fill="#f9fafb" fontSize="11" fontWeight="bold">Circle</text>
              <text x={cx} y={cy + 8} textAnchor="middle" fill="#f9fafb" fontSize="11" fontWeight="bold">of Fifths</text>
            </svg>
          </div>
        </Card>

        {/* Details Panel */}
        <div className="space-y-4">
          {sel ? (
            <>
              <Card>
                <CardTitle>🔑 {sel.key} Major / {sel.minor}</CardTitle>
                <div className="space-y-3 text-sm">
                  <div className="flex gap-4 flex-wrap">
                    <div className="bg-gray-800 rounded-xl px-4 py-3 text-center">
                      <div className="text-2xl font-black text-white">{sel.key}</div>
                      <div className="text-xs text-gray-400">Major</div>
                    </div>
                    <div className="bg-gray-800 rounded-xl px-4 py-3 text-center">
                      <div className="text-2xl font-black text-white">{sel.minor.replace(" minor", "")}m</div>
                      <div className="text-xs text-gray-400">Relative Minor</div>
                    </div>
                    <div className="bg-gray-800 rounded-xl px-4 py-3 text-center">
                      <div className="text-2xl font-black text-amber-400">
                        {sel.sharps > 0 ? `${sel.sharps}♯` : sel.flats > 0 ? `${sel.flats}♭` : "0"}
                      </div>
                      <div className="text-xs text-gray-400">
                        {sel.sharps > 0 ? "Sharps" : sel.flats > 0 ? "Flats" : "No accidentals"}
                      </div>
                    </div>
                  </div>

                  {/* Scale notes */}
                  <div>
                    <div className="flex gap-2 mb-2">
                      <button onClick={() => setMode("major")}
                        className={`px-3 py-1 rounded-lg text-xs font-bold ${mode === "major" ? "bg-amber-500 text-gray-900" : "bg-gray-800 text-gray-400"}`}>
                        Major Scale
                      </button>
                      <button onClick={() => setMode("minor")}
                        className={`px-3 py-1 rounded-lg text-xs font-bold ${mode === "minor" ? "bg-blue-500 text-white" : "bg-gray-800 text-gray-400"}`}>
                        Minor Scale
                      </button>
                    </div>
                    <div className="flex gap-1.5 flex-wrap">
                      {selScale.map((note, i) => (
                        <div key={i} className="w-10 h-10 rounded-lg flex flex-col items-center justify-center text-xs font-black text-gray-900"
                          style={{ backgroundColor: NOTE_COLORS[note] || "#6b7280" }}>
                          <span>{note}</span>
                          <span className="text-xs opacity-60">{i + 1}</span>
                        </div>
                      ))}
                    </div>
                  </div>

                  {/* Neighbors */}
                  <div className="bg-gray-800 rounded-xl p-3">
                    <h4 className="text-xs text-gray-400 mb-2 font-semibold">Adjacent Keys (share 6 of 7 notes):</h4>
                    <div className="flex gap-2">
                      <div className="text-xs">
                        <div className="text-gray-500">← Going left (4th)</div>
                        <div className="text-white font-bold">{CIRCLE_OF_FIFTHS[(selected! + 11) % 12].key} major</div>
                      </div>
                      <div className="w-px bg-gray-700 mx-2" />
                      <div className="text-xs">
                        <div className="text-gray-500">→ Going right (5th)</div>
                        <div className="text-white font-bold">{CIRCLE_OF_FIFTHS[(selected! + 1) % 12].key} major</div>
                      </div>
                    </div>
                  </div>
                </div>
              </Card>
            </>
          ) : (
            <Card>
              <CardTitle>👆 Click a Key</CardTitle>
              <p className="text-gray-400 text-sm">Click any section of the circle to see the key's details, scale notes, and related information.</p>
              <div className="mt-4 space-y-2 text-sm text-gray-300">
                <div className="flex gap-2">
                  <span className="text-amber-400 font-bold">Outer ring:</span>
                  <span>Major keys</span>
                </div>
                <div className="flex gap-2">
                  <span className="text-blue-400 font-bold">Inner ring:</span>
                  <span>Relative minor keys</span>
                </div>
                <div className="flex gap-2">
                  <span className="text-green-400 font-bold">Adjacent:</span>
                  <span>Keys share 6/7 notes — easy to modulate between</span>
                </div>
                <div className="flex gap-2">
                  <span className="text-red-400 font-bold">Opposite:</span>
                  <span>Keys share very few notes — dramatic key change!</span>
                </div>
              </div>
            </Card>
          )}

          {/* Key Signatures reference */}
          <Card>
            <CardTitle>🔑 Key Signatures Quick Reference</CardTitle>
            <div className="overflow-x-auto">
              <table className="w-full text-xs">
                <thead>
                  <tr className="text-gray-400 border-b border-gray-700">
                    <th className="text-left pb-1 pr-2">Key</th>
                    <th className="text-left pb-1 pr-2">Sig.</th>
                    <th className="text-left pb-1">Relative Minor</th>
                  </tr>
                </thead>
                <tbody>
                  {CIRCLE_OF_FIFTHS.map((k, i) => (
                    <tr key={i}
                      onClick={() => setSelected(i)}
                      className={`border-b border-gray-800 cursor-pointer hover:bg-gray-800 transition-colors ${selected === i ? "bg-gray-800" : ""}`}>
                      <td className="py-1 pr-2 font-bold text-white">{k.major}</td>
                      <td className="py-1 pr-2 font-mono text-amber-300">
                        {k.sharps > 0 ? `${k.sharps}♯` : k.flats > 0 ? `${k.flats}♭` : "─"}
                      </td>
                      <td className="py-1 text-gray-400">{k.minor}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </Card>
        </div>
      </div>

      {/* How to use */}
      <Card>
        <CardTitle>🎯 How to Use the Circle of Fifths as a Guitarist</CardTitle>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 text-sm">
          <div className="bg-gray-800 rounded-xl p-4">
            <div className="text-2xl mb-2">🎸</div>
            <h4 className="text-white font-bold mb-2">Find Related Chords</h4>
            <p className="text-gray-400">Your I, IV, and V chords are the key you're in + its two neighbors on the circle. E.g., in G: I=G, IV=C, V=D.</p>
          </div>
          <div className="bg-gray-800 rounded-xl p-4">
            <div className="text-2xl mb-2">🎵</div>
            <h4 className="text-white font-bold mb-2">Transpose Songs</h4>
            <p className="text-gray-400">Moving clockwise = going up a 5th. Move counter-clockwise = down a 5th. Easy transposition!</p>
          </div>
          <div className="bg-gray-800 rounded-xl p-4">
            <div className="text-2xl mb-2">🌙</div>
            <h4 className="text-white font-bold mb-2">Find Your Minor Key</h4>
            <p className="text-gray-400">Every major key has a relative minor with the same notes. Look at the inner ring. A minor = same notes as C major!</p>
          </div>
          <div className="bg-gray-800 rounded-xl p-4">
            <div className="text-2xl mb-2">🔄</div>
            <h4 className="text-white font-bold mb-2">Modulation</h4>
            <p className="text-gray-400">Moving to an adjacent key is a "smooth" key change. Moving across is dramatic. Use this to write interesting songs!</p>
          </div>
        </div>
      </Card>
    </SectionWrapper>
  );
}

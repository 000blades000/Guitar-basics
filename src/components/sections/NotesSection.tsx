import { useState } from "react";
import SectionWrapper, { Card, CardTitle, Badge } from "../SectionWrapper";
import { CHROMATIC_NOTES, NOTES_SHARP, NOTE_COLORS } from "../../data/musicData";

const NAT_NOTES = ["C", "D", "E", "F", "G", "A", "B"];

export default function NotesSection() {
  const [selectedNote, setSelectedNote] = useState<string | null>(null);
  const [quizNote, setQuizNote] = useState<string>(CHROMATIC_NOTES[Math.floor(Math.random() * 12)]);
  const [quizAnswer, setQuizAnswer] = useState<string | null>(null);
  const [quizResult, setQuizResult] = useState<"correct" | "wrong" | null>(null);

  // noteIdx reserved for future use

  function newQuiz() {
    setQuizNote(CHROMATIC_NOTES[Math.floor(Math.random() * 12)]);
    setQuizAnswer(null);
    setQuizResult(null);
  }

  function checkAnswer(answer: string) {
    setQuizAnswer(answer);
    const correct = NOTES_SHARP[NOTES_SHARP.indexOf(answer)] === quizNote.split("/")[0] || answer === quizNote;
    setQuizResult(correct ? "correct" : "wrong");
  }

  return (
    <SectionWrapper
      icon="🎵"
      title="Notes & The Chromatic Scale"
      subtitle="Everything in music starts here — the 12 notes of Western music"
      tip="There are only 12 unique notes in Western music. They repeat up and down the neck in higher/lower octaves. Learning all 12 is the first step to understanding everything else!"
    >
      {/* The 12 Notes Visual */}
      <Card>
        <CardTitle>🎹 The 12 Notes (Chromatic Scale)</CardTitle>
        <p className="text-gray-400 text-sm mb-4">
          Music is made of <strong className="text-white">12 notes</strong>. They loop: after B comes C again, just higher. The distance between any two adjacent notes is called a <strong className="text-white">semitone (half step)</strong>.
        </p>
        <div className="grid grid-cols-6 md:grid-cols-12 gap-2 mb-4">
          {CHROMATIC_NOTES.map((note, i) => {
            const isSharp = note.includes("#") || note.includes("b");
            const baseNote = note.split("/")[0];
            const color = NOTE_COLORS[baseNote] || "#6b7280";
            const isSelected = selectedNote === note;
            return (
              <button
                key={note}
                onClick={() => setSelectedNote(isSelected ? null : note)}
                className={`relative flex flex-col items-center justify-center rounded-xl p-3 font-bold text-sm transition-all duration-150 border-2 ${
                  isSelected
                    ? "scale-110 shadow-lg border-white"
                    : "border-transparent hover:scale-105"
                } ${isSharp ? "bg-gray-800 text-gray-200" : "text-gray-900"}`}
                style={{ backgroundColor: isSelected ? color : isSharp ? undefined : color, borderColor: isSelected ? color : undefined, opacity: isSharp ? 0.8 : 1 }}
              >
                <span className="text-xs font-black">{i + 1}</span>
                <span className={`text-xs ${isSharp ? "leading-tight" : ""}`}>
                  {isSharp ? note.replace("/", "\n") : note}
                </span>
                {isSharp && <Badge color="gray">♯♭</Badge>}
              </button>
            );
          })}
        </div>
        {selectedNote && (
          <div
            className="mt-4 rounded-xl p-4 border"
            style={{ borderColor: NOTE_COLORS[selectedNote.split("/")[0]] + "80", backgroundColor: NOTE_COLORS[selectedNote.split("/")[0]] + "15" }}
          >
            <h4 className="font-bold text-white text-lg mb-2">Note: {selectedNote}</h4>
            <div className="grid grid-cols-2 md:grid-cols-3 gap-3 text-sm text-gray-300">
              <div><span className="text-gray-500">Position:</span> #{CHROMATIC_NOTES.indexOf(selectedNote) + 1} of 12</div>
              <div><span className="text-gray-500">Type:</span> {selectedNote.includes("#") ? "Sharp / Flat (black key)" : "Natural (white key)"}</div>
              <div><span className="text-gray-500">Next note:</span> {CHROMATIC_NOTES[(CHROMATIC_NOTES.indexOf(selectedNote) + 1) % 12]}</div>
            </div>
          </div>
        )}
      </Card>

      {/* Natural vs Sharp/Flat */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <Card>
          <CardTitle>🔵 Natural Notes (A–G)</CardTitle>
          <p className="text-gray-400 text-sm mb-4">The 7 natural notes form the musical alphabet. They repeat forever.</p>
          <div className="flex gap-2 flex-wrap">
            {NAT_NOTES.map(n => (
              <div key={n} className="w-12 h-14 rounded-lg flex items-center justify-center font-bold text-gray-900 text-lg shadow"
                style={{ backgroundColor: NOTE_COLORS[n] }}>
                {n}
              </div>
            ))}
          </div>
          <p className="text-xs text-gray-500 mt-3">→ These are the white keys on a piano</p>
        </Card>

        <Card>
          <CardTitle>⚫ Sharps & Flats</CardTitle>
          <p className="text-gray-400 text-sm mb-3">
            A <strong className="text-white">sharp (♯)</strong> raises a note by 1 semitone. A <strong className="text-white">flat (♭)</strong> lowers it by 1 semitone. C# and Db are the <em>same pitch</em> — called an <strong className="text-white">enharmonic equivalent</strong>.
          </p>
          <div className="space-y-2">
            {["C#/Db","D#/Eb","F#/Gb","G#/Ab","A#/Bb"].map(n => {
              const parts = n.split("/");
              return (
                <div key={n} className="flex items-center gap-3 text-sm">
                  <div className="w-2 h-2 rounded-full" style={{ backgroundColor: NOTE_COLORS[parts[0]] }} />
                  <span className="text-white font-semibold">{parts[0]}</span>
                  <span className="text-gray-500">=</span>
                  <span className="text-white font-semibold">{parts[1]}</span>
                  <span className="text-gray-500 text-xs">(same pitch, different name)</span>
                </div>
              );
            })}
          </div>
          <p className="text-xs text-gray-500 mt-3">→ These are the black keys on a piano</p>
        </Card>
      </div>

      {/* Half Steps vs Whole Steps */}
      <Card>
        <CardTitle>📏 Half Steps vs Whole Steps</CardTitle>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div>
            <div className="bg-red-500/10 border border-red-500/30 rounded-xl p-4 mb-3">
              <h4 className="text-red-300 font-bold mb-1">Half Step (Semitone) = 1 fret</h4>
              <p className="text-gray-400 text-sm">Moving to the very next note. E → F, B → C (no sharps between), or C → C#.</p>
              <div className="flex items-center gap-1 mt-2 font-mono text-sm">
                {["C","C#"].map((n, i) => (
                  <span key={i} className={`px-2 py-1 rounded ${i === 0 ? "bg-red-500 text-white" : "bg-red-400 text-white"}`}>{n}</span>
                ))}
                <span className="text-gray-500 ml-1">= 1 semitone</span>
              </div>
            </div>
            <div className="bg-green-500/10 border border-green-500/30 rounded-xl p-4">
              <h4 className="text-green-300 font-bold mb-1">Whole Step (Tone) = 2 frets</h4>
              <p className="text-gray-400 text-sm">Skipping one note. C → D, G → A.</p>
              <div className="flex items-center gap-1 mt-2 font-mono text-sm">
                {["C","C#","D"].map((n, i) => (
                  <span key={i} className={`px-2 py-1 rounded ${i === 0 || i === 2 ? "bg-green-500 text-white" : "bg-gray-700 text-gray-400"}`}>{n}</span>
                ))}
                <span className="text-gray-500 ml-1">= 1 whole step</span>
              </div>
            </div>
          </div>
          <div>
            <h4 className="text-white font-semibold mb-3">🎸 On the Guitar Fretboard</h4>
            <div className="bg-gray-800 rounded-xl p-4 text-sm text-gray-300 space-y-3">
              <div className="flex items-start gap-2">
                <span className="text-amber-400 font-bold shrink-0">Rule 1:</span>
                <span>Each fret = 1 <strong className="text-white">half step</strong> (semitone)</span>
              </div>
              <div className="flex items-start gap-2">
                <span className="text-amber-400 font-bold shrink-0">Rule 2:</span>
                <span>2 frets = 1 <strong className="text-white">whole step</strong></span>
              </div>
              <div className="flex items-start gap-2">
                <span className="text-amber-400 font-bold shrink-0">Rule 3:</span>
                <span>12 frets = 1 <strong className="text-white">octave</strong> (same note, higher pitch)</span>
              </div>
              <div className="flex items-start gap-2">
                <span className="text-amber-400 font-bold shrink-0">Rule 4:</span>
                <span>Only <strong className="text-white">E→F</strong> and <strong className="text-white">B→C</strong> are naturally a half step — remember this!</span>
              </div>
            </div>
          </div>
        </div>
      </Card>

      {/* Quiz */}
      <Card>
        <CardTitle>🧠 Quick Quiz — Name That Note!</CardTitle>
        <p className="text-gray-400 text-sm mb-4">Position #{CHROMATIC_NOTES.indexOf(quizNote) + 1} in the chromatic scale — what note is this?</p>
        <div
          className="text-5xl font-black text-center py-8 rounded-xl mb-4"
          style={{ backgroundColor: NOTE_COLORS[quizNote.split("/")[0]] + "20", color: NOTE_COLORS[quizNote.split("/")[0]] }}
        >
          #{CHROMATIC_NOTES.indexOf(quizNote) + 1}
        </div>
        <div className="grid grid-cols-4 md:grid-cols-6 gap-2 mb-4">
          {CHROMATIC_NOTES.map(n => (
            <button
              key={n}
              onClick={() => checkAnswer(n)}
              disabled={quizResult !== null}
              className={`px-2 py-2 rounded-lg font-bold text-sm transition-all ${
                quizAnswer === n
                  ? quizResult === "correct"
                    ? "bg-green-500 text-white"
                    : "bg-red-500 text-white"
                  : n === quizNote && quizResult === "wrong"
                  ? "bg-green-500 text-white ring-2 ring-green-400"
                  : "bg-gray-800 hover:bg-gray-700 text-gray-300"
              }`}
            >
              {n.split("/")[0]}
            </button>
          ))}
        </div>
        {quizResult && (
          <div className={`rounded-xl p-3 text-center mb-4 ${quizResult === "correct" ? "bg-green-500/20 text-green-300" : "bg-red-500/20 text-red-300"}`}>
            {quizResult === "correct" ? "✅ Correct! Great job!" : `❌ Not quite — the answer was ${quizNote}`}
          </div>
        )}
        <button onClick={newQuiz} className="w-full py-2 bg-amber-500 hover:bg-amber-400 text-gray-900 font-bold rounded-xl transition-colors">
          Next Question →
        </button>
      </Card>

      {/* Memory Tip */}
      <Card>
        <CardTitle>🧠 How to Remember the Notes</CardTitle>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 text-sm">
          <div className="bg-gray-800 rounded-xl p-4">
            <h4 className="text-amber-400 font-bold mb-2">Natural Notes</h4>
            <p className="text-gray-300">Just the alphabet: <strong className="text-white">A B C D E F G</strong>, then repeats. Guitar uses C as "home" in theory.</p>
          </div>
          <div className="bg-gray-800 rounded-xl p-4">
            <h4 className="text-amber-400 font-bold mb-2">No Sharp Between</h4>
            <p className="text-gray-300"><strong className="text-white">E → F</strong> and <strong className="text-white">B → C</strong> are always a half step — no sharp/flat between them.</p>
          </div>
          <div className="bg-gray-800 rounded-xl p-4">
            <h4 className="text-amber-400 font-bold mb-2">Open Strings (Standard)</h4>
            <p className="text-gray-300">Low to high: <strong className="text-white">E A D G B E</strong>. Memorize this — it's your guitar's DNA!</p>
          </div>
        </div>
      </Card>
    </SectionWrapper>
  );
}

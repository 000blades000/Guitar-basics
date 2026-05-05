import { useState } from "react";
import SectionWrapper, { Card, CardTitle, Badge } from "../SectionWrapper";

const BACKING_TRACK_CATEGORIES = [
  {
    genre: "Blues",
    icon: "🎵",
    color: "#3b82f6",
    tracks: [
      { key: "A", feel: "Slow Blues", scale: "A Minor Pentatonic / A Blues", bpm: 60, desc: "Classic 12-bar blues in A — the ultimate beginner blues track", yt: "12 bar blues A" },
      { key: "E", feel: "Electric Blues", scale: "E Minor Pentatonic / E Blues", bpm: 80, desc: "Hendrix-style E blues. Great for bending and vibrato practice", yt: "electric blues E backing" },
      { key: "G", feel: "Blues Shuffle", scale: "G Pentatonic Minor", bpm: 90, desc: "Shuffle feel in G — classic BB King territory", yt: "blues shuffle G backing track" },
    ],
  },
  {
    genre: "Rock",
    icon: "🎸",
    color: "#ef4444",
    tracks: [
      { key: "E minor", feel: "Hard Rock", scale: "E Natural Minor / E Pentatonic", bpm: 120, desc: "Driving hard rock riff in E minor — think AC/DC, Sabbath", yt: "E minor hard rock backing track" },
      { key: "A minor", feel: "Classic Rock", scale: "A Minor Pentatonic", bpm: 110, desc: "80s style rock in A minor — great for classic rock solos", yt: "A minor classic rock backing track" },
      { key: "D", feel: "Power Rock", scale: "D Major / D Mixolydian", bpm: 130, desc: "Power-driven rock in D major — use major pentatonic or Mixolydian", yt: "D major rock backing track" },
    ],
  },
  {
    genre: "Jazz",
    icon: "🎷",
    color: "#a855f7",
    tracks: [
      { key: "Cm7", feel: "Minor Jazz", scale: "C Dorian / C Minor Pentatonic", bpm: 80, desc: "Smooth minor jazz — use Dorian mode for that sophisticated jazzy vibe", yt: "C minor jazz backing track" },
      { key: "G7", feel: "Jazz Blues", scale: "G Mixolydian / G Blues", bpm: 70, desc: "Jazz blues changes — mix pentatonic with Mixolydian and bebop ideas", yt: "G7 jazz blues backing track" },
    ],
  },
  {
    genre: "Metal",
    icon: "🤘",
    color: "#6b7280",
    tracks: [
      { key: "E minor", feel: "Thrash Metal", scale: "E Natural Minor / E Phrygian", bpm: 160, desc: "Fast and heavy in E minor — try E Phrygian for that dark metal vibe", yt: "E minor thrash metal backing track" },
      { key: "B minor", feel: "Power Metal", scale: "B Minor / B Harmonic Minor", bpm: 140, desc: "Melodic metal in B minor — harmonic minor gives an epic neo-classical sound", yt: "B minor power metal backing track" },
    ],
  },
  {
    genre: "Funk",
    icon: "🕺",
    color: "#f97316",
    tracks: [
      { key: "A minor", feel: "Funk Groove", scale: "A Dorian / A Minor Pentatonic", bpm: 95, desc: "Funky A minor groove — use Dorian mode and focus on rhythmic playing", yt: "A minor funk backing track" },
    ],
  },
];

const IMPROV_TIPS = [
  {
    title: "Start with Root Notes",
    icon: "🏠",
    desc: "Begin and end your phrases on the root note. It anchors you to the key and makes everything sound intentional.",
  },
  {
    title: "Target Chord Tones",
    icon: "🎯",
    desc: "When a chord changes, land on a note from that chord (1st, 3rd, or 5th). This is what separates 'noodling' from real solos.",
  },
  {
    title: "Silence Is Golden",
    icon: "🤫",
    desc: "Leave space! Great soloists don't fill every moment. A well-placed pause is as powerful as a fast run.",
  },
  {
    title: "Sing What You Play",
    icon: "🎤",
    desc: "Hum the note before you play it. If you can sing a melody, you can play it. This is how you get away from 'random scale running'.",
  },
  {
    title: "Learn 3 Licks, Play Them Everywhere",
    icon: "🔁",
    desc: "Don't learn 100 licks badly. Learn 3 great licks perfectly, then use them in different keys, rhythms, and positions.",
  },
  {
    title: "Listen to the Drummer",
    icon: "🥁",
    desc: "Rhythm is 80% of good improvisation. Lock in with the kick and snare. Play rhythmically interesting lines, not just fast ones.",
  },
  {
    title: "Use Bends and Vibrato",
    icon: "〰️",
    desc: "Bending a note is more expressive than playing 10 notes. Master the half-step and whole-step bend. Add vibrato to sustaining notes.",
  },
  {
    title: "Think in Phrases",
    icon: "💬",
    desc: "Think of solos like sentences. Play a phrase (question), leave space, answer it. Most great licks are 2–4 bars long.",
  },
];

const SCALE_TO_KEY_MAP = [
  { key: "A minor backing", scales: ["A Minor Pentatonic", "A Blues Scale", "A Natural Minor", "A Dorian (funky minor)"], avoid: "A Major (too bright)" },
  { key: "E minor backing", scales: ["E Minor Pentatonic", "E Blues", "E Natural Minor", "E Phrygian (dark/metal)"], avoid: "E Major (clashes)" },
  { key: "G major backing", scales: ["G Major Pentatonic", "G Mixolydian (if dominant 7)", "G Major Scale"], avoid: "G Minor Pentatonic (sounds off)" },
  { key: "A major/blues", scales: ["A Minor Pentatonic (works over blues!)", "A Major Pentatonic", "A Blues Scale"], avoid: "A Natural Minor (some notes clash)" },
  { key: "D major", scales: ["D Major Pentatonic", "D Mixolydian", "D Major Scale"], avoid: "" },
  { key: "C major", scales: ["C Major Pentatonic", "C Ionian (major scale)", "A Minor Pentatonic (relative)"], avoid: "" },
];

const PRACTICE_ROUTINE = [
  { phase: "Warm-Up", time: "5 min", desc: "Stretch fingers. Slow chromatic exercises. Hammer-ons and pull-offs slowly." },
  { phase: "Scales", time: "10 min", desc: "Run the minor pentatonic (Box 1) up and down. Then try box 2. Use a metronome starting at 60 BPM." },
  { phase: "Technique", time: "10 min", desc: "Focus on ONE technique: bending, vibrato, slides, legato. Do it cleanly 20 times." },
  { phase: "Backing Track", time: "15 min", desc: "Put on a backing track. Improvise with ONLY the root note for 1 min. Then add scale notes slowly." },
  { phase: "Learn a Lick", time: "10 min", desc: "Learn one short lick (2-4 bars) from a song you love. Learn it slowly, then up to speed." },
  { phase: "Free Play", time: "5 min", desc: "Put the theory away. Just play! Let your ear guide you. Have fun." },
];

export default function BackingTrackSection() {
  const [activeGenre, setActiveGenre] = useState(0);


  function searchYoutube(query: string) {
    const url = `https://www.youtube.com/results?search_query=${encodeURIComponent(query + " backing track guitar")}`;
    window.open(url, "_blank");
  }

  return (
    <SectionWrapper
      icon="🎙️"
      title="Playing Over Backing Tracks"
      subtitle="Putting it all together — from theory to real music"
      tip="Backing tracks are the best way to practice improvisation. They give you a real musical context to play over. Start with a slow blues track in A minor — it's forgiving, fun, and you'll sound good almost immediately!"
    >
      {/* The Big Picture */}
      <Card>
        <CardTitle>🗺️ The Big Picture — How Theory Becomes Music</CardTitle>
        <div className="grid grid-cols-1 md:grid-cols-4 gap-4 text-sm">
          {[
            { step: "1", icon: "🔑", title: "Find the Key", desc: "Listen to the backing track. What key is it in? (Usually stated in the title, e.g. 'A minor blues')" },
            { step: "2", icon: "🎵", title: "Choose a Scale", desc: "Pick a scale that fits: blues → pentatonic/blues scale. Rock → minor pentatonic. Jazz → modes." },
            { step: "3", icon: "📦", title: "Find a Position", desc: "Locate that scale on the fretboard (Box 1 = start). Know your root notes on E and A strings." },
            { step: "4", icon: "🎭", title: "Express Yourself", desc: "Use bends, vibrato, dynamics, space. Make it musical! Theory is just a map — you drive the car." },
          ].map(s => (
            <div key={s.step} className="bg-gray-800 rounded-xl p-4 text-center">
              <div className="text-3xl mb-2">{s.icon}</div>
              <div className="text-amber-400 font-black text-sm mb-1">Step {s.step}: {s.title}</div>
              <p className="text-gray-400 text-xs">{s.desc}</p>
            </div>
          ))}
        </div>
      </Card>

      {/* Scale to Key Map */}
      <Card>
        <CardTitle>🔑 What Scale to Play Over What Key</CardTitle>
        <div className="space-y-3">
          {SCALE_TO_KEY_MAP.map((item, i) => (
            <div key={i} className="bg-gray-800 rounded-xl p-4">
              <div className="flex flex-wrap items-start gap-3">
                <div className="font-bold text-white text-sm w-36 shrink-0">🎵 {item.key}:</div>
                <div className="flex-1">
                  <div className="flex flex-wrap gap-2 mb-2">
                    {item.scales.map(s => (
                      <Badge key={s} color="green">{s}</Badge>
                    ))}
                  </div>
                  {item.avoid && (
                    <div className="text-xs text-red-400">⚠️ Avoid: {item.avoid}</div>
                  )}
                </div>
              </div>
            </div>
          ))}
        </div>
        <div className="mt-4 bg-amber-500/10 border border-amber-500/20 rounded-xl p-4 text-sm">
          <p className="text-amber-200">🎸 <strong>The Golden Rule:</strong> The minor pentatonic works over almost any minor key backing track. When in doubt, use it — it almost always sounds good!</p>
        </div>
      </Card>

      {/* Backing Track Finder */}
      <Card>
        <CardTitle>🎧 Find Backing Tracks by Genre</CardTitle>
        <p className="text-gray-400 text-sm mb-4">Click any track to search for it on YouTube. These are all great for beginners!</p>

        {/* Genre tabs */}
        <div className="flex gap-2 flex-wrap mb-4">
          {BACKING_TRACK_CATEGORIES.map((cat, i) => (
            <button key={i} onClick={() => setActiveGenre(i)}
              className={`px-3 py-1.5 rounded-xl text-sm font-bold transition-all ${activeGenre === i ? "text-gray-900" : "bg-gray-800 text-gray-300 hover:bg-gray-700"}`}
              style={activeGenre === i ? { backgroundColor: BACKING_TRACK_CATEGORIES[i].color } : {}}>
              {cat.icon} {cat.genre}
            </button>
          ))}
        </div>

        <div className="space-y-3">
          {BACKING_TRACK_CATEGORIES[activeGenre].tracks.map((track, i) => (
            <div key={i} className="bg-gray-800 rounded-xl p-4 flex flex-col sm:flex-row sm:items-center gap-3">
              <div className="flex-1">
                <div className="flex items-center gap-2 mb-1 flex-wrap">
                  <span className="font-bold text-white">{track.key} — {track.feel}</span>
                  <Badge color="amber">{track.bpm} BPM</Badge>
                </div>
                <p className="text-gray-400 text-xs mb-1">{track.desc}</p>
                <div className="text-xs text-green-300">🎵 Scale: {track.scale}</div>
              </div>
              <button
                onClick={() => searchYoutube(track.yt)}
                className="px-4 py-2 rounded-xl font-bold text-xs text-gray-900 transition-all hover:brightness-110 shrink-0"
                style={{ backgroundColor: BACKING_TRACK_CATEGORIES[activeGenre].color }}
              >
                ▶ Find on YouTube
              </button>
            </div>
          ))}
        </div>
      </Card>

      {/* Improv Tips */}
      <Card>
        <CardTitle>🎯 Improvisation Tips — Sound Like a Pro</CardTitle>
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-3">
          {IMPROV_TIPS.map((tip, i) => (
            <div key={i} className="bg-gray-800 rounded-xl p-4">
              <div className="text-2xl mb-2">{tip.icon}</div>
              <h4 className="text-white font-bold text-sm mb-1">{tip.title}</h4>
              <p className="text-gray-400 text-xs">{tip.desc}</p>
            </div>
          ))}
        </div>
      </Card>

      {/* Common Mistakes */}
      <Card>
        <CardTitle>⚠️ Common Beginner Mistakes (and How to Fix Them)</CardTitle>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-sm">
          {[
            {
              mistake: "Playing every note as fast as possible",
              fix: "Slow down. Great soloists use speed selectively. Try playing 4 notes per bar, slowly and expressively.",
            },
            {
              mistake: "Running up and down the scale mindlessly",
              fix: "Think melodically. Play a musical phrase. Sing it in your head first, then play it.",
            },
            {
              mistake: "Never leaving Box 1",
              fix: "Great starting point, but explore! Learn Box 2 and 3. Connect patterns across the neck.",
            },
            {
              mistake: "Ignoring the rhythm section",
              fix: "Lock in with the drums and bass. Your timing is more important than your note choice!",
            },
            {
              mistake: "Playing over chord changes without targeting chord tones",
              fix: "When the chord changes to IV, play the 3rd of that chord. This makes solos sound 'in'.",
            },
            {
              mistake: "Practicing too fast, too soon",
              fix: "Learn everything slowly first. Speed comes from accuracy. Slow practice = fast learning.",
            },
          ].map((item, i) => (
            <div key={i} className="bg-gray-800 rounded-xl p-4">
              <div className="flex items-start gap-2 mb-2">
                <span className="text-red-400 text-sm">❌</span>
                <span className="text-red-300 font-semibold text-xs">{item.mistake}</span>
              </div>
              <div className="flex items-start gap-2">
                <span className="text-green-400 text-sm">✅</span>
                <span className="text-gray-300 text-xs">{item.fix}</span>
              </div>
            </div>
          ))}
        </div>
      </Card>

      {/* Daily Practice Routine */}
      <Card>
        <CardTitle>📅 Recommended Daily Practice Routine (45–55 min)</CardTitle>
        <p className="text-gray-400 text-sm mb-4">Consistency beats marathon sessions. Even 30 minutes daily will transform your playing in weeks!</p>
        <div className="space-y-2">
          {PRACTICE_ROUTINE.map((item, i) => (
            <div key={i} className="flex gap-4 bg-gray-800 rounded-xl p-4 items-start">
              <div className="w-8 h-8 rounded-full bg-amber-500 flex items-center justify-center font-black text-gray-900 text-sm shrink-0">
                {i + 1}
              </div>
              <div className="flex-1">
                <div className="flex items-center gap-2 mb-1">
                  <span className="font-bold text-white">{item.phase}</span>
                  <Badge color="amber">{item.time}</Badge>
                </div>
                <p className="text-gray-400 text-xs">{item.desc}</p>
              </div>
            </div>
          ))}
        </div>
      </Card>

      {/* Song Ideas by level */}
      <Card>
        <CardTitle>🎓 Songs to Learn by Level</CardTitle>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 text-xs">
          <div>
            <div className="text-green-400 font-bold text-sm mb-3">🟢 Beginner</div>
            <div className="space-y-2">
              {[
                { song: "Smoke on the Water", why: "Simple pentatonic riff" },
                { song: "Back in Black (riff)", why: "Power chords + minor pent" },
                { song: "Sunshine of Your Love", why: "Classic blues-rock lick" },
                { song: "Day Tripper", why: "Simple major scale riff" },
                { song: "Come As You Are", why: "Great intro riff" },
              ].map(s => (
                <div key={s.song} className="bg-gray-800 rounded-lg p-2">
                  <div className="font-semibold text-white">{s.song}</div>
                  <div className="text-gray-500">{s.why}</div>
                </div>
              ))}
            </div>
          </div>
          <div>
            <div className="text-amber-400 font-bold text-sm mb-3">🟡 Intermediate</div>
            <div className="space-y-2">
              {[
                { song: "Still Got the Blues (Gary Moore)", why: "Amazing minor pentatonic soloing" },
                { song: "Pride and Joy (SRV)", why: "E blues mastery" },
                { song: "La Grange (ZZ Top)", why: "A blues rock legend" },
                { song: "Paranoid (Sabbath)", why: "E natural minor riffing" },
                { song: "Comfortably Numb (solo 1)", why: "B minor scale mastery" },
              ].map(s => (
                <div key={s.song} className="bg-gray-800 rounded-lg p-2">
                  <div className="font-semibold text-white">{s.song}</div>
                  <div className="text-gray-500">{s.why}</div>
                </div>
              ))}
            </div>
          </div>
          <div>
            <div className="text-red-400 font-bold text-sm mb-3">🔴 Advanced</div>
            <div className="space-y-2">
              {[
                { song: "Little Wing (Hendrix)", why: "Chord melodies + pentatonic" },
                { song: "Eruption (Van Halen)", why: "Technique showcase" },
                { song: "Cliffs of Dover (Johnson)", why: "E major, complex runs" },
                { song: "Comfortably Numb (solo 2)", why: "Extended pentatonic improvisation" },
                { song: "Stairway to Heaven (solo)", why: "A minor — iconic" },
              ].map(s => (
                <div key={s.song} className="bg-gray-800 rounded-lg p-2">
                  <div className="font-semibold text-white">{s.song}</div>
                  <div className="text-gray-500">{s.why}</div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </Card>

      {/* Final Motivation */}
      <Card>
        <div className="text-center py-6">
          <div className="text-6xl mb-4">🎸</div>
          <h3 className="text-2xl font-black text-white mb-3">You Have Everything You Need!</h3>
          <p className="text-gray-400 max-w-2xl mx-auto text-sm mb-4">
            You've learned the notes, intervals, scales, chords, the CAGED system, modes, and how to apply them over backing tracks.
            Music theory is not about rules — it's about having a <strong className="text-white">vocabulary</strong> to express yourself.
            Now go make some noise. 🔥
          </p>
          <div className="flex flex-wrap justify-center gap-3">
            <div className="bg-amber-500/20 border border-amber-500/30 rounded-xl px-4 py-2 text-amber-200 text-sm">
              🎯 Practice daily, even 15 minutes
            </div>
            <div className="bg-green-500/20 border border-green-500/30 rounded-xl px-4 py-2 text-green-200 text-sm">
              🎵 Play along with music you love
            </div>
            <div className="bg-blue-500/20 border border-blue-500/30 rounded-xl px-4 py-2 text-blue-200 text-sm">
              👂 Train your ear — listen actively
            </div>
            <div className="bg-purple-500/20 border border-purple-500/30 rounded-xl px-4 py-2 text-purple-200 text-sm">
              🤝 Jam with other musicians!
            </div>
          </div>
        </div>
      </Card>
    </SectionWrapper>
  );
}

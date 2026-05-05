import { Section } from "../App";

const navItems: { id: Section; label: string; icon: string; desc: string }[] = [
  { id: "notes", label: "Notes & Chromatic Scale", icon: "🎵", desc: "The musical alphabet" },
  { id: "intervals", label: "Intervals", icon: "↔️", desc: "Distance between notes" },
  { id: "major-scale", label: "Major Scale", icon: "☀️", desc: "Happy & bright" },
  { id: "minor-scale", label: "Minor Scale", icon: "🌙", desc: "Dark & emotional" },
  { id: "pentatonic", label: "Pentatonic & Blues", icon: "🎸", desc: "The guitarist's best friend" },
  { id: "chords", label: "Chords & Harmony", icon: "🎹", desc: "Triads, 7ths & more" },
  { id: "caged", label: "CAGED System", icon: "🗝️", desc: "Navigate the fretboard" },
  { id: "fretboard", label: "Fretboard Explorer", icon: "🎯", desc: "Interactive fretboard" },
  { id: "circle", label: "Circle of Fifths", icon: "⭕", desc: "Keys & relationships" },
  { id: "modes", label: "Modes", icon: "🌈", desc: "Beyond major & minor" },
  { id: "backing", label: "Playing Over Tracks", icon: "🎙️", desc: "Putting it all together" },
];

interface Props {
  activeSection: Section;
  setActiveSection: (s: Section) => void;
}

export default function Sidebar({ activeSection, setActiveSection }: Props) {
  return (
    <aside className="fixed left-0 top-0 h-screen w-64 bg-gray-900 border-r border-gray-800 flex flex-col z-50 overflow-y-auto">
      <div className="p-5 border-b border-gray-800">
        <div className="flex items-center gap-3">
          <span className="text-3xl">🎸</span>
          <div>
            <h1 className="font-bold text-white text-sm leading-tight">Guitar Music Theory</h1>
            <p className="text-xs text-gray-400">Interactive Learning</p>
          </div>
        </div>
        <div className="mt-3 bg-amber-500/10 border border-amber-500/30 rounded-lg p-2">
          <p className="text-xs text-amber-300">🌟 Beginner Friendly — Work top to bottom!</p>
        </div>
      </div>
      <nav className="flex-1 p-3 space-y-1">
        {navItems.map((item, i) => (
          <button
            key={item.id}
            onClick={() => setActiveSection(item.id)}
            className={`w-full text-left px-3 py-2.5 rounded-lg transition-all duration-150 group ${
              activeSection === item.id
                ? "bg-amber-500 text-gray-900"
                : "hover:bg-gray-800 text-gray-300 hover:text-white"
            }`}
          >
            <div className="flex items-center gap-2">
              <span className="text-sm">{item.icon}</span>
              <div className="flex-1 min-w-0">
                <div className="flex items-center gap-1.5">
                  <span className={`text-xs font-bold ${activeSection === item.id ? "text-gray-800" : "text-gray-500"}`}>
                    {String(i + 1).padStart(2, "0")}
                  </span>
                  <span className="text-xs font-semibold truncate">{item.label}</span>
                </div>
                <p className={`text-xs truncate mt-0.5 ${activeSection === item.id ? "text-gray-700" : "text-gray-500"}`}>
                  {item.desc}
                </p>
              </div>
            </div>
          </button>
        ))}
      </nav>
      <div className="p-4 border-t border-gray-800">
        <p className="text-xs text-gray-500 text-center">Practice daily — even 15 mins! 🔥</p>
      </div>
    </aside>
  );
}

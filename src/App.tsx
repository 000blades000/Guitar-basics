import { useState } from "react";
import Sidebar from "./components/Sidebar";
import NotesSection from "./components/sections/NotesSection";
import IntervalsSection from "./components/sections/IntervalsSection";
import MajorScaleSection from "./components/sections/MajorScaleSection";
import MinorScaleSection from "./components/sections/MinorScaleSection";
import PentatonicSection from "./components/sections/PentatonicSection";
import ChordsSection from "./components/sections/ChordsSection";
import FretboardSection from "./components/sections/FretboardSection";
import CircleOfFifthsSection from "./components/sections/CircleOfFifthsSection";
import ModesSection from "./components/sections/ModesSection";
import BackingTrackSection from "./components/sections/BackingTrackSection";
import CAGEDSection from "./components/sections/CAGEDSection";

export type Section =
  | "notes"
  | "intervals"
  | "major-scale"
  | "minor-scale"
  | "pentatonic"
  | "chords"
  | "fretboard"
  | "circle"
  | "modes"
  | "caged"
  | "backing";

export default function App() {
  const [activeSection, setActiveSection] = useState<Section>("notes");

  const renderSection = () => {
    switch (activeSection) {
      case "notes": return <NotesSection />;
      case "intervals": return <IntervalsSection />;
      case "major-scale": return <MajorScaleSection />;
      case "minor-scale": return <MinorScaleSection />;
      case "pentatonic": return <PentatonicSection />;
      case "chords": return <ChordsSection />;
      case "fretboard": return <FretboardSection />;
      case "circle": return <CircleOfFifthsSection />;
      case "modes": return <ModesSection />;
      case "caged": return <CAGEDSection />;
      case "backing": return <BackingTrackSection />;
      default: return <NotesSection />;
    }
  };

  return (
    <div className="flex min-h-screen bg-gray-950 text-gray-100">
      <Sidebar activeSection={activeSection} setActiveSection={setActiveSection} />
      <main className="flex-1 ml-64 p-8 overflow-y-auto">
        {renderSection()}
      </main>
    </div>
  );
}

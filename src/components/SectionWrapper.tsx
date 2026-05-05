import { ReactNode } from "react";

interface Props {
  title: string;
  subtitle: string;
  icon: string;
  children: ReactNode;
  tip?: string;
}

export default function SectionWrapper({ title, subtitle, icon, children, tip }: Props) {
  return (
    <div className="max-w-5xl mx-auto">
      <div className="mb-8">
        <div className="flex items-center gap-3 mb-2">
          <span className="text-4xl">{icon}</span>
          <div>
            <h2 className="text-3xl font-bold text-white">{title}</h2>
            <p className="text-gray-400 text-sm mt-1">{subtitle}</p>
          </div>
        </div>
        {tip && (
          <div className="mt-4 bg-amber-500/10 border border-amber-500/20 rounded-xl p-4 flex gap-3">
            <span className="text-amber-400 text-xl shrink-0">💡</span>
            <p className="text-amber-200 text-sm">{tip}</p>
          </div>
        )}
      </div>
      <div className="space-y-6">{children}</div>
    </div>
  );
}

export function Card({ children, className = "" }: { children: ReactNode; className?: string }) {
  return (
    <div className={`bg-gray-900 border border-gray-800 rounded-2xl p-6 ${className}`}>
      {children}
    </div>
  );
}

export function CardTitle({ children }: { children: ReactNode }) {
  return <h3 className="text-lg font-bold text-white mb-4 flex items-center gap-2">{children}</h3>;
}

export function Badge({ children, color = "gray" }: { children: ReactNode; color?: string }) {
  const colors: Record<string, string> = {
    gray:   "bg-gray-800 text-gray-300",
    amber:  "bg-amber-500/20 text-amber-300 border border-amber-500/30",
    green:  "bg-green-500/20 text-green-300 border border-green-500/30",
    blue:   "bg-blue-500/20 text-blue-300 border border-blue-500/30",
    red:    "bg-red-500/20 text-red-300 border border-red-500/30",
    purple: "bg-purple-500/20 text-purple-300 border border-purple-500/30",
  };
  return (
    <span className={`inline-block px-2 py-0.5 rounded-md text-xs font-semibold ${colors[color] || colors.gray}`}>
      {children}
    </span>
  );
}

"use client";

import type { Tone } from "../types";

const tones: { value: Tone; label: string; icon: string; desc: string }[] = [
  { value: "professional", label: "Professional", icon: "👔", desc: "Formal, authoritative, business-ready" },
  { value: "casual", label: "Casual", icon: "😊", desc: "Friendly, conversational, approachable" },
  { value: "persuasive", label: "Persuasive", icon: "🎯", desc: "Compelling, action-oriented, conversion-focused" },
  { value: "humorous", label: "Humorous", icon: "😄", desc: "Witty, entertaining, memorable" },
  { value: "technical", label: "Technical", icon: "⚙️", desc: "Precise, data-driven, expert-level" },
];

interface ToneSelectorProps {
  value: Tone;
  onChange: (tone: Tone) => void;
}

export default function ToneSelector({ value, onChange }: ToneSelectorProps) {
  return (
    <div>
      <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">Tone</label>
      <div className="grid grid-cols-5 gap-2">
        {tones.map((t) => (
          <button
            key={t.value}
            onClick={() => onChange(t.value)}
            className={`flex flex-col items-center gap-1 p-3 rounded-xl border-2 transition-all ${
              value === t.value
                ? "border-indigo-500 bg-indigo-50 dark:bg-indigo-900/30 shadow-md"
                : "border-gray-200 dark:border-gray-700 hover:border-gray-300 dark:hover:border-gray-600"
            }`}
          >
            <span className="text-xl">{t.icon}</span>
            <span className="text-xs font-medium text-gray-700 dark:text-gray-300">{t.label}</span>
          </button>
        ))}
      </div>
      <p className="mt-2 text-xs text-gray-500 dark:text-gray-400">
        {tones.find((t) => t.value === value)?.desc}
      </p>
    </div>
  );
}

"use client";

import { useState } from "react";
import { Sparkles, Mail } from "lucide-react";
import type { EmailFormData, Tone, EmailType, GeneratedContent } from "../types";
import ToneSelector from "./ToneSelector";
import OutputPreview from "./OutputPreview";
import { generateEmailContent, buildContent } from "../lib/simulateContent";
import { saveContent } from "../lib/storage";

const emailTypes: { value: EmailType; label: string; icon: string }[] = [
  { value: "cold-outreach", label: "Cold Outreach", icon: "🧊" },
  { value: "follow-up", label: "Follow-up", icon: "🔄" },
  { value: "newsletter", label: "Newsletter", icon: "📰" },
  { value: "promo", label: "Promotional", icon: "🚀" },
];

export default function EmailGenerator() {
  const [form, setForm] = useState<EmailFormData>({
    subject: "",
    topic: "",
    tone: "professional",
    emailType: "cold-outreach",
    cta: "Book a call",
  });
  const [output, setOutput] = useState<string | null>(null);
  const [generating, setGenerating] = useState(false);

  const generate = () => {
    if (!form.topic.trim()) return;
    setGenerating(true);
    setTimeout(() => {
      const content = generateEmailContent(form.topic, form.tone, form.emailType, form.cta);
      setOutput(content);
      const item = buildContent("email", form.subject || `${form.emailType} email`, content, form.tone, {
        emailType: form.emailType,
        cta: form.cta,
      });
      saveContent(item);
      setGenerating(false);
    }, 700);
  };

  return (
    <div className="space-y-6">
      <div className="flex items-center gap-3 mb-2">
        <div className="p-2 rounded-xl bg-gradient-to-br from-emerald-500 to-teal-600">
          <Mail className="w-5 h-5 text-white" />
        </div>
        <div>
          <h2 className="text-xl font-bold text-gray-900 dark:text-white">Email Generator</h2>
          <p className="text-sm text-gray-500 dark:text-gray-400">Craft compelling email templates</p>
        </div>
      </div>

      <div>
        <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">Email Type</label>
        <div className="grid grid-cols-4 gap-2">
          {emailTypes.map((t) => (
            <button
              key={t.value}
              onClick={() => setForm({ ...form, emailType: t.value })}
              className={`flex flex-col items-center gap-1 p-3 rounded-xl border-2 transition-all ${
                form.emailType === t.value
                  ? "border-emerald-500 bg-emerald-50 dark:bg-emerald-900/30"
                  : "border-gray-200 dark:border-gray-700 hover:border-gray-300"
              }`}
            >
              <span className="text-xl">{t.icon}</span>
              <span className="text-xs font-medium text-gray-700 dark:text-gray-300 text-center">{t.label}</span>
            </button>
          ))}
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <div>
          <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">Subject Line</label>
          <input
            type="text"
            value={form.subject}
            onChange={(e) => setForm({ ...form, subject: e.target.value })}
            placeholder="Email subject..."
            className="w-full px-4 py-2.5 rounded-xl border border-gray-200 dark:border-gray-700 bg-white dark:bg-gray-800 text-gray-900 dark:text-white focus:ring-2 focus:ring-emerald-500 focus:border-transparent transition-all"
          />
        </div>
        <div>
          <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">Topic / Purpose</label>
          <input
            type="text"
            value={form.topic}
            onChange={(e) => setForm({ ...form, topic: e.target.value })}
            placeholder="What's the email about?"
            className="w-full px-4 py-2.5 rounded-xl border border-gray-200 dark:border-gray-700 bg-white dark:bg-gray-800 text-gray-900 dark:text-white focus:ring-2 focus:ring-emerald-500 focus:border-transparent transition-all"
          />
        </div>
      </div>

      <div>
        <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">Call to Action</label>
        <input
          type="text"
          value={form.cta}
          onChange={(e) => setForm({ ...form, cta: e.target.value })}
          placeholder="e.g. Book a call, Sign up free..."
          className="w-full px-4 py-2.5 rounded-xl border border-gray-200 dark:border-gray-700 bg-white dark:bg-gray-800 text-gray-900 dark:text-white focus:ring-2 focus:ring-emerald-500 focus:border-transparent transition-all"
        />
      </div>

      <ToneSelector value={form.tone} onChange={(tone: Tone) => setForm({ ...form, tone })} />

      <button
        onClick={generate}
        disabled={!form.topic.trim() || generating}
        className="w-full py-3 rounded-xl bg-gradient-to-r from-emerald-600 to-teal-600 text-white font-semibold hover:from-emerald-700 hover:to-teal-700 disabled:opacity-50 disabled:cursor-not-allowed transition-all flex items-center justify-center gap-2 shadow-lg shadow-emerald-500/25"
      >
        {generating ? (
          <>
            <div className="w-5 h-5 border-2 border-white/30 border-t-white rounded-full animate-spin" />
            Generating...
          </>
        ) : (
          <>
            <Sparkles className="w-5 h-5" />
            Generate Email
          </>
        )}
      </button>

      {output && <OutputPreview content={output} title={form.subject || "Email"} />}
    </div>
  );
}

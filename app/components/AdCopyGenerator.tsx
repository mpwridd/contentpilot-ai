"use client";

import { useState } from "react";
import { Sparkles, Megaphone, Copy, Check } from "lucide-react";
import type { AdFormData, Tone, AdPlatform, GeneratedContent } from "../types";
import ToneSelector from "./ToneSelector";
import { generateAdContent, buildContent } from "../lib/simulateContent";
import { saveContent } from "../lib/storage";

const adPlatforms: { value: AdPlatform; label: string; icon: string }[] = [
  { value: "google", label: "Google Ads", icon: "🔍" },
  { value: "facebook", label: "Facebook", icon: "📘" },
  { value: "instagram", label: "Instagram", icon: "📸" },
];

export default function AdCopyGenerator() {
  const [form, setForm] = useState<AdFormData>({
    platform: "google",
    product: "",
    tone: "persuasive",
    headlineCount: 5,
    descriptionCount: 2,
  });
  const [output, setOutput] = useState<{ headlines: string[]; descriptions: string[] } | null>(null);
  const [generating, setGenerating] = useState(false);
  const [copiedIdx, setCopiedIdx] = useState<string | null>(null);

  const copyText = (text: string, key: string) => {
    navigator.clipboard.writeText(text);
    setCopiedIdx(key);
    setTimeout(() => setCopiedIdx(null), 2000);
  };

  const generate = () => {
    if (!form.product.trim()) return;
    setGenerating(true);
    setTimeout(() => {
      const result = generateAdContent(form.product, form.tone, form.platform);
      setOutput(result);
      const body = `Headlines:\n${result.headlines.map((h, i) => `${i + 1}. ${h}`).join("\n")}\n\nDescriptions:\n${result.descriptions.map((d, i) => `${i + 1}. ${d}`).join("\n")}`;
      const item = buildContent("ad", `${form.platform} ad: ${form.product}`, body, form.tone, {
        platform: form.platform,
        headlineCount: form.headlineCount,
        descriptionCount: form.descriptionCount,
      });
      saveContent(item);
      setGenerating(false);
    }, 700);
  };

  return (
    <div className="space-y-6">
      <div className="flex items-center gap-3 mb-2">
        <div className="p-2 rounded-xl bg-gradient-to-br from-amber-500 to-orange-600">
          <Megaphone className="w-5 h-5 text-white" />
        </div>
        <div>
          <h2 className="text-xl font-bold text-gray-900 dark:text-white">Ad Copy Generator</h2>
          <p className="text-sm text-gray-500 dark:text-gray-400">Create high-converting ad copy</p>
        </div>
      </div>

      <div>
        <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">Platform</label>
        <div className="grid grid-cols-3 gap-2">
          {adPlatforms.map((p) => (
            <button
              key={p.value}
              onClick={() => setForm({ ...form, platform: p.value })}
              className={`flex flex-col items-center gap-1 p-3 rounded-xl border-2 transition-all ${
                form.platform === p.value
                  ? "border-amber-500 bg-amber-50 dark:bg-amber-900/30"
                  : "border-gray-200 dark:border-gray-700 hover:border-gray-300"
              }`}
            >
              <span className="text-xl">{p.icon}</span>
              <span className="text-xs font-medium text-gray-700 dark:text-gray-300">{p.label}</span>
            </button>
          ))}
        </div>
      </div>

      <div>
        <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">Product / Service</label>
        <input
          type="text"
          value={form.product}
          onChange={(e) => setForm({ ...form, product: e.target.value })}
          placeholder="e.g. Project management tool, Online course..."
          className="w-full px-4 py-2.5 rounded-xl border border-gray-200 dark:border-gray-700 bg-white dark:bg-gray-800 text-gray-900 dark:text-white focus:ring-2 focus:ring-amber-500 focus:border-transparent transition-all"
        />
      </div>

      <ToneSelector value={form.tone} onChange={(tone: Tone) => setForm({ ...form, tone })} />

      <div className="grid grid-cols-2 gap-4">
        <div>
          <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">
            Headlines: {form.headlineCount}
          </label>
          <input
            type="range"
            min={1}
            max={10}
            value={form.headlineCount}
            onChange={(e) => setForm({ ...form, headlineCount: Number(e.target.value) })}
            className="w-full accent-amber-500"
          />
        </div>
        <div>
          <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">
            Descriptions: {form.descriptionCount}
          </label>
          <input
            type="range"
            min={1}
            max={5}
            value={form.descriptionCount}
            onChange={(e) => setForm({ ...form, descriptionCount: Number(e.target.value) })}
            className="w-full accent-amber-500"
          />
        </div>
      </div>

      <button
        onClick={generate}
        disabled={!form.product.trim() || generating}
        className="w-full py-3 rounded-xl bg-gradient-to-r from-amber-600 to-orange-600 text-white font-semibold hover:from-amber-700 hover:to-orange-700 disabled:opacity-50 disabled:cursor-not-allowed transition-all flex items-center justify-center gap-2 shadow-lg shadow-amber-500/25"
      >
        {generating ? (
          <>
            <div className="w-5 h-5 border-2 border-white/30 border-t-white rounded-full animate-spin" />
            Generating...
          </>
        ) : (
          <>
            <Sparkles className="w-5 h-5" />
            Generate Ad Copy
          </>
        )}
      </button>

      {output && (
        <div className="space-y-4 animate-slide-up">
          <div className="bg-white dark:bg-gray-900 rounded-xl p-5 border border-gray-200 dark:border-gray-700">
            <h3 className="text-sm font-semibold text-gray-500 dark:text-gray-400 uppercase tracking-wide mb-3">
              Headlines
            </h3>
            <div className="space-y-2">
              {output.headlines.map((h, i) => (
                <div
                  key={i}
                  className="flex items-center justify-between p-3 rounded-lg bg-gray-50 dark:bg-gray-800 group hover:bg-gray-100 dark:hover:bg-gray-750 transition-colors"
                >
                  <span className="text-gray-900 dark:text-white text-sm">{h}</span>
                  <button
                    onClick={() => copyText(h, `h-${i}`)}
                    className="opacity-0 group-hover:opacity-100 p-1 rounded text-gray-400 hover:text-gray-600 dark:hover:text-gray-300 transition-all"
                  >
                    {copiedIdx === `h-${i}` ? (
                      <Check className="w-4 h-4 text-green-500" />
                    ) : (
                      <Copy className="w-4 h-4" />
                    )}
                  </button>
                </div>
              ))}
            </div>
          </div>

          <div className="bg-white dark:bg-gray-900 rounded-xl p-5 border border-gray-200 dark:border-gray-700">
            <h3 className="text-sm font-semibold text-gray-500 dark:text-gray-400 uppercase tracking-wide mb-3">
              Descriptions
            </h3>
            <div className="space-y-2">
              {output.descriptions.map((d, i) => (
                <div
                  key={i}
                  className="flex items-center justify-between p-3 rounded-lg bg-gray-50 dark:bg-gray-800 group hover:bg-gray-100 dark:hover:bg-gray-750 transition-colors"
                >
                  <span className="text-gray-900 dark:text-white text-sm">{d}</span>
                  <button
                    onClick={() => copyText(d, `d-${i}`)}
                    className="opacity-0 group-hover:opacity-100 p-1 rounded text-gray-400 hover:text-gray-600 dark:hover:text-gray-300 transition-all"
                  >
                    {copiedIdx === `d-${i}` ? (
                      <Check className="w-4 h-4 text-green-500" />
                    ) : (
                      <Copy className="w-4 h-4" />
                    )}
                  </button>
                </div>
              ))}
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

"use client";

import { useState } from "react";
import { Sparkles, FileText } from "lucide-react";
import type { BlogFormData, Tone, ContentFormat, GeneratedContent } from "../types";
import ToneSelector from "./ToneSelector";
import OutputPreview from "./OutputPreview";
import { generateBlogContent, buildContent } from "../lib/simulateContent";
import { saveContent } from "../lib/storage";

const formats: { value: ContentFormat; label: string; icon: string }[] = [
  { value: "listicle", label: "Listicle", icon: "📝" },
  { value: "how-to", label: "How-To", icon: "🔧" },
  { value: "guide", label: "Guide", icon: "📚" },
  { value: "opinion", label: "Opinion", icon: "💬" },
];

export default function BlogGenerator() {
  const [form, setForm] = useState<BlogFormData>({
    title: "",
    topic: "",
    keywords: [],
    tone: "professional",
    wordCount: 500,
    format: "guide",
  });
  const [keywordInput, setKeywordInput] = useState("");
  const [output, setOutput] = useState<string | null>(null);
  const [generating, setGenerating] = useState(false);

  const addKeyword = () => {
    const kw = keywordInput.trim();
    if (kw && !form.keywords.includes(kw)) {
      setForm({ ...form, keywords: [...form.keywords, kw] });
      setKeywordInput("");
    }
  };

  const removeKeyword = (kw: string) => {
    setForm({ ...form, keywords: form.keywords.filter((k) => k !== kw) });
  };

  const generate = () => {
    if (!form.topic.trim()) return;
    setGenerating(true);
    setTimeout(() => {
      const content = generateBlogContent(form.topic, form.tone, form.format, form.wordCount);
      setOutput(content);
      const item = buildContent("blog", form.title || form.topic, content, form.tone, {
        format: form.format,
        keywords: form.keywords,
        wordCount: form.wordCount,
      });
      saveContent(item);
      setGenerating(false);
    }, 800);
  };

  return (
    <div className="space-y-6">
      <div className="flex items-center gap-3 mb-2">
        <div className="p-2 rounded-xl bg-gradient-to-br from-blue-500 to-indigo-600">
          <FileText className="w-5 h-5 text-white" />
        </div>
        <div>
          <h2 className="text-xl font-bold text-gray-900 dark:text-white">Blog Post Generator</h2>
          <p className="text-sm text-gray-500 dark:text-gray-400">Create SEO-optimized blog content</p>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <div>
          <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">Title</label>
          <input
            type="text"
            value={form.title}
            onChange={(e) => setForm({ ...form, title: e.target.value })}
            placeholder="Your blog post title..."
            className="w-full px-4 py-2.5 rounded-xl border border-gray-200 dark:border-gray-700 bg-white dark:bg-gray-800 text-gray-900 dark:text-white focus:ring-2 focus:ring-indigo-500 focus:border-transparent transition-all"
          />
        </div>
        <div>
          <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">Topic</label>
          <input
            type="text"
            value={form.topic}
            onChange={(e) => setForm({ ...form, topic: e.target.value })}
            placeholder="e.g. Artificial Intelligence, Marketing..."
            className="w-full px-4 py-2.5 rounded-xl border border-gray-200 dark:border-gray-700 bg-white dark:bg-gray-800 text-gray-900 dark:text-white focus:ring-2 focus:ring-indigo-500 focus:border-transparent transition-all"
          />
        </div>
      </div>

      <div>
        <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">Keywords</label>
        <div className="flex gap-2">
          <input
            type="text"
            value={keywordInput}
            onChange={(e) => setKeywordInput(e.target.value)}
            onKeyDown={(e) => e.key === "Enter" && (e.preventDefault(), addKeyword())}
            placeholder="Add keyword..."
            className="flex-1 px-4 py-2.5 rounded-xl border border-gray-200 dark:border-gray-700 bg-white dark:bg-gray-800 text-gray-900 dark:text-white focus:ring-2 focus:ring-indigo-500 focus:border-transparent transition-all"
          />
          <button
            onClick={addKeyword}
            className="px-4 py-2.5 rounded-xl bg-gray-100 dark:bg-gray-700 text-gray-700 dark:text-gray-300 hover:bg-gray-200 dark:hover:bg-gray-600 transition-colors font-medium"
          >
            Add
          </button>
        </div>
        {form.keywords.length > 0 && (
          <div className="flex flex-wrap gap-2 mt-2">
            {form.keywords.map((kw) => (
              <span
                key={kw}
                className="inline-flex items-center gap-1 px-3 py-1 rounded-full bg-indigo-100 dark:bg-indigo-900/40 text-indigo-700 dark:text-indigo-300 text-sm cursor-pointer hover:bg-indigo-200 dark:hover:bg-indigo-800/40 transition-colors"
                onClick={() => removeKeyword(kw)}
              >
                {kw} ×
              </span>
            ))}
          </div>
        )}
      </div>

      <ToneSelector value={form.tone} onChange={(tone: Tone) => setForm({ ...form, tone })} />

      <div>
        <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">Format</label>
        <div className="grid grid-cols-4 gap-2">
          {formats.map((f) => (
            <button
              key={f.value}
              onClick={() => setForm({ ...form, format: f.value })}
              className={`flex items-center gap-2 p-3 rounded-xl border-2 transition-all ${
                form.format === f.value
                  ? "border-indigo-500 bg-indigo-50 dark:bg-indigo-900/30"
                  : "border-gray-200 dark:border-gray-700 hover:border-gray-300"
              }`}
            >
              <span>{f.icon}</span>
              <span className="text-sm font-medium text-gray-700 dark:text-gray-300">{f.label}</span>
            </button>
          ))}
        </div>
      </div>

      <div>
        <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
          Word Count: {form.wordCount}
        </label>
        <input
          type="range"
          min={100}
          max={2000}
          step={50}
          value={form.wordCount}
          onChange={(e) => setForm({ ...form, wordCount: Number(e.target.value) })}
          className="w-full accent-indigo-500"
        />
        <div className="flex justify-between text-xs text-gray-400 mt-1">
          <span>100</span>
          <span>2000</span>
        </div>
      </div>

      <button
        onClick={generate}
        disabled={!form.topic.trim() || generating}
        className="w-full py-3 rounded-xl bg-gradient-to-r from-blue-600 to-indigo-600 text-white font-semibold hover:from-blue-700 hover:to-indigo-700 disabled:opacity-50 disabled:cursor-not-allowed transition-all flex items-center justify-center gap-2 shadow-lg shadow-indigo-500/25"
      >
        {generating ? (
          <>
            <div className="w-5 h-5 border-2 border-white/30 border-t-white rounded-full animate-spin" />
            Generating...
          </>
        ) : (
          <>
            <Sparkles className="w-5 h-5" />
            Generate Blog Post
          </>
        )}
      </button>

      {output && <OutputPreview content={output} title={form.title || form.topic} />}
    </div>
  );
}

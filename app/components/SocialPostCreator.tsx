"use client";

import { useState } from "react";
import { Sparkles, Share2 } from "lucide-react";
import type { SocialFormData, Tone, SocialPlatform, GeneratedContent } from "../types";
import ToneSelector from "./ToneSelector";
import OutputPreview from "./OutputPreview";
import { generateSocialContent, buildContent } from "../lib/simulateContent";
import { saveContent } from "../lib/storage";

const platforms: { value: SocialPlatform; label: string; icon: string; limit: number }[] = [
  { value: "twitter", label: "Twitter/X", icon: "𝕏", limit: 280 },
  { value: "linkedin", label: "LinkedIn", icon: "💼", limit: 3000 },
  { value: "instagram", label: "Instagram", icon: "📸", limit: 2200 },
  { value: "tiktok", label: "TikTok", icon: "🎵", limit: 2200 },
];

const suggestedHashtags: Record<SocialPlatform, string[]> = {
  twitter: ["#Tech", "#Innovation", "#Startup", "#Growth", "#AI"],
  linkedin: ["#Leadership", "#Career", "#Business", "#ProfessionalDevelopment"],
  instagram: ["#InstaGood", "#Explore", "#Viral", "#Motivation", "#Success"],
  tiktok: ["#fyp", "#Viral", "#Trending", "#LearnOnTikTok"],
};

export default function SocialPostCreator() {
  const [form, setForm] = useState<SocialFormData>({
    platform: "twitter",
    topic: "",
    tone: "casual",
    hashtags: [],
    useEmojis: true,
    threadCount: 1,
  });
  const [output, setOutput] = useState<string | null>(null);
  const [generating, setGenerating] = useState(false);

  const currentPlatform = platforms.find((p) => p.value === form.platform)!;

  const addHashtag = (tag: string) => {
    if (!form.hashtags.includes(tag)) {
      setForm({ ...form, hashtags: [...form.hashtags, tag] });
    }
  };

  const removeHashtag = (tag: string) => {
    setForm({ ...form, hashtags: form.hashtags.filter((t) => t !== tag) });
  };

  const generate = () => {
    if (!form.topic.trim()) return;
    setGenerating(true);
    setTimeout(() => {
      const content = generateSocialContent(form.topic, form.tone, form.platform, form.useEmojis);
      setOutput(content);
      const item = buildContent("social", `${form.platform} post: ${form.topic}`, content, form.tone, {
        platform: form.platform,
        hashtags: form.hashtags,
      });
      saveContent(item);
      setGenerating(false);
    }, 600);
  };

  return (
    <div className="space-y-6">
      <div className="flex items-center gap-3 mb-2">
        <div className="p-2 rounded-xl bg-gradient-to-br from-pink-500 to-rose-600">
          <Share2 className="w-5 h-5 text-white" />
        </div>
        <div>
          <h2 className="text-xl font-bold text-gray-900 dark:text-white">Social Post Creator</h2>
          <p className="text-sm text-gray-500 dark:text-gray-400">Platform-specific social media content</p>
        </div>
      </div>

      <div>
        <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">Platform</label>
        <div className="grid grid-cols-4 gap-2">
          {platforms.map((p) => (
            <button
              key={p.value}
              onClick={() => setForm({ ...form, platform: p.value })}
              className={`flex flex-col items-center gap-1 p-3 rounded-xl border-2 transition-all ${
                form.platform === p.value
                  ? "border-pink-500 bg-pink-50 dark:bg-pink-900/30"
                  : "border-gray-200 dark:border-gray-700 hover:border-gray-300"
              }`}
            >
              <span className="text-xl">{p.icon}</span>
              <span className="text-xs font-medium text-gray-700 dark:text-gray-300">{p.label}</span>
              <span className="text-[10px] text-gray-400">{p.limit} chars</span>
            </button>
          ))}
        </div>
      </div>

      <div>
        <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">Topic</label>
        <input
          type="text"
          value={form.topic}
          onChange={(e) => setForm({ ...form, topic: e.target.value })}
          placeholder="What's your post about?"
          className="w-full px-4 py-2.5 rounded-xl border border-gray-200 dark:border-gray-700 bg-white dark:bg-gray-800 text-gray-900 dark:text-white focus:ring-2 focus:ring-pink-500 focus:border-transparent transition-all"
        />
      </div>

      <ToneSelector value={form.tone} onChange={(tone: Tone) => setForm({ ...form, tone })} />

      <div>
        <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">Hashtags</label>
        <div className="flex flex-wrap gap-2 mb-2">
          {suggestedHashtags[form.platform].map((tag) => (
            <button
              key={tag}
              onClick={() => (form.hashtags.includes(tag) ? removeHashtag(tag) : addHashtag(tag))}
              className={`px-3 py-1 rounded-full text-sm transition-all ${
                form.hashtags.includes(tag)
                  ? "bg-pink-500 text-white"
                  : "bg-gray-100 dark:bg-gray-800 text-gray-600 dark:text-gray-400 hover:bg-gray-200 dark:hover:bg-gray-700"
              }`}
            >
              {tag}
            </button>
          ))}
        </div>
        {form.hashtags.length > 0 && (
          <p className="text-xs text-gray-500 dark:text-gray-400">
            Selected: {form.hashtags.join(" ")}
          </p>
        )}
      </div>

      <div className="flex items-center gap-6">
        <label className="flex items-center gap-2 cursor-pointer">
          <input
            type="checkbox"
            checked={form.useEmojis}
            onChange={(e) => setForm({ ...form, useEmojis: e.target.checked })}
            className="w-4 h-4 accent-pink-500"
          />
          <span className="text-sm text-gray-700 dark:text-gray-300">Use Emojis</span>
        </label>
        {form.platform === "twitter" && (
          <div className="flex items-center gap-2">
            <label className="text-sm text-gray-700 dark:text-gray-300">Thread length:</label>
            <select
              value={form.threadCount}
              onChange={(e) => setForm({ ...form, threadCount: Number(e.target.value) })}
              className="px-3 py-1.5 rounded-lg border border-gray-200 dark:border-gray-700 bg-white dark:bg-gray-800 text-sm"
            >
              {[1, 3, 5, 7, 10].map((n) => (
                <option key={n} value={n}>
                  {n} tweet{n > 1 ? "s" : ""}
                </option>
              ))}
            </select>
          </div>
        )}
      </div>

      <button
        onClick={generate}
        disabled={!form.topic.trim() || generating}
        className="w-full py-3 rounded-xl bg-gradient-to-r from-pink-600 to-rose-600 text-white font-semibold hover:from-pink-700 hover:to-rose-700 disabled:opacity-50 disabled:cursor-not-allowed transition-all flex items-center justify-center gap-2 shadow-lg shadow-pink-500/25"
      >
        {generating ? (
          <>
            <div className="w-5 h-5 border-2 border-white/30 border-t-white rounded-full animate-spin" />
            Creating...
          </>
        ) : (
          <>
            <Sparkles className="w-5 h-5" />
            Create Post
          </>
        )}
      </button>

      {output && <OutputPreview content={output} title={`${form.platform} post`} />}
    </div>
  );
}

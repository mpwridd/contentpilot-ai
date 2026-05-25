"use client";

import { useState, useEffect } from "react";
import { Search, Heart, Trash2, Copy, Check, Filter, History } from "lucide-react";
import type { GeneratedContent, ContentType } from "../types";
import { getContents, deleteContent, toggleFavorite } from "../lib/storage";

const typeIcons: Record<ContentType, string> = {
  blog: "📝",
  social: "📱",
  email: "📧",
  ad: "📢",
};

const typeColors: Record<ContentType, string> = {
  blog: "bg-blue-100 text-blue-700 dark:bg-blue-900/40 dark:text-blue-300",
  social: "bg-pink-100 text-pink-700 dark:bg-pink-900/40 dark:text-pink-300",
  email: "bg-emerald-100 text-emerald-700 dark:bg-emerald-900/40 dark:text-emerald-300",
  ad: "bg-amber-100 text-amber-700 dark:bg-amber-900/40 dark:text-amber-300",
};

export default function ContentHistory() {
  const [contents, setContents] = useState<GeneratedContent[]>([]);
  const [search, setSearch] = useState("");
  const [filterType, setFilterType] = useState<ContentType | "all">("all");
  const [filterFav, setFilterFav] = useState(false);
  const [copiedId, setCopiedId] = useState<string | null>(null);
  const [expandedId, setExpandedId] = useState<string | null>(null);

  useEffect(() => {
    setContents(getContents());
  }, []);

  const refresh = () => setContents(getContents());

  const handleCopy = (content: GeneratedContent) => {
    navigator.clipboard.writeText(content.body);
    setCopiedId(content.id);
    setTimeout(() => setCopiedId(null), 2000);
  };

  const handleToggleFav = (id: string) => {
    toggleFavorite(id);
    refresh();
  };

  const handleDelete = (id: string) => {
    deleteContent(id);
    refresh();
  };

  const filtered = contents.filter((c) => {
    if (filterType !== "all" && c.type !== filterType) return false;
    if (filterFav && !c.favorite) return false;
    if (search) {
      const q = search.toLowerCase();
      return c.title.toLowerCase().includes(q) || c.body.toLowerCase().includes(q);
    }
    return true;
  });

  return (
    <div className="space-y-6">
      <div className="flex items-center gap-3 mb-2">
        <div className="p-2 rounded-xl bg-gradient-to-br from-gray-600 to-gray-800">
          <History className="w-5 h-5 text-white" />
        </div>
        <div>
          <h2 className="text-xl font-bold text-gray-900 dark:text-white">Content History</h2>
          <p className="text-sm text-gray-500 dark:text-gray-400">Browse, search, and manage your content</p>
        </div>
      </div>

      <div className="flex flex-col sm:flex-row gap-3">
        <div className="relative flex-1">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
          <input
            type="text"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Search content..."
            className="w-full pl-10 pr-4 py-2.5 rounded-xl border border-gray-200 dark:border-gray-700 bg-white dark:bg-gray-800 text-gray-900 dark:text-white focus:ring-2 focus:ring-indigo-500 focus:border-transparent text-sm"
          />
        </div>
        <div className="flex gap-2">
          <select
            value={filterType}
            onChange={(e) => setFilterType(e.target.value as ContentType | "all")}
            className="px-3 py-2.5 rounded-xl border border-gray-200 dark:border-gray-700 bg-white dark:bg-gray-800 text-sm text-gray-700 dark:text-gray-300"
          >
            <option value="all">All Types</option>
            <option value="blog">Blog</option>
            <option value="social">Social</option>
            <option value="email">Email</option>
            <option value="ad">Ad</option>
          </select>
          <button
            onClick={() => setFilterFav(!filterFav)}
            className={`flex items-center gap-1 px-3 py-2.5 rounded-xl border transition-all text-sm ${
              filterFav
                ? "border-red-300 bg-red-50 dark:bg-red-900/30 text-red-600 dark:text-red-400"
                : "border-gray-200 dark:border-gray-700 text-gray-500 hover:border-gray-300"
            }`}
          >
            <Heart className={`w-4 h-4 ${filterFav ? "fill-current" : ""}`} />
            Favorites
          </button>
        </div>
      </div>

      {filtered.length === 0 ? (
        <div className="text-center py-12">
          <div className="text-4xl mb-3">📭</div>
          <p className="text-gray-500 dark:text-gray-400">
            {contents.length === 0 ? "No content yet. Generate your first piece!" : "No matching content found."}
          </p>
        </div>
      ) : (
        <div className="space-y-3">
          {filtered.map((item) => (
            <div
              key={item.id}
              className="bg-white dark:bg-gray-800 rounded-xl border border-gray-100 dark:border-gray-700 overflow-hidden hover:border-gray-300 dark:hover:border-gray-600 transition-all"
            >
              <div className="flex items-center justify-between p-4">
                <div className="flex items-center gap-3 min-w-0">
                  <span className={`px-2 py-0.5 rounded-full text-[10px] font-semibold ${typeColors[item.type]}`}>
                    {typeIcons[item.type]} {item.type}
                  </span>
                  <span className="text-sm font-medium text-gray-900 dark:text-white truncate">{item.title}</span>
                  <span className="text-xs text-gray-400 hidden sm:inline">
                    {new Date(item.createdAt).toLocaleDateString()}
                  </span>
                </div>
                <div className="flex items-center gap-1">
                  <button
                    onClick={() => handleToggleFav(item.id)}
                    className="p-1.5 rounded-lg text-gray-400 hover:text-red-500 transition-colors"
                  >
                    <Heart className={`w-4 h-4 ${item.favorite ? "fill-red-500 text-red-500" : ""}`} />
                  </button>
                  <button
                    onClick={() => handleCopy(item)}
                    className="p-1.5 rounded-lg text-gray-400 hover:text-gray-600 dark:hover:text-gray-300 transition-colors"
                  >
                    {copiedId === item.id ? (
                      <Check className="w-4 h-4 text-green-500" />
                    ) : (
                      <Copy className="w-4 h-4" />
                    )}
                  </button>
                  <button
                    onClick={() => setExpandedId(expandedId === item.id ? null : item.id)}
                    className="p-1.5 rounded-lg text-gray-400 hover:text-gray-600 dark:hover:text-gray-300 transition-colors text-xs font-medium"
                  >
                    {expandedId === item.id ? "Hide" : "View"}
                  </button>
                  <button
                    onClick={() => handleDelete(item.id)}
                    className="p-1.5 rounded-lg text-gray-400 hover:text-red-500 transition-colors"
                  >
                    <Trash2 className="w-4 h-4" />
                  </button>
                </div>
              </div>
              {expandedId === item.id && (
                <div className="px-4 pb-4 animate-fade-in">
                  <div className="p-3 rounded-lg bg-gray-50 dark:bg-gray-900 text-sm text-gray-700 dark:text-gray-300 whitespace-pre-wrap max-h-48 overflow-y-auto font-mono">
                    {item.body.substring(0, 1000)}{item.body.length > 1000 ? "..." : ""}
                  </div>
                </div>
              )}
            </div>
          ))}
        </div>
      )}
    </div>
  );
}

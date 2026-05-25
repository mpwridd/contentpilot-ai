"use client";

import { useState } from "react";
import ReactMarkdown from "react-markdown";
import { Copy, Check, Download, Edit3, Eye, Hash, Clock } from "lucide-react";

interface OutputPreviewProps {
  content: string;
  title: string;
}

export default function OutputPreview({ content, title }: OutputPreviewProps) {
  const [copied, setCopied] = useState(false);
  const [editMode, setEditMode] = useState(false);
  const [edited, setEdited] = useState(content);

  const wordCount = edited.trim().split(/\s+/).filter(Boolean).length;
  const readingTime = Math.max(1, Math.ceil(wordCount / 200));

  const handleCopy = async () => {
    await navigator.clipboard.writeText(edited);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const handleDownload = () => {
    const blob = new Blob([edited], { type: "text/markdown" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = `${title.replace(/\s+/g, "-").toLowerCase()}.md`;
    a.click();
    URL.revokeObjectURL(url);
  };

  return (
    <div className="animate-slide-up">
      <div className="flex items-center justify-between mb-4">
        <h3 className="text-lg font-semibold text-gray-900 dark:text-white flex items-center gap-2">
          <Eye className="w-5 h-5 text-indigo-500" />
          Output Preview
        </h3>
        <div className="flex items-center gap-2">
          <span className="flex items-center gap-1 text-xs text-gray-500 dark:text-gray-400">
            <Hash className="w-3.5 h-3.5" /> {wordCount} words
          </span>
          <span className="flex items-center gap-1 text-xs text-gray-500 dark:text-gray-400">
            <Clock className="w-3.5 h-3.5" /> {readingTime} min read
          </span>
          <button
            onClick={() => setEditMode(!editMode)}
            className={`p-2 rounded-lg transition-colors ${editMode ? "bg-indigo-100 dark:bg-indigo-900/40 text-indigo-600" : "text-gray-400 hover:text-gray-600 dark:hover:text-gray-300"}`}
            title="Edit"
          >
            <Edit3 className="w-4 h-4" />
          </button>
          <button
            onClick={handleCopy}
            className="p-2 rounded-lg text-gray-400 hover:text-gray-600 dark:hover:text-gray-300 transition-colors"
            title="Copy"
          >
            {copied ? <Check className="w-4 h-4 text-green-500" /> : <Copy className="w-4 h-4" />}
          </button>
          <button
            onClick={handleDownload}
            className="p-2 rounded-lg text-gray-400 hover:text-gray-600 dark:hover:text-gray-300 transition-colors"
            title="Download"
          >
            <Download className="w-4 h-4" />
          </button>
        </div>
      </div>
      {editMode ? (
        <textarea
          value={edited}
          onChange={(e) => setEdited(e.target.value)}
          className="w-full h-96 p-4 rounded-xl border border-gray-200 dark:border-gray-700 bg-white dark:bg-gray-900 text-gray-900 dark:text-gray-100 font-mono text-sm resize-none focus:ring-2 focus:ring-indigo-500 focus:border-transparent"
        />
      ) : (
        <div className="prose dark:prose-invert bg-white dark:bg-gray-900 rounded-xl p-6 border border-gray-200 dark:border-gray-700 max-h-96 overflow-y-auto">
          <ReactMarkdown>{edited}</ReactMarkdown>
        </div>
      )}
    </div>
  );
}

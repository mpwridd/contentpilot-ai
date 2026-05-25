"use client";

import { useState, useEffect } from "react";
import { FileText, Share2, Mail, Megaphone, Calendar, History, Heart, Zap, BarChart3 } from "lucide-react";
import { getStats } from "../lib/storage";
import type { ContentStats } from "../types";
import ThemeToggle from "./ThemeToggle";

interface SidebarProps {
  activeTab: string;
  onTabChange: (tab: string) => void;
}

const tabs = [
  { id: "blog", label: "Blog", icon: FileText, color: "from-blue-500 to-indigo-600" },
  { id: "social", label: "Social", icon: Share2, color: "from-pink-500 to-rose-600" },
  { id: "email", label: "Email", icon: Mail, color: "from-emerald-500 to-teal-600" },
  { id: "ads", label: "Ads", icon: Megaphone, color: "from-amber-500 to-orange-600" },
  { id: "calendar", label: "Calendar", icon: Calendar, color: "from-violet-500 to-purple-600" },
  { id: "history", label: "History", icon: History, color: "from-gray-500 to-gray-700" },
];

export default function Sidebar({ activeTab, onTabChange }: SidebarProps) {
  const [stats, setStats] = useState<ContentStats>({ totalGenerated: 0, totalFavorites: 0, generatedThisWeek: 0 });

  useEffect(() => {
    const update = () => setStats(getStats());
    update();
    const interval = setInterval(update, 2000);
    return () => clearInterval(interval);
  }, []);

  return (
    <aside className="w-64 bg-white dark:bg-gray-900 border-r border-gray-200 dark:border-gray-800 flex flex-col h-screen sticky top-0">
      {/* Logo */}
      <div className="p-5 border-b border-gray-100 dark:border-gray-800">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-indigo-500 to-purple-600 flex items-center justify-center shadow-lg shadow-indigo-500/30">
            <Zap className="w-5 h-5 text-white" />
          </div>
          <div>
            <h1 className="text-lg font-bold gradient-text">ContentPilot</h1>
            <p className="text-[10px] text-gray-400 uppercase tracking-widest">AI Engine</p>
          </div>
        </div>
      </div>

      {/* Navigation */}
      <nav className="flex-1 p-3 space-y-1">
        {tabs.map((tab) => {
          const Icon = tab.icon;
          const isActive = activeTab === tab.id;
          return (
            <button
              key={tab.id}
              onClick={() => onTabChange(tab.id)}
              className={`w-full flex items-center gap-3 px-3 py-2.5 rounded-xl transition-all text-sm font-medium ${
                isActive
                  ? "bg-gradient-to-r " + tab.color + " text-white shadow-lg"
                  : "text-gray-600 dark:text-gray-400 hover:bg-gray-100 dark:hover:bg-gray-800"
              }`}
            >
              <Icon className="w-4.5 h-4.5" />
              {tab.label}
            </button>
          );
        })}
      </nav>

      {/* Stats */}
      <div className="p-4 border-t border-gray-100 dark:border-gray-800">
        <h3 className="text-xs font-semibold text-gray-400 uppercase tracking-wide mb-3 flex items-center gap-1.5">
          <BarChart3 className="w-3.5 h-3.5" /> Quick Stats
        </h3>
        <div className="space-y-2">
          <div className="flex items-center justify-between">
            <span className="text-xs text-gray-500 dark:text-gray-400">Total Generated</span>
            <span className="text-xs font-bold text-gray-900 dark:text-white">{stats.totalGenerated}</span>
          </div>
          <div className="flex items-center justify-between">
            <span className="text-xs text-gray-500 dark:text-gray-400 flex items-center gap-1">
              <Heart className="w-3 h-3" /> Favorites
            </span>
            <span className="text-xs font-bold text-gray-900 dark:text-white">{stats.totalFavorites}</span>
          </div>
          <div className="flex items-center justify-between">
            <span className="text-xs text-gray-500 dark:text-gray-400">This Week</span>
            <span className="text-xs font-bold text-indigo-500">{stats.generatedThisWeek}</span>
          </div>
        </div>
      </div>

      {/* Theme */}
      <div className="p-4 border-t border-gray-100 dark:border-gray-800">
        <ThemeToggle />
      </div>
    </aside>
  );
}

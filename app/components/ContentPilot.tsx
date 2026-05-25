"use client";

import { useState } from "react";
import Sidebar from "./Sidebar";
import BlogGenerator from "./BlogGenerator";
import SocialPostCreator from "./SocialPostCreator";
import EmailGenerator from "./EmailGenerator";
import AdCopyGenerator from "./AdCopyGenerator";
import ContentCalendar from "./ContentCalendar";
import ContentHistory from "./ContentHistory";
import { Menu, X } from "lucide-react";

const tabComponents: Record<string, React.ComponentType> = {
  blog: BlogGenerator,
  social: SocialPostCreator,
  email: EmailGenerator,
  ads: AdCopyGenerator,
  calendar: ContentCalendar,
  history: ContentHistory,
};

export default function ContentPilot() {
  const [activeTab, setActiveTab] = useState("blog");
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const ActiveComponent = tabComponents[activeTab] || BlogGenerator;

  return (
    <div className="flex min-h-screen bg-gray-50 dark:bg-gray-950">
      {/* Desktop sidebar */}
      <div className="hidden lg:block">
        <Sidebar activeTab={activeTab} onTabChange={setActiveTab} />
      </div>

      {/* Mobile header */}
      <div className="lg:hidden fixed top-0 left-0 right-0 z-50 bg-white dark:bg-gray-900 border-b border-gray-200 dark:border-gray-800 px-4 py-3 flex items-center justify-between">
        <div className="flex items-center gap-2">
          <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-indigo-500 to-purple-600 flex items-center justify-center">
            <span className="text-white text-sm font-bold">⚡</span>
          </div>
          <span className="text-lg font-bold gradient-text">ContentPilot AI</span>
        </div>
        <button
          onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
          className="p-2 rounded-lg hover:bg-gray-100 dark:hover:bg-gray-800 transition-colors"
        >
          {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
        </button>
      </div>

      {/* Mobile menu overlay */}
      {mobileMenuOpen && (
        <div className="lg:hidden fixed inset-0 z-40 bg-black/50" onClick={() => setMobileMenuOpen(false)}>
          <div className="w-64 h-full" onClick={(e) => e.stopPropagation()}>
            <Sidebar
              activeTab={activeTab}
              onTabChange={(tab) => {
                setActiveTab(tab);
                setMobileMenuOpen(false);
              }}
            />
          </div>
        </div>
      )}

      {/* Main content */}
      <main className="flex-1 lg:p-8 p-4 pt-20 lg:pt-8 max-w-4xl mx-auto w-full">
        <div className="animate-fade-in">
          <ActiveComponent />
        </div>
      </main>
    </div>
  );
}

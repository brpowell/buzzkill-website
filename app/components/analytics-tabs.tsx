"use client";

import { useState, ReactNode } from "react";

export interface Tab {
  id: string;
  label: string;
  content: ReactNode;
}

export interface AnalyticsTabsProps {
  tabs: Tab[];
  defaultTab?: string;
  className?: string;
}

export default function AnalyticsTabs({
  tabs,
  defaultTab,
  className = "",
}: AnalyticsTabsProps) {
  const [activeTab, setActiveTab] = useState(defaultTab || tabs[0]?.id);

  const activeTabContent = tabs.find((tab) => tab.id === activeTab)?.content;

  return (
    <div className={`w-full ${className}`}>
      {/* Tab Navigation */}
      <div className="flex flex-wrap justify-center gap-2 mb-6">
        {tabs.map((tab) => (
          <button
            key={tab.id}
            onClick={() => setActiveTab(tab.id)}
            className={`px-6 py-3 rounded-sm font-semibold text-sm transition-all duration-200 ${
              activeTab === tab.id
                ? "bg-white text-gray-900 shadow-sm border border-gray-300"
                : "bg-white/20 text-white hover:bg-white/30 border border-white/30"
            }`}
          >
            {tab.label}
          </button>
        ))}
      </div>

      {/* Tab Content */}
      <div className="bg-white rounded-sm shadow-sm p-6 min-h-[400px] border border-gray-200">
        {activeTabContent}
      </div>
    </div>
  );
}

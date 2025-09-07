"use client";

import { useEffect, useState } from "react";

interface OverviewStats {
  totalPuzzles: number;
  avgDifficulty: number;
  dateRange: string;
  uniqueWords: number;
}

interface DifficultyDistribution {
  labels: string[];
  data: number[];
}

interface MonthlyTrend {
  labels: string[];
  datasets: {
    difficulty: number[];
  };
}

export default function AnalyticsOverview() {
  const [stats, setStats] = useState<OverviewStats | null>(null);
  const [difficultyDist, setDifficultyDist] =
    useState<DifficultyDistribution | null>(null);
  const [monthlyTrend, setMonthlyTrend] = useState<MonthlyTrend | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    // Load analytics data
    const loadData = async () => {
      try {
        // In a real implementation, you'd fetch this from your API
        // For now, we'll use mock data based on the reference structure
        const mockStats: OverviewStats = {
          totalPuzzles: 198,
          avgDifficulty: 3.92,
          dateRange: "Dec 2023 - Present",
          uniqueWords: 4956,
        };

        const mockDifficultyDist: DifficultyDistribution = {
          labels: ["Very Easy", "Easy", "Medium", "Hard", "Very Hard"],
          data: [15, 45, 80, 45, 13],
        };

        const mockMonthlyTrend: MonthlyTrend = {
          labels: ["Dec 2023", "Jan 2024", "Feb 2024", "Mar 2024", "Apr 2024"],
          datasets: {
            difficulty: [3.5, 4.1, 3.8, 4.2, 3.9],
          },
        };

        setStats(mockStats);
        setDifficultyDist(mockDifficultyDist);
        setMonthlyTrend(mockMonthlyTrend);
      } catch (error) {
        console.error("Error loading analytics data:", error);
      } finally {
        setLoading(false);
      }
    };

    loadData();
  }, []);

  if (loading) {
    return (
      <div className="flex justify-center items-center h-64">
        <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-purple-600"></div>
      </div>
    );
  }

  if (!stats) {
    return (
      <div className="text-center text-gray-500 py-8">
        Unable to load analytics data
      </div>
    );
  }

  return (
    <div className="space-y-6">
      {/* Stats Grid */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
        <div className="bg-gray-50 border border-gray-300 p-4 rounded-sm text-center">
          <h3 className="text-sm font-semibold text-gray-700 uppercase tracking-wide mb-2">
            Total Puzzles
          </h3>
          <div className="text-2xl font-bold text-gray-900">
            {stats.totalPuzzles.toLocaleString()}
          </div>
        </div>

        <div className="bg-gray-50 border border-gray-300 p-4 rounded-sm text-center">
          <h3 className="text-sm font-semibold text-gray-700 uppercase tracking-wide mb-2">
            Avg Difficulty
          </h3>
          <div className="text-2xl font-bold text-gray-900">
            {stats.avgDifficulty}/10
          </div>
        </div>

        <div className="bg-gray-50 border border-gray-300 p-4 rounded-sm text-center">
          <h3 className="text-sm font-semibold text-gray-700 uppercase tracking-wide mb-2">
            Date Range
          </h3>
          <div className="text-lg font-bold text-gray-900">
            {stats.dateRange}
          </div>
        </div>

        <div className="bg-gray-50 border border-gray-300 p-4 rounded-sm text-center">
          <h3 className="text-sm font-semibold text-gray-700 uppercase tracking-wide mb-2">
            Unique Words
          </h3>
          <div className="text-2xl font-bold text-gray-900">
            {stats.uniqueWords.toLocaleString()}
          </div>
        </div>
      </div>

      {/* Charts Grid */}
      <div className="grid md:grid-cols-2 gap-6">
        {/* Difficulty Distribution */}
        <div className="bg-gray-50 border border-gray-300 p-6 rounded-sm">
          <h3 className="text-lg font-semibold text-gray-800 mb-4">
            Difficulty Distribution
          </h3>
          {difficultyDist && (
            <div className="space-y-2">
              {difficultyDist.labels.map((label, index) => (
                <div key={label} className="flex items-center justify-between">
                  <span className="text-sm text-gray-600">{label}</span>
                  <div className="flex items-center space-x-2">
                    <div className="w-32 bg-gray-200 rounded-sm h-2">
                      <div
                        className="bg-gray-600 h-2 rounded-sm"
                        style={{
                          width: `${
                            (difficultyDist.data[index] /
                              Math.max(...difficultyDist.data)) *
                            100
                          }%`,
                        }}
                      ></div>
                    </div>
                    <span className="text-sm font-medium text-gray-800 w-8">
                      {difficultyDist.data[index]}
                    </span>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>

        {/* Monthly Trend */}
        <div className="bg-gray-50 border border-gray-300 p-6 rounded-sm">
          <h3 className="text-lg font-semibold text-gray-800 mb-4">
            Monthly Difficulty Trend
          </h3>
          {monthlyTrend && (
            <div className="space-y-2">
              {monthlyTrend.labels.map((month, index) => (
                <div key={month} className="flex items-center justify-between">
                  <span className="text-sm text-gray-600">{month}</span>
                  <div className="flex items-center space-x-2">
                    <div className="w-32 bg-gray-200 rounded-sm h-2">
                      <div
                        className="bg-gray-600 h-2 rounded-sm"
                        style={{
                          width: `${
                            (monthlyTrend.datasets.difficulty[index] /
                              Math.max(...monthlyTrend.datasets.difficulty)) *
                            100
                          }%`,
                        }}
                      ></div>
                    </div>
                    <span className="text-sm font-medium text-gray-800 w-8">
                      {monthlyTrend.datasets.difficulty[index].toFixed(1)}
                    </span>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

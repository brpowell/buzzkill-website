"use client";

import { useEffect, useState } from "react";

interface TrendData {
  labels: string[];
  datasets: {
    difficulty: number[];
    wordLength: number[];
    categoryComplexity: number[];
    semantic: number[];
    ambiguity: number[];
    similarity: number[];
  };
}

interface TrendInsights {
  trendDirection: string;
  variance: number;
  peakPeriod: string;
}

export default function AnalyticsTrends() {
  const [trendData, setTrendData] = useState<TrendData | null>(null);
  const [insights, setInsights] = useState<TrendInsights | null>(null);
  const [selectedMetric, setSelectedMetric] = useState("overall");
  const [selectedPeriod, setSelectedPeriod] = useState("monthly");
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const loadData = async () => {
      try {
        // Mock data based on reference structure
        const mockTrendData: TrendData = {
          labels: ["Dec 2023", "Jan 2024", "Feb 2024", "Mar 2024", "Apr 2024"],
          datasets: {
            difficulty: [3.5, 4.1, 3.8, 4.2, 3.9],
            wordLength: [4.2, 4.5, 4.1, 4.8, 4.3],
            categoryComplexity: [1.8, 2.1, 1.9, 2.3, 2.0],
            semantic: [7.2, 8.1, 7.5, 8.5, 7.8],
            ambiguity: [0.3, 0.4, 0.2, 0.5, 0.3],
            similarity: [2.1, 2.5, 2.0, 2.8, 2.2],
          },
        };

        const mockInsights: TrendInsights = {
          trendDirection: "Increasing",
          variance: 0.045,
          peakPeriod: "Mar 2024",
        };

        setTrendData(mockTrendData);
        setInsights(mockInsights);
      } catch (error) {
        console.error("Error loading trends data:", error);
      } finally {
        setLoading(false);
      }
    };

    loadData();
  }, []);

  const getCurrentData = () => {
    if (!trendData) return { labels: [], data: [] };

    let data: number[];
    switch (selectedMetric) {
      case "wordLength":
        data = trendData.datasets.wordLength;
        break;
      case "categoryComplexity":
        data = trendData.datasets.categoryComplexity;
        break;
      case "semantic":
        data = trendData.datasets.semantic;
        break;
      case "ambiguity":
        data = trendData.datasets.ambiguity;
        break;
      case "similarity":
        data = trendData.datasets.similarity;
        break;
      default:
        data = trendData.datasets.difficulty;
    }

    return {
      labels: trendData.labels,
      data: data,
    };
  };

  if (loading) {
    return (
      <div className="flex justify-center items-center h-64">
        <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-purple-600"></div>
      </div>
    );
  }

  const currentData = getCurrentData();

  return (
    <div className="space-y-6">
      {/* Filters */}
      <div className="flex flex-wrap gap-4 items-center">
        <select
          value={selectedMetric}
          onChange={(e) => setSelectedMetric(e.target.value)}
          className="px-3 py-2 border border-gray-300 rounded-md text-sm focus:outline-none focus:ring-2 focus:ring-purple-500"
        >
          <option value="overall">Overall Difficulty</option>
          <option value="wordLength">Word Length</option>
          <option value="categoryComplexity">Category Complexity</option>
          <option value="semantic">Semantic Difficulty</option>
          <option value="ambiguity">Ambiguity</option>
          <option value="similarity">Cross-Category Similarity</option>
        </select>

        <select
          value={selectedPeriod}
          onChange={(e) => setSelectedPeriod(e.target.value)}
          className="px-3 py-2 border border-gray-300 rounded-md text-sm focus:outline-none focus:ring-2 focus:ring-purple-500"
        >
          <option value="monthly">Monthly</option>
          <option value="weekly">Weekly</option>
          <option value="daily">Daily</option>
        </select>
      </div>

      {/* Trend Chart */}
      <div className="bg-gray-50 border border-gray-300 p-6 rounded-sm">
        <h3 className="text-lg font-semibold text-gray-800 mb-4">
          Trend Over Time
        </h3>
        <div className="space-y-2">
          {currentData.labels.map((label, index) => (
            <div key={label} className="flex items-center justify-between">
              <span className="text-sm text-gray-600 w-20">{label}</span>
              <div className="flex items-center space-x-2 flex-1">
                <div className="w-full bg-gray-200 rounded-sm h-3">
                  <div
                    className="bg-gray-600 h-3 rounded-sm"
                    style={{
                      width: `${
                        (currentData.data[index] /
                          Math.max(...currentData.data)) *
                        100
                      }%`,
                    }}
                  ></div>
                </div>
                <span className="text-sm font-medium text-gray-800 w-12 text-right">
                  {currentData.data[index].toFixed(2)}
                </span>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Trend Insights */}
      {insights && (
        <div className="grid grid-cols-3 gap-4">
          <div className="bg-gray-50 border border-gray-300 p-4 rounded-sm text-center">
            <h4 className="text-sm font-semibold text-gray-700 uppercase tracking-wide mb-2">
              Trend Direction
            </h4>
            <div className="text-xl font-bold text-gray-900">
              {insights.trendDirection}
            </div>
          </div>

          <div className="bg-gray-50 border border-gray-300 p-4 rounded-sm text-center">
            <h4 className="text-sm font-semibold text-gray-700 uppercase tracking-wide mb-2">
              Variance
            </h4>
            <div className="text-xl font-bold text-gray-900">
              {insights.variance.toFixed(3)}
            </div>
          </div>

          <div className="bg-gray-50 border border-gray-300 p-4 rounded-sm text-center">
            <h4 className="text-sm font-semibold text-gray-700 uppercase tracking-wide mb-2">
              Peak Period
            </h4>
            <div className="text-xl font-bold text-gray-900">
              {insights.peakPeriod}
            </div>
          </div>
        </div>
      )}

      {/* Additional Trend Analysis */}
      <div className="bg-gray-50 border border-gray-300 p-6 rounded-sm">
        <h3 className="text-lg font-semibold text-gray-800 mb-4">
          Trend Analysis
        </h3>
        <div className="space-y-4">
          <div className="grid md:grid-cols-2 gap-4">
            <div className="bg-white p-4 rounded-lg border border-gray-200">
              <h4 className="font-semibold text-gray-800 mb-2">
                Current Period
              </h4>
              <p className="text-sm text-gray-600">
                The {selectedMetric.replace(/([A-Z])/g, " $1").toLowerCase()}{" "}
                shows a {insights?.trendDirection.toLowerCase()} trend over the
                selected period.
              </p>
            </div>

            <div className="bg-white p-4 rounded-lg border border-gray-200">
              <h4 className="font-semibold text-gray-800 mb-2">Variability</h4>
              <p className="text-sm text-gray-600">
                The variance of {insights?.variance.toFixed(3)} indicates{" "}
                {insights && insights.variance > 0.1 ? "high" : "moderate"}{" "}
                variability in the data.
              </p>
            </div>
          </div>

          <div className="bg-white p-4 rounded-lg border border-gray-200">
            <h4 className="font-semibold text-gray-800 mb-2">Key Insights</h4>
            <ul className="text-sm text-gray-600 space-y-1">
              <li>• Peak performance occurred in {insights?.peakPeriod}</li>
              <li>
                • The trend shows {insights?.trendDirection.toLowerCase()}{" "}
                difficulty over time
              </li>
              <li>
                • Data suggests consistent patterns in puzzle construction
              </li>
            </ul>
          </div>
        </div>
      </div>
    </div>
  );
}

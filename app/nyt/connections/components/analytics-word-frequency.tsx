"use client";

import { useEffect, useState } from "react";

interface WordFrequency {
  word: string;
  count: number;
  frequency: number;
}

interface WordFrequencyStats {
  totalWords: number;
  vocabularyDiversity: number;
  mostFrequentWord: string;
}

export default function AnalyticsWordFrequency() {
  const [stats, setStats] = useState<WordFrequencyStats | null>(null);
  const [words, setWords] = useState<WordFrequency[]>([]);
  const [filteredWords, setFilteredWords] = useState<WordFrequency[]>([]);
  const [filters, setFilters] = useState({
    search: "",
    type: "all",
  });
  const [sortBy, setSortBy] = useState("frequency-desc");
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const loadData = async () => {
      try {
        // Mock data based on reference structure
        const mockStats: WordFrequencyStats = {
          totalWords: 8688,
          vocabularyDiversity: 57.0,
          mostFrequentWord: "BALL",
        };

        const mockWords: WordFrequency[] = [
          { word: "BALL", count: 18, frequency: 0.207 },
          { word: "STICK", count: 13, frequency: 0.15 },
          { word: "DRIVE", count: 12, frequency: 0.138 },
          { word: "CHECK", count: 11, frequency: 0.127 },
          { word: "BAR", count: 11, frequency: 0.127 },
          { word: "RING", count: 11, frequency: 0.127 },
          { word: "RECORD", count: 11, frequency: 0.127 },
          { word: "LOVE", count: 11, frequency: 0.127 },
          { word: "BLOCK", count: 10, frequency: 0.115 },
          { word: "CARD", count: 10, frequency: 0.115 },
          { word: "GAME", count: 10, frequency: 0.115 },
          { word: "HAND", count: 10, frequency: 0.115 },
          { word: "HEAD", count: 10, frequency: 0.115 },
          { word: "HOUSE", count: 10, frequency: 0.115 },
          { word: "LIGHT", count: 10, frequency: 0.115 },
          { word: "LONG", count: 10, frequency: 0.115 },
          { word: "MADE", count: 10, frequency: 0.115 },
          { word: "MAKE", count: 10, frequency: 0.115 },
          { word: "MANY", count: 10, frequency: 0.115 },
          { word: "MORE", count: 10, frequency: 0.115 },
        ];

        setStats(mockStats);
        setWords(mockWords);
        setFilteredWords(mockWords);
      } catch (error) {
        console.error("Error loading word frequency data:", error);
      } finally {
        setLoading(false);
      }
    };

    loadData();
  }, []);

  useEffect(() => {
    let filtered = [...words];

    // Apply search filter
    if (filters.search) {
      filtered = filtered.filter((word) =>
        word.word.toLowerCase().includes(filters.search.toLowerCase())
      );
    }

    // Apply type filter
    if (filters.type === "frequent") {
      filtered = filtered.slice(0, 100);
    } else if (filters.type === "repeat") {
      filtered = filtered.filter((word) => word.count >= 3);
    }

    // Apply sorting
    filtered.sort((a, b) => {
      switch (sortBy) {
        case "frequency-desc":
          return b.count - a.count;
        case "frequency-asc":
          return a.count - b.count;
        case "word-asc":
          return a.word.localeCompare(b.word);
        case "word-desc":
          return b.word.localeCompare(a.word);
        default:
          return 0;
      }
    });

    setFilteredWords(filtered);
  }, [words, filters, sortBy]);

  if (loading) {
    return (
      <div className="flex justify-center items-center h-64">
        <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-purple-600"></div>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      {/* Filters */}
      <div className="flex flex-wrap gap-4 items-center">
        <input
          type="text"
          placeholder="Search words..."
          value={filters.search}
          onChange={(e) => setFilters({ ...filters, search: e.target.value })}
          className="px-3 py-2 border border-gray-300 rounded-md text-sm focus:outline-none focus:ring-2 focus:ring-purple-500"
        />

        <select
          value={filters.type}
          onChange={(e) => setFilters({ ...filters, type: e.target.value })}
          className="px-3 py-2 border border-gray-300 rounded-md text-sm focus:outline-none focus:ring-2 focus:ring-purple-500"
        >
          <option value="all">All Words</option>
          <option value="frequent">Most Frequent (Top 100)</option>
          <option value="repeat">Repeat Offenders (3+)</option>
        </select>
      </div>

      {/* Stats */}
      {stats && (
        <div className="grid grid-cols-3 gap-4">
          <div className="bg-gray-50 border border-gray-300 p-4 rounded-sm text-center">
            <h4 className="text-sm font-semibold text-gray-700 uppercase tracking-wide mb-2">
              Total Words
            </h4>
            <div className="text-2xl font-bold text-gray-900">
              {stats.totalWords.toLocaleString()}
            </div>
          </div>

          <div className="bg-gray-50 border border-gray-300 p-4 rounded-sm text-center">
            <h4 className="text-sm font-semibold text-gray-700 uppercase tracking-wide mb-2">
              Vocabulary Diversity
            </h4>
            <div className="text-2xl font-bold text-gray-900">
              {stats.vocabularyDiversity}%
            </div>
          </div>

          <div className="bg-gray-50 border border-gray-300 p-4 rounded-sm text-center">
            <h4 className="text-sm font-semibold text-gray-700 uppercase tracking-wide mb-2">
              Most Frequent Word
            </h4>
            <div className="text-xl font-bold text-gray-900">
              {stats.mostFrequentWord}
            </div>
          </div>
        </div>
      )}

      {/* Top Words Chart */}
      <div className="bg-gray-50 border border-gray-300 p-6 rounded-sm">
        <h3 className="text-lg font-semibold text-gray-800 mb-4">
          Top 20 Most Frequent Words
        </h3>
        <div className="space-y-2">
          {filteredWords.slice(0, 20).map((word, index) => (
            <div key={word.word} className="flex items-center justify-between">
              <span className="text-sm text-gray-600 w-8">{index + 1}.</span>
              <span className="text-sm font-medium text-gray-800 flex-1 ml-2">
                {word.word}
              </span>
              <div className="flex items-center space-x-2">
                <div className="w-32 bg-gray-200 rounded-sm h-2">
                  <div
                    className="bg-gray-600 h-2 rounded-sm"
                    style={{
                      width: `${
                        (word.count /
                          Math.max(...filteredWords.map((w) => w.count))) *
                        100
                      }%`,
                    }}
                  ></div>
                </div>
                <span className="text-sm font-medium text-gray-800 w-12 text-right">
                  {word.count}
                </span>
                <span className="text-sm text-gray-500 w-16 text-right">
                  {word.frequency.toFixed(1)}%
                </span>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Words Table */}
      <div className="bg-gray-50 border border-gray-300 p-6 rounded-sm">
        <div className="flex justify-between items-center mb-4">
          <h3 className="text-lg font-semibold text-gray-800">
            Word Frequency Data
          </h3>
          <select
            value={sortBy}
            onChange={(e) => setSortBy(e.target.value)}
            className="px-3 py-2 border border-gray-300 rounded-md text-sm focus:outline-none focus:ring-2 focus:ring-purple-500"
          >
            <option value="frequency-desc">Frequency (High to Low)</option>
            <option value="frequency-asc">Frequency (Low to High)</option>
            <option value="word-asc">Word (A-Z)</option>
            <option value="word-desc">Word (Z-A)</option>
          </select>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full text-sm">
            <thead>
              <tr className="bg-gray-200">
                <th className="px-3 py-2 text-left font-semibold text-gray-700">
                  Rank
                </th>
                <th className="px-3 py-2 text-left font-semibold text-gray-700">
                  Word
                </th>
                <th className="px-3 py-2 text-left font-semibold text-gray-700">
                  Count
                </th>
                <th className="px-3 py-2 text-left font-semibold text-gray-700">
                  Frequency (%)
                </th>
              </tr>
            </thead>
            <tbody>
              {filteredWords.map((word, index) => (
                <tr
                  key={word.word}
                  className="border-b border-gray-200 hover:bg-gray-100"
                >
                  <td className="px-3 py-2">{index + 1}</td>
                  <td className="px-3 py-2 font-medium">{word.word}</td>
                  <td className="px-3 py-2">{word.count}</td>
                  <td className="px-3 py-2">{word.frequency.toFixed(2)}%</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}

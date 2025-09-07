"use client";

import { useEffect, useState } from "react";

interface Puzzle {
  date: string;
  puzzleId: number;
  editor: string;
  difficulty: number;
  wordLength: number;
  categoryComplexity: number;
  semantic: number;
  ambiguity: number;
  similarity: number;
  categories: string[];
}

interface ExtremePuzzles {
  mostDifficult: Puzzle;
  leastDifficult: Puzzle;
}

export default function AnalyticsDifficulty() {
  const [extremePuzzles, setExtremePuzzles] = useState<ExtremePuzzles | null>(
    null
  );
  const [puzzles, setPuzzles] = useState<Puzzle[]>([]);
  const [filteredPuzzles, setFilteredPuzzles] = useState<Puzzle[]>([]);
  const [editors, setEditors] = useState<string[]>([]);
  const [filters, setFilters] = useState({
    search: "",
    editor: "",
    dateFrom: "",
    dateTo: "",
  });
  const [sortBy, setSortBy] = useState("date-desc");
  const [loading, setLoading] = useState(true);
  const [selectedPuzzle, setSelectedPuzzle] = useState<Puzzle | null>(null);
  const [showModal, setShowModal] = useState(false);
  const [isModalVisible, setIsModalVisible] = useState(false);

  useEffect(() => {
    const loadData = async () => {
      try {
        // Mock data based on reference structure
        const mockPuzzles: Puzzle[] = [
          {
            date: "2024-01-15",
            puzzleId: 200,
            editor: "Wyna Liu",
            difficulty: 4.2,
            wordLength: 4.5,
            categoryComplexity: 2.1,
            semantic: 8.5,
            ambiguity: 0.3,
            similarity: 1.8,
            categories: ["SPORTS", "MUSIC", "FOOD", "ANIMALS"],
          },
          {
            date: "2024-01-14",
            puzzleId: 199,
            editor: "Wyna Liu",
            difficulty: 3.1,
            wordLength: 3.8,
            categoryComplexity: 1.5,
            semantic: 6.2,
            ambiguity: 0.2,
            similarity: 2.5,
            categories: ["COLORS", "SHAPES", "NUMBERS", "LETTERS"],
          },
          {
            date: "2024-01-13",
            puzzleId: 198,
            editor: "Wyna Liu",
            difficulty: 4.8,
            wordLength: 5.2,
            categoryComplexity: 2.8,
            semantic: 9.1,
            ambiguity: 0.6,
            similarity: 1.2,
            categories: ["LITERATURE", "HISTORY", "GEOGRAPHY", "SCIENCE"],
          },
        ];

        const mockExtremePuzzles: ExtremePuzzles = {
          mostDifficult: mockPuzzles[2],
          leastDifficult: mockPuzzles[1],
        };

        setPuzzles(mockPuzzles);
        setFilteredPuzzles(mockPuzzles);
        setExtremePuzzles(mockExtremePuzzles);
        setEditors(["Wyna Liu", "Unknown"]);
      } catch (error) {
        console.error("Error loading difficulty data:", error);
      } finally {
        setLoading(false);
      }
    };

    loadData();
  }, []);

  const handlePuzzleClick = (puzzle: Puzzle) => {
    setSelectedPuzzle(puzzle);
    setShowModal(true);
    // Trigger fade-in animation after modal is mounted
    setTimeout(() => setIsModalVisible(true), 10);
  };

  const closeModal = () => {
    setIsModalVisible(false);
    // Wait for fade-out animation to complete before hiding modal
    setTimeout(() => {
      setShowModal(false);
      setSelectedPuzzle(null);
    }, 200);
  };

  // Handle escape key and outside click
  useEffect(() => {
    const handleEscape = (e: KeyboardEvent) => {
      if (e.key === "Escape" && showModal) {
        closeModal();
      }
    };

    if (showModal) {
      document.addEventListener("keydown", handleEscape);
      document.body.style.overflow = "hidden";
    }

    return () => {
      document.removeEventListener("keydown", handleEscape);
      document.body.style.overflow = "unset";
    };
  }, [showModal]);

  useEffect(() => {
    let filtered = [...puzzles];

    // Apply filters
    if (filters.search) {
      filtered = filtered.filter(
        (puzzle) =>
          puzzle.categories.some((cat) =>
            cat.toLowerCase().includes(filters.search.toLowerCase())
          ) ||
          puzzle.editor.toLowerCase().includes(filters.search.toLowerCase())
      );
    }

    if (filters.editor) {
      filtered = filtered.filter((puzzle) => puzzle.editor === filters.editor);
    }

    if (filters.dateFrom) {
      filtered = filtered.filter((puzzle) => puzzle.date >= filters.dateFrom);
    }

    if (filters.dateTo) {
      filtered = filtered.filter((puzzle) => puzzle.date <= filters.dateTo);
    }

    // Apply sorting
    filtered.sort((a, b) => {
      switch (sortBy) {
        case "date-desc":
          return new Date(b.date).getTime() - new Date(a.date).getTime();
        case "date-asc":
          return new Date(a.date).getTime() - new Date(b.date).getTime();
        case "difficulty-desc":
          return b.difficulty - a.difficulty;
        case "difficulty-asc":
          return a.difficulty - b.difficulty;
        default:
          return 0;
      }
    });

    setFilteredPuzzles(filtered);
  }, [puzzles, filters, sortBy]);

  if (loading) {
    return (
      <div className="flex justify-center items-center h-64">
        <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-purple-600"></div>
      </div>
    );
  }

  return (
    <>
      <div className="space-y-6">
        {/* Filters */}
        <div className="flex flex-wrap gap-4 items-center">
          <input
            type="text"
            placeholder="Search puzzles..."
            value={filters.search}
            onChange={(e) => setFilters({ ...filters, search: e.target.value })}
            className="px-3 py-2 border border-gray-300 rounded-md text-sm focus:outline-none focus:ring-2 focus:ring-purple-500"
          />

          <select
            value={filters.editor}
            onChange={(e) => setFilters({ ...filters, editor: e.target.value })}
            className="px-3 py-2 border border-gray-300 rounded-md text-sm focus:outline-none focus:ring-2 focus:ring-purple-500"
          >
            <option value="">All Editors</option>
            {editors.map((editor) => (
              <option key={editor} value={editor}>
                {editor}
              </option>
            ))}
          </select>

          <input
            type="date"
            placeholder="From Date"
            value={filters.dateFrom}
            onChange={(e) =>
              setFilters({ ...filters, dateFrom: e.target.value })
            }
            className="px-3 py-2 border border-gray-300 rounded-md text-sm focus:outline-none focus:ring-2 focus:ring-purple-500"
          />

          <input
            type="date"
            placeholder="To Date"
            value={filters.dateTo}
            onChange={(e) => setFilters({ ...filters, dateTo: e.target.value })}
            className="px-3 py-2 border border-gray-300 rounded-md text-sm focus:outline-none focus:ring-2 focus:ring-purple-500"
          />
        </div>

        {/* Extreme Puzzles */}
        {extremePuzzles && (
          <div className="grid md:grid-cols-2 gap-6">
            <div className="bg-gray-50 border border-gray-300 p-6 rounded-sm">
              <h4 className="text-lg font-semibold text-gray-800 mb-3">
                Most Difficult Puzzle
              </h4>
              <div className="text-gray-700">
                <div className="font-semibold">
                  Puzzle #{extremePuzzles.mostDifficult.puzzleId} (
                  {extremePuzzles.mostDifficult.date})
                </div>
                <div className="text-sm mt-1">
                  <strong>Editor:</strong> {extremePuzzles.mostDifficult.editor}
                  <br />
                  <strong>Difficulty:</strong>{" "}
                  {extremePuzzles.mostDifficult.difficulty}/10
                  <br />
                  <strong>Categories:</strong>{" "}
                  {extremePuzzles.mostDifficult.categories.join(", ")}
                </div>
              </div>
            </div>

            <div className="bg-gray-50 border border-gray-300 p-6 rounded-sm">
              <h4 className="text-lg font-semibold text-gray-800 mb-3">
                Least Difficult Puzzle
              </h4>
              <div className="text-gray-700">
                <div className="font-semibold">
                  Puzzle #{extremePuzzles.leastDifficult.puzzleId} (
                  {extremePuzzles.leastDifficult.date})
                </div>
                <div className="text-sm mt-1">
                  <strong>Editor:</strong>{" "}
                  {extremePuzzles.leastDifficult.editor}
                  <br />
                  <strong>Difficulty:</strong>{" "}
                  {extremePuzzles.leastDifficult.difficulty}/10
                  <br />
                  <strong>Categories:</strong>{" "}
                  {extremePuzzles.leastDifficult.categories.join(", ")}
                </div>
              </div>
            </div>
          </div>
        )}

        {/* Puzzles Table */}
        <div className="bg-gray-50 border border-gray-300 p-6 rounded-sm">
          <div className="flex justify-between items-center mb-4">
            <div>
              <h3 className="text-lg font-semibold text-gray-800">
                Puzzle Details
              </h3>
              <p className="text-sm text-gray-500 italic">
                Click any row to view puzzle details
              </p>
            </div>
            <select
              value={sortBy}
              onChange={(e) => setSortBy(e.target.value)}
              className="px-3 py-2 border border-gray-300 rounded-md text-sm focus:outline-none focus:ring-2 focus:ring-purple-500"
            >
              <option value="date-desc">Date (Newest First)</option>
              <option value="date-asc">Date (Oldest First)</option>
              <option value="difficulty-desc">
                Difficulty (Highest First)
              </option>
              <option value="difficulty-asc">Difficulty (Lowest First)</option>
            </select>
          </div>

          <div className="overflow-x-auto">
            <table className="w-full text-sm">
              <thead>
                <tr className="bg-gray-200">
                  <th className="px-3 py-2 text-left font-semibold text-gray-700">
                    Date
                  </th>
                  <th className="px-3 py-2 text-left font-semibold text-gray-700">
                    Puzzle ID
                  </th>
                  <th className="px-3 py-2 text-left font-semibold text-gray-700">
                    Editor
                  </th>
                  <th className="px-3 py-2 text-left font-semibold text-gray-700">
                    Difficulty
                  </th>
                  <th className="px-3 py-2 text-left font-semibold text-gray-700">
                    Word Length
                  </th>
                  <th className="px-3 py-2 text-left font-semibold text-gray-700">
                    Category Complexity
                  </th>
                  <th className="px-3 py-2 text-left font-semibold text-gray-700">
                    Semantic
                  </th>
                  <th className="px-3 py-2 text-left font-semibold text-gray-700">
                    Ambiguity
                  </th>
                  <th className="px-3 py-2 text-left font-semibold text-gray-700">
                    Similarity
                  </th>
                </tr>
              </thead>
              <tbody>
                {filteredPuzzles.map((puzzle) => (
                  <tr
                    key={puzzle.puzzleId}
                    className="border-b border-gray-200 hover:bg-gray-100 cursor-pointer transition-colors duration-150"
                    onClick={() => handlePuzzleClick(puzzle)}
                  >
                    <td className="px-3 py-2">{puzzle.date}</td>
                    <td className="px-3 py-2">{puzzle.puzzleId}</td>
                    <td className="px-3 py-2">{puzzle.editor}</td>
                    <td className="px-3 py-2 font-medium">
                      {puzzle.difficulty.toFixed(2)}
                    </td>
                    <td className="px-3 py-2">
                      {puzzle.wordLength.toFixed(2)}
                    </td>
                    <td className="px-3 py-2">
                      {puzzle.categoryComplexity.toFixed(2)}
                    </td>
                    <td className="px-3 py-2">{puzzle.semantic.toFixed(2)}</td>
                    <td className="px-3 py-2">{puzzle.ambiguity.toFixed(2)}</td>
                    <td className="px-3 py-2">
                      {puzzle.similarity.toFixed(2)}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </div>
      {/* Puzzle Detail Modal */}
      {showModal && selectedPuzzle && (
        <div
          className={`fixed inset-0 bg-black flex items-center justify-center z-50 p-4 transition-opacity duration-200 ${
            isModalVisible ? "bg-opacity-50" : "bg-opacity-0"
          }`}
          onClick={closeModal}
        >
          <div
            className={`bg-white rounded-sm shadow-lg max-w-4xl w-full max-h-[90vh] overflow-y-auto transition-all duration-200 transform ${
              isModalVisible
                ? "opacity-100 scale-100 translate-y-0"
                : "opacity-0 scale-95 translate-y-4"
            }`}
            onClick={(e) => e.stopPropagation()}
          >
            {/* Modal Header */}
            <div className="bg-gray-800 text-white p-6 rounded-t-sm">
              <div className="flex justify-between items-center">
                <h2 className="text-xl font-bold">
                  Puzzle #{selectedPuzzle.puzzleId}
                </h2>
                <button
                  onClick={closeModal}
                  className="text-white hover:text-gray-300 text-2xl font-bold transition-colors duration-200 hover:bg-gray-700 rounded-full w-8 h-8 flex items-center justify-center"
                >
                  ×
                </button>
              </div>
            </div>

            {/* Modal Body */}
            <div className="p-6">
              {/* Puzzle Info Grid */}
              <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-6 p-4 bg-gray-50 rounded-sm">
                <div>
                  <label className="text-sm font-semibold text-gray-600 uppercase tracking-wide">
                    Date
                  </label>
                  <div className="text-lg font-medium text-gray-900">
                    {selectedPuzzle.date}
                  </div>
                </div>
                <div>
                  <label className="text-sm font-semibold text-gray-600 uppercase tracking-wide">
                    Editor
                  </label>
                  <div className="text-lg font-medium text-gray-900">
                    {selectedPuzzle.editor}
                  </div>
                </div>
                <div>
                  <label className="text-sm font-semibold text-gray-600 uppercase tracking-wide">
                    Difficulty
                  </label>
                  <div className="text-lg font-medium text-gray-900">
                    {selectedPuzzle.difficulty.toFixed(2)}/10
                  </div>
                </div>
                <div>
                  <label className="text-sm font-semibold text-gray-600 uppercase tracking-wide">
                    Word Length
                  </label>
                  <div className="text-lg font-medium text-gray-900">
                    {selectedPuzzle.wordLength.toFixed(2)}
                  </div>
                </div>
              </div>

              {/* Categories */}
              <div className="mb-6">
                <h3 className="text-lg font-semibold text-gray-800 mb-4">
                  Categories & Words
                </h3>
                <div className="grid md:grid-cols-2 gap-4">
                  {selectedPuzzle.categories.map((category, index) => (
                    <div
                      key={category}
                      className="bg-white border border-gray-300 rounded-sm overflow-hidden"
                    >
                      <div className="bg-gray-800 text-white p-3 font-semibold text-center">
                        {category}
                      </div>
                      <div className="p-3 bg-gray-50">
                        <div className="text-sm text-gray-600 italic">
                          Sample words would appear here in a real
                          implementation
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              {/* Detailed Metrics */}
              <div>
                <h3 className="text-lg font-semibold text-gray-800 mb-4">
                  Detailed Metrics
                </h3>
                <div className="grid md:grid-cols-2 gap-4">
                  <div className="flex justify-between items-center p-3 bg-gray-50 rounded-sm">
                    <span className="font-medium text-gray-700">
                      Category Complexity
                    </span>
                    <span className="font-bold text-gray-900">
                      {selectedPuzzle.categoryComplexity.toFixed(2)}
                    </span>
                  </div>
                  <div className="flex justify-between items-center p-3 bg-gray-50 rounded-sm">
                    <span className="font-medium text-gray-700">
                      Semantic Difficulty
                    </span>
                    <span className="font-bold text-gray-900">
                      {selectedPuzzle.semantic.toFixed(2)}
                    </span>
                  </div>
                  <div className="flex justify-between items-center p-3 bg-gray-50 rounded-sm">
                    <span className="font-medium text-gray-700">Ambiguity</span>
                    <span className="font-bold text-gray-900">
                      {selectedPuzzle.ambiguity.toFixed(2)}
                    </span>
                  </div>
                  <div className="flex justify-between items-center p-3 bg-gray-50 rounded-sm">
                    <span className="font-medium text-gray-700">
                      Cross-Category Similarity
                    </span>
                    <span className="font-bold text-gray-900">
                      {selectedPuzzle.similarity.toFixed(2)}
                    </span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}
    </>
  );
}

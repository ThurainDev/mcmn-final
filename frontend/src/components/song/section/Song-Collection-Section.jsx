import React, { useState } from "react";
import { Link } from "react-router-dom";
import songs from "../../../data/songs.json"; // your JSON data

const categories = ["Praise", "Worship", "Soaking", "Christmas"];
const myanmarAlphabet = [
  "က", "ခ", "ဂ", "ဃ", "င", "စ", "ဆ", "ဇ", "ဈ", "ည", "ဋ", "ဌ", "ဍ", "ဎ", "ဏ", "တ", "ထ", "ဒ", "ဓ", "န", "ပ", "ဖ", "ဗ", "ဘ", "မ", "ယ", "ရ", "လ", "ဝ", "သ", "ဟ", "ဠ", "အ",
];
const englishAlphabet = [
  "A", "B", "C", "D", "E", "F", "G", "H", "I", "J", "K", "L", "M", "N", "O", "P", "Q", "R", "S", "T", "U", "V", "W", "X", "Y", "Z"
];

// Get unique composers from songs data
const composers = [...new Set(songs.map(song => song.composer).filter(Boolean))];

const ITEMS_PER_PAGE = 40;

export default function Song_Collection_Section({ activeTab }) {
  const [selectedCategory, setSelectedCategory] = useState("All");
  const [searchQuery, setSearchQuery] = useState("");
  const [composerSearchQuery, setComposerSearchQuery] = useState("");
  const [selectedAlphabet, setSelectedAlphabet] = useState("");
  const [selectedEnglishAlphabet, setSelectedEnglishAlphabet] = useState("");
  const [selectedComposer, setSelectedComposer] = useState("");
  const [showAlphabetDropdown, setShowAlphabetDropdown] = useState(false);
  const [showEnglishAlphabetDropdown, setShowEnglishAlphabetDropdown] = useState(false);
  const [showComposerDropdown, setShowComposerDropdown] = useState(false);
  const [currentPage, setCurrentPage] = useState(1);

  const clearAllFilters = () => {
    setSelectedCategory("All");
    setSearchQuery("");
    setComposerSearchQuery("");
    setSelectedAlphabet("");
    setSelectedEnglishAlphabet("");
    setSelectedComposer("");
    setShowAlphabetDropdown(false);
    setShowEnglishAlphabetDropdown(false);
    setShowComposerDropdown(false);
    setCurrentPage(1);
  };

  const filteredSongs = songs
    .filter((song) => {
      if (selectedCategory !== "All" && song.category !== selectedCategory) {
        return false;
      }
      if (selectedAlphabet) {
        return song.title.startsWith(selectedAlphabet);
      }
      if (selectedEnglishAlphabet) {
        return song.title.toUpperCase().startsWith(selectedEnglishAlphabet);
      }
      if (selectedComposer) {
        return song.composer === selectedComposer;
      }
      if (composerSearchQuery) {
        return (
          song.composer &&
          song.composer.toLowerCase().includes(composerSearchQuery.toLowerCase())
        );
      }
      return true;
    })
    .filter((song) =>
      song.title.toLowerCase().includes(searchQuery.toLowerCase())
    );

  const totalPages = Math.ceil(filteredSongs.length / ITEMS_PER_PAGE);
  const paginatedSongs = filteredSongs.slice(
    (currentPage - 1) * ITEMS_PER_PAGE,
    currentPage * ITEMS_PER_PAGE
  );

  return (
    <>
      {activeTab === "songs" && (
        <div className="mt-16 scroll-animate opacity-0 translate-y-10">
          <div className="bg-[#111] p-6 sm:p-8 rounded-3xl border border-[#E6D28C]/10 shadow-[0_0_15px_rgba(230,210,140,0.1)]">
            <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold mb-8 bg-gradient-to-r from-[#E6D28C] to-[#D4AF37] bg-clip-text text-transparent border-l-4 border-[#D4AF37] pl-4 font-jetbrains">
              Song Collection
            </h2>

            {/* Category Filter */}
            <div className="flex flex-wrap gap-2 mb-6">
              {["All", ...categories].map((cat) => (
                <button
                  key={cat}
                  onClick={() => setSelectedCategory(cat)}
                  className={`px-4 py-2 text-sm rounded-full border transition-all duration-300 ${
                    selectedCategory === cat
                      ? "bg-gradient-to-r from-[#E6D28C] to-[#D4AF37] text-black font-medium"
                      : "bg-black/50 text-[#E6D28C] border-[#E6D28C]/30 hover:border-[#E6D28C]/50"
                  }`}
                >
                  {cat}
                </button>
              ))}
              {(selectedCategory !== "All" || searchQuery || composerSearchQuery || selectedAlphabet || selectedEnglishAlphabet || selectedComposer) && (
                <button
                  onClick={clearAllFilters}
                  className="px-4 py-2 text-sm rounded-full border border-red-500/30 bg-black/50 text-red-500 hover:border-red-500/50 transition-all duration-300 flex items-center gap-2"
                >
                  <span>Clear Filters</span>
                  <span>✕</span>
                </button>
              )}
            </div>

            {/* Search, Alphabet Dropdown, and Composer Dropdown */}
            <div className="flex flex-wrap justify-between items-center mb-8 gap-4">
              {/* Search Input */}
              <div className="relative w-full md:w-auto">
                <input
                  type="text"
                  placeholder="Search by name"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className="pl-10 pr-4 py-3 rounded-lg bg-black/50 border border-[#E6D28C]/20 focus:border-[#E6D28C]/50 focus:outline-none text-[#E6D28C] w-full md:w-64 transition-all duration-300"
                />
                <span className="absolute left-3 top-3.5 text-[#E6D28C]/50">
                  🔍
                </span>
              </div>
              {/* Composer Search Input */}
              <div className="relative w-full md:w-auto">
                <input
                  type="text"
                  placeholder="Search by composer"
                  value={composerSearchQuery}
                  onChange={(e) => setComposerSearchQuery(e.target.value)}
                  className="pl-10 pr-4 py-3 rounded-lg bg-black/50 border border-[#E6D28C]/20 focus:border-[#E6D28C]/50 focus:outline-none text-[#E6D28C] w-full md:w-64 transition-all duration-300"
                />
                <span className="absolute left-3 top-3.5 text-[#E6D28C]/50">
                  🎼
                </span>
              </div>

              {/* Myanmar Alphabet Dropdown */}
              <div className="relative inline-block text-left w-full md:w-auto">
                <button
                  className="px-4 py-3 border border-[#E6D28C]/30 rounded-lg bg-black/50 text-[#E6D28C] hover:border-[#E6D28C]/50 transition-all duration-300 w-full md:w-auto flex justify-between items-center"
                  onClick={() => {
                    setShowAlphabetDropdown(!showAlphabetDropdown);
                    setShowComposerDropdown(false);
                    setShowEnglishAlphabetDropdown(false);
                  }}
                >
                  <span>{selectedAlphabet || "Search by က - အ"}</span>
                  <span className="ml-2">▼</span>
                </button>

                {showAlphabetDropdown && (
                  <div className="absolute z-50 mt-2 w-64 max-h-64 overflow-y-auto bg-[#111] border border-[#E6D28C]/20 rounded-lg shadow-[0_5px_15px_rgba(0,0,0,0.3)] grid grid-cols-6 gap-2 p-4">
                    {myanmarAlphabet.map((char) => (
                      <button
                        key={char}
                        onClick={() => {
                          setSelectedAlphabet(char);
                          setShowAlphabetDropdown(false);
                          setSearchQuery("");
                          setComposerSearchQuery("");
                          setSelectedComposer("");
                          setSelectedEnglishAlphabet("");
                        }}
                        className="text-sm px-2 py-1 rounded hover:bg-[#E6D28C]/10 text-[#E6D28C] transition-colors"
                      >
                        {char}
                      </button>
                    ))}
                  </div>
                )}
              </div>

              {/* English Alphabet Dropdown */}
              <div className="relative inline-block text-left w-full md:w-auto">
                <button
                  className="px-4 py-3 border border-[#E6D28C]/30 rounded-lg bg-black/50 text-[#E6D28C] hover:border-[#E6D28C]/50 transition-all duration-300 w-full md:w-auto flex justify-between items-center"
                  onClick={() => {
                    setShowEnglishAlphabetDropdown(!showEnglishAlphabetDropdown);
                    setShowAlphabetDropdown(false);
                    setShowComposerDropdown(false);
                  }}
                >
                  <span>{selectedEnglishAlphabet || "Search by A - Z"}</span>
                  <span className="ml-2">▼</span>
                </button>

                {showEnglishAlphabetDropdown && (
                  <div className="absolute z-50 mt-2 w-64 max-h-64 overflow-y-auto bg-[#111] border border-[#E6D28C]/20 rounded-lg shadow-[0_5px_15px_rgba(0,0,0,0.3)] grid grid-cols-6 gap-2 p-4">
                    {englishAlphabet.map((char) => (
                      <button
                        key={char}
                        onClick={() => {
                          setSelectedEnglishAlphabet(char);
                          setShowEnglishAlphabetDropdown(false);
                          setSearchQuery("");
                          setComposerSearchQuery("");
                          setSelectedComposer("");
                          setSelectedAlphabet("");
                        }}
                        className="text-sm px-2 py-1 rounded hover:bg-[#E6D28C]/10 text-[#E6D28C] transition-colors"
                      >
                        {char}
                      </button>
                    ))}
                  </div>
                )}
              </div>

              {/* Composer Dropdown */}
              <div className="relative inline-block text-left w-full md:w-auto">
                <button
                  className="px-4 py-3 border border-[#E6D28C]/30 rounded-lg bg-black/50 text-[#E6D28C] hover:border-[#E6D28C]/50 transition-all duration-300 w-full md:w-auto flex justify-between items-center"
                  onClick={() => {
                    setShowComposerDropdown(!showComposerDropdown);
                    setShowAlphabetDropdown(false);
                    setShowEnglishAlphabetDropdown(false);
                  }}
                >
                  <span>{selectedComposer || "Search by Composer"}</span>
                  <span className="ml-2">▼</span>
                </button>

                {showComposerDropdown && (
                  <div className="absolute z-50 mt-2 w-64 max-h-64 overflow-y-auto bg-[#111] border border-[#E6D28C]/20 rounded-lg shadow-[0_5px_15px_rgba(0,0,0,0.3)] p-4">
                    {composers.map((composer) => (
                      <button
                        key={composer}
                        onClick={() => {
                          setSelectedComposer(composer);
                          setShowComposerDropdown(false);
                          setSearchQuery("");
                          setComposerSearchQuery("");
                          setSelectedAlphabet("");
                          setSelectedEnglishAlphabet("");
                        }}
                        className="text-sm px-4 py-2 w-full text-left rounded hover:bg-[#E6D28C]/10 text-[#E6D28C] transition-colors"
                      >
                        {composer}
                      </button>
                    ))}
                  </div>
                )}
              </div>
            </div>

            {/* Songs Grid */}
            <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
              {paginatedSongs.map((song, index) => (
                <Link key={index} to="song-lyrics">
                  <div className="p-4 bg-black/50 border border-[#E6D28C]/10 rounded-xl shadow-sm hover:shadow-[0_0_15px_rgba(230,210,140,0.15)] hover:border-[#E6D28C]/30 transition-all duration-300 text-center text-lg font-medium text-[#E6D28C] group">
                    <div className="group-hover:text-[#D4AF37] transition-colors">
                      {song.title}
                    </div>
                    <div className="mt-2 text-xs text-[#E6D28C]/60 bg-[#E6D28C]/10 inline-block px-2 py-1 rounded-full">
                      {song.category}
                    </div>
                    <div className="mt-1 text-xs text-[#E6D28C]/40">
                      တေးရေး - {song.composer}၊ {song.composer}
                    </div>
                  </div>
                </Link>
              ))}
            </div>

            {/* Pagination */}
            <div className="flex justify-center mt-8 space-x-2 text-sm">
              {[...Array(totalPages)].map((_, index) => {
                const pageNum = index + 1;
                return (
                  <button
                    key={pageNum}
                    onClick={() => setCurrentPage(pageNum)}
                    className={`w-8 h-8 rounded-full transition-all duration-300 ${
                      pageNum === currentPage
                        ? "bg-gradient-to-r from-[#E6D28C] to-[#D4AF37] text-black font-medium"
                        : "border border-[#E6D28C]/30 text-[#E6D28C] hover:border-[#E6D28C]/50"
                    }`}
                  >
                    {pageNum}
                  </button>
                );
              })}
            </div>
          </div>
        </div>
      )}
    </>
  );
}
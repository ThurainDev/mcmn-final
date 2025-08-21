import React, { useState, useEffect } from "react";
import { Link } from "react-router-dom";
import artist_1 from "../assets/images/asyrday.jpg";
import { NavLink } from "react-router-dom";

// Enhanced artist data with more details
const artists = [
  {
    name: "Artist 1",
    role: "Singer",
    genre: "Contemporary",
    image: { artist_1 },
    link: "/artists/susannamin",
    bio: "A talented vocalist with a passion for contemporary Christian music.",
    achievements: ["Album of the Year 2022", "Best New Artist 2021"],
  },
  {
    name: "Artist 2",
    role: "Composer",
    genre: "Worship",
    image: "/path-to-image2.jpg",
    link: "/artists/saw-david-paul",
    bio: "Renowned composer creating powerful worship music for churches across Myanmar.",
    achievements: ["Best Composition 2023", "Worship Leader Award"],
  },
  {
    name: "Artist 3",
    role: "Musician",
    genre: "Classical",
    image: "/path-to-image3.jpg",
    link: "/artists/susannamin",
    bio: "Classically trained musician bringing traditional elements to Christian music.",
    achievements: ["Classical Fusion Award", "Best Instrumental Performance"],
  },
  {
    name: "Artist 4",
    role: "Singer",
    genre: "Gospel",
    image: "/path-to-image4.jpg",
    link: "/artists/susannamin",
    bio: "Gospel singer with a powerful voice that touches hearts across the nation.",
    achievements: ["Gospel Voice Award", "Ministry Impact Recognition"],
  },
  {
    name: "Artist 5",
    role: "Singer",
    genre: "Contemporary",
    image: { artist_1 },
    link: "/artists/susannamin",
    bio: "Rising star in the contemporary Christian music scene with a unique style.",
    achievements: ["Breakthrough Artist 2023", "Youth Impact Award"],
  },
  {
    name: "Artist 6",
    role: "Composer",
    genre: "Hymnal",
    image: "/path-to-image2.jpg",
    link: "/artists/susannamin",
    bio: "Composer specializing in modern arrangements of traditional hymns.",
    achievements: ["Hymn Revival Award", "Traditional Excellence"],
  },
  {
    name: "Artist 7",
    role: "Musician",
    genre: "Fusion",
    image: "/path-to-image3.jpg",
    link: "/artists/susannamin",
    bio: "Innovative musician blending traditional Myanmar sounds with contemporary Christian music.",
    achievements: ["Cultural Fusion Award", "Innovative Arrangement"],
  },
  {
    name: "Artist 8",
    role: "Musician",
    genre: "Instrumental",
    image: "/path-to-image4.jpg",
    link: "/artists/susannamin",
    bio: "Instrumental artist creating peaceful and reflective Christian music.",
    achievements: ["Best Instrumental Album", "Meditation Music Award"],
  },
  {
    name: "Artist 1",
    role: "Singer",
    genre: "Contemporary",
    image: { artist_1 },
    link: "/artists/susannamin",
    bio: "A talented vocalist with a passion for contemporary Christian music.",
    achievements: ["Album of the Year 2022", "Best New Artist 2021"],
  },
  {
    name: "Artist 2",
    role: "Composer",
    genre: "Worship",
    image: "/path-to-image2.jpg",
    link: "/artists/saw-david-paul",
    bio: "Renowned composer creating powerful worship music for churches across Myanmar.",
    achievements: ["Best Composition 2023", "Worship Leader Award"],
  },
  {
    name: "Artist 3",
    role: "Musician",
    genre: "Classical",
    image: "/path-to-image3.jpg",
    link: "/artists/susannamin",
    bio: "Classically trained musician bringing traditional elements to Christian music.",
    achievements: ["Classical Fusion Award", "Best Instrumental Performance"],
  },
  {
    name: "Artist 4",
    role: "Singer",
    genre: "Gospel",
    image: "/path-to-image4.jpg",
    link: "/artists/susannamin",
    bio: "Gospel singer with a powerful voice that touches hearts across the nation.",
    achievements: ["Gospel Voice Award", "Ministry Impact Recognition"],
  },
  {
    name: "Artist 5",
    role: "Singer",
    genre: "Contemporary",
    image: { artist_1 },
    link: "/artists/susannamin",
    bio: "Rising star in the contemporary Christian music scene with a unique style.",
    achievements: ["Breakthrough Artist 2023", "Youth Impact Award"],
  },
  {
    name: "Artist 6",
    role: "Composer",
    genre: "Hymnal",
    image: "/path-to-image2.jpg",
    link: "/artists/susannamin",
    bio: "Composer specializing in modern arrangements of traditional hymns.",
    achievements: ["Hymn Revival Award", "Traditional Excellence"],
  },
  {
    name: "Artist 7",
    role: "Musician",
    genre: "Fusion",
    image: "/path-to-image3.jpg",
    link: "/artists/susannamin",
    bio: "Innovative musician blending traditional Myanmar sounds with contemporary Christian music.",
    achievements: ["Cultural Fusion Award", "Innovative Arrangement"],
  },
  {
    name: "Artist 8",
    role: "Musician",
    genre: "Instrumental",
    image: "/path-to-image4.jpg",
    link: "/artists/susannamin",
    bio: "Instrumental artist creating peaceful and reflective Christian music.",
    achievements: ["Best Instrumental Album", "Meditation Music Award"],
  },
];

const roles = ["ALL", "Singer", "Composer", "Musician"];
const genres = [
  "ALL",
  "Contemporary",
  "Worship",
  "Classical",
  "Gospel",
  "Hymnal",
  "Fusion",
  "Instrumental",
];

// Featured artists for spotlight section
const featuredArtists = artists.slice(0, 3);

// Testimonials about artists
const testimonials = [
  {
    quote:
      "The artists from Myanmar Christian Music Network have transformed our worship experience with their authentic and powerful music.",
    author: "Pastor John, Grace Community Church",
  },
  {
    quote:
      "Working with these talented artists has been a blessing for our ministry. Their dedication to excellence and spiritual depth is evident in every note.",
    author: "Ministry Director, Light of Hope",
  },
  {
    quote:
      "The musical talent and spiritual maturity of these artists have made a significant impact on the Christian music scene in Myanmar.",
    author: "Music Producer, Faithful Records",
  },
];

// Upcoming events featuring artists
const upcomingEvents = [
  {
    title: "Worship Night",
    date: "June 15, 2024",
    location: "Central Church, Yangon",
    artists: ["Artist 1", "Artist 3", "Artist 5"],
  },
  {
    title: "Christian Music Festival",
    date: "July 22-24, 2024",
    location: "Community Center, Mandalay",
    artists: ["Artist 2", "Artist 4", "Artist 7"],
  },
  {
    title: "Album Launch Concert",
    date: "August 10, 2024",
    location: "Faith Auditorium, Yangon",
    artists: ["Artist 6", "Artist 8"],
  },
];

export default function Artist() {
  const [filter, setFilter] = useState("ALL");
  const [genreFilter, setGenreFilter] = useState("ALL");
  const [search, setSearch] = useState("");
  const [activeTab, setActiveTab] = useState("artists");
  const [isVisible, setIsVisible] = useState(false);
  const [selectedArtist, setSelectedArtist] = useState(null);

  const filtered = artists.filter(
    (a) =>
      (filter === "ALL" || a.role === filter) &&
      (genreFilter === "ALL" || a.genre === genreFilter) &&
      a.name.toLowerCase().includes(search.toLowerCase())
  );

  useEffect(() => {
    setIsVisible(true);

    // For scroll animations
    const handleScroll = () => {
      const elements = document.querySelectorAll(".scroll-animate");
      elements.forEach((el) => {
        const rect = el.getBoundingClientRect();
        const isInView = rect.top <= window.innerHeight * 0.75;
        if (isInView) {
          el.classList.add("animate-in");
        }
      });
    };

    window.addEventListener("scroll", handleScroll);
    handleScroll(); // Initial check

    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  // Function to handle artist selection for modal
  const handleArtistClick = (artist, e) => {
    e.preventDefault();
    setSelectedArtist(artist);
  };

  // Function to close modal
  const closeModal = () => {
    setSelectedArtist(null);
  };

  return (
    <>
      <div className="padding pt-[120px] pb-[30px] bg-black text-[#E6D28C]">
        {/* Hero Section */}
        <div
          className={`transition-all duration-1000 transform ${
            isVisible ? "translate-y-0 opacity-100" : "translate-y-10 opacity-0"
          }`}
        >
          <div className="rounded-3xl h-[300px] md:h-[400px] flex flex-col justify-center items-center font-jetbrains relative overflow-hidden">
            {/* Rich black background base */}
            <div className="absolute inset-0 bg-gradient-to-r from-[#050505] via-[#0a0a0a] to-[#050505] z-0"></div>

            {/* Gold dust effect overlay */}
            <div className="absolute inset-0 z-0">
              <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,_#D4AF37_0%,_transparent_70%)] opacity-[0.03] mix-blend-overlay"></div>
              <div className="absolute top-1/4 left-1/3 w-64 h-64 bg-[radial-gradient(ellipse_at_center,_#E6D28C_0%,_transparent_70%)] opacity-[0.04] mix-blend-overlay"></div>
              <div className="absolute bottom-1/4 right-1/3 w-48 h-48 bg-[radial-gradient(ellipse_at_center,_#D4AF37_0%,_transparent_70%)] opacity-[0.03] mix-blend-overlay"></div>
            </div>

            {/* Enhanced music notes pattern with gold tint */}
            <div className="absolute inset-0 bg-[url('/images/music-notes-pattern.png')] opacity-[0.08] mix-blend-color-dodge z-0"></div>

            {/* Diagonal gold accent */}
            <div className="absolute inset-0 bg-gradient-to-br from-[#D4AF37]/[0.07] via-transparent to-transparent z-0"></div>
            <div className="absolute inset-0 bg-gradient-to-tl from-transparent via-transparent to-[#E6D28C]/[0.05] z-0"></div>

            {/* Subtle vignette effect */}
            <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,_transparent_30%,_#000_100%)] opacity-40 z-0"></div>

            <div className="relative z-10 text-center px-4">
              <h1 className="text-4xl md:text-6xl lg:text-7xl font-bold mb-4 bg-gradient-to-r from-[#E6D28C] to-[#D4AF37] bg-clip-text text-transparent animate-gradient drop-shadow-[0_0_2px_rgba(0,0,0,0.8)]">
                Our Artists
              </h1>
              <p className="text-lg md:text-xl text-[#E6D28C]/80 max-w-3xl mx-auto">
                Discover talented Christian musicians and artists from Myanmar
              </p>
            </div>

            {/* Enhanced animated elements */}
            <div className="absolute top-1/4 left-1/4 w-8 h-8 rounded-full bg-gradient-to-br from-[#E6D28C]/30 to-[#D4AF37]/20 animate-float blur-[1px]"></div>
            <div className="absolute bottom-1/3 right-1/4 w-6 h-6 rounded-full bg-gradient-to-tr from-[#E6D28C]/25 to-[#D4AF37]/15 animate-twinkle blur-[1px]"></div>
            <div className="absolute top-1/3 right-1/3 w-4 h-4 rounded-full bg-gradient-to-bl from-[#E6D28C]/30 to-[#D4AF37]/20 animate-spin-slow blur-[1px]"></div>
            <div
              className="absolute bottom-1/4 left-1/3 w-5 h-5 rounded-full bg-gradient-to-tl from-[#E6D28C]/20 to-[#D4AF37]/10 animate-float blur-[1px]"
              style={{ animationDelay: "1s" }}
            ></div>
            <div
              className="absolute top-2/3 right-1/2 w-3 h-3 rounded-full bg-gradient-to-r from-[#E6D28C]/25 to-[#D4AF37]/15 animate-twinkle blur-[1px]"
              style={{ animationDelay: "0.5s" }}
            ></div>
          </div>
        </div>

        {/* Navigation Tabs */}
        <div className="mt-10 mb-8">
          <div className="flex flex-wrap justify-center gap-4">
            <button
              onClick={() => setActiveTab("artists")}
              className={`px-6 py-3 rounded-full text-base font-bold transition-all duration-300 ${
                activeTab === "artists"
                  ? "bg-gradient-to-r from-[#E6D28C] to-[#D4AF37] text-black shadow-[0_0_15px_rgba(230,210,140,0.3)]"
                  : "bg-black/50 text-[#E6D28C]/80 border border-[#E6D28C]/20 hover:border-[#E6D28C]/40"
              }`}
            >
              Artists
            </button>
            <button
              onClick={() => setActiveTab("spotlight")}
              className={`px-6 py-3 rounded-full text-base font-bold transition-all duration-300 ${
                activeTab === "spotlight"
                  ? "bg-gradient-to-r from-[#E6D28C] to-[#D4AF37] text-black shadow-[0_0_15px_rgba(230,210,140,0.3)]"
                  : "bg-black/50 text-[#E6D28C]/80 border border-[#E6D28C]/20 hover:border-[#E6D28C]/40"
              }`}
            >
              Artist Spotlight
            </button>
            <button
              onClick={() => setActiveTab("testimonials")}
              className={`px-6 py-3 rounded-full text-base font-bold transition-all duration-300 ${
                activeTab === "testimonials"
                  ? "bg-gradient-to-r from-[#E6D28C] to-[#D4AF37] text-black shadow-[0_0_15px_rgba(230,210,140,0.3)]"
                  : "bg-black/50 text-[#E6D28C]/80 border border-[#E6D28C]/20 hover:border-[#E6D28C]/40"
              }`}
            >
              Testimonials
            </button>
            <button
              onClick={() => setActiveTab("events")}
              className={`px-6 py-3 rounded-full text-base font-bold transition-all duration-300 ${
                activeTab === "events"
                  ? "bg-gradient-to-r from-[#E6D28C] to-[#D4AF37] text-black shadow-[0_0_15px_rgba(230,210,140,0.3)]"
                  : "bg-black/50 text-[#E6D28C]/80 border border-[#E6D28C]/20 hover:border-[#E6D28C]/40"
              }`}
            >
              Upcoming Events
            </button>
          </div>
        </div>

        {/* Artists Tab Content */}
        {activeTab === "artists" && (
          <div className="scroll-animate opacity-0 translate-y-10 transition-all duration-1000">
            <div className="bg-[#111] p-6 sm:p-8 rounded-3xl border border-[#E6D28C]/10 shadow-[0_0_15px_rgba(230,210,140,0.1)]">
              <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold mb-6 bg-gradient-to-r from-[#E6D28C] to-[#D4AF37] bg-clip-text text-transparent border-l-4 border-[#D4AF37] pl-4 font-jetbrains">
                Discover Our Artists
              </h2>

              {/* Enhanced Filters & Search */}
              <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-6 mb-8">
                <div className="space-y-4">
                  <div>
                    <h3 className="text-[#E6D28C] font-bold mb-2">Role</h3>
                    <div className="flex gap-2 flex-wrap">
                      {roles.map((r) => (
                        <button
                          key={r}
                          onClick={() => setFilter(r)}
                          className={`px-4 py-1.5 rounded-full text-sm transition-all duration-300 ${
                            filter === r
                              ? "bg-gradient-to-r from-[#E6D28C] to-[#D4AF37] text-black font-bold"
                              : "bg-black/50 text-[#E6D28C]/80 border border-[#E6D28C]/20 hover:border-[#E6D28C]/40"
                          }`}
                        >
                          {r}
                        </button>
                      ))}
                    </div>
                  </div>
                  <div>
                    <h3 className="text-[#E6D28C] font-bold mb-2">Genre</h3>
                    <div className="flex gap-2 flex-wrap">
                      {genres.map((g) => (
                        <button
                          key={g}
                          onClick={() => setGenreFilter(g)}
                          className={`px-4 py-1.5 rounded-full text-sm transition-all duration-300 ${
                            genreFilter === g
                              ? "bg-gradient-to-r from-[#E6D28C] to-[#D4AF37] text-black font-bold"
                              : "bg-black/50 text-[#E6D28C]/80 border border-[#E6D28C]/20 hover:border-[#E6D28C]/40"
                          }`}
                        >
                          {g}
                        </button>
                      ))}
                    </div>
                  </div>
                </div>

                <div className="relative w-full lg:w-64">
                  <input
                    type="text"
                    placeholder="Search artists..."
                    className="w-full pl-10 pr-4 py-3 rounded-full border border-[#E6D28C]/20 bg-black/30 text-[#E6D28C] placeholder-[#E6D28C]/50 focus:outline-none focus:border-[#E6D28C]/50 transition-all duration-300"
                    value={search}
                    onChange={(e) => setSearch(e.target.value)}
                  />
                  <span className="absolute left-3 top-3 text-[#E6D28C]/70">
                    🔍
                  </span>
                </div>
              </div>

              {/* Enhanced Artist Grid  Artist Looping Sections */ }
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
                {filtered.map((artist, index) => (
                  <div
                    key={index}
                    onClick={(e) => handleArtistClick(artist, e)}
                    className="bg-black rounded-xl overflow-hidden border border-[#E6D28C]/20 hover:border-[#E6D28C]/50 hover:shadow-[0_0_15px_rgba(230,210,140,0.2)] transition-all duration-300 transform hover:-translate-y-1 cursor-pointer"
                  >
                    <div className="h-48 bg-gradient-to-b from-[#111] to-black flex items-center justify-center">
                      <div className="w-24 h-24 rounded-full bg-[#E6D28C]/20 flex items-center justify-center overflow-hidden">
                        <img
                          src={artist_1}
                          alt={artist.name}
                          className="w-full h-full object-cover"
                        />
                      </div>
                    </div>
                    <div className="p-4 text-center">
                      <h3 className="text-xl font-bold text-[#E6D28C]">
                        {artist.name}
                      </h3>
                      <p className="text-[#E6D28C]/70 text-sm mt-1">
                        Role: {artist.role}
                      </p>
                      <p className="text-[#E6D28C]/70 text-sm">
                        Genre: {artist.genre}
                      </p>
                      <NavLink to={"/artist-profile/susannamin"}>
                        <button className="mt-4 px-4 py-2 bg-[#111] text-[#E6D28C] rounded-full text-sm border border-[#E6D28C]/30 hover:bg-[#E6D28C] hover:text-black transition-all duration-300">
                          View Profile
                        </button>
                      </NavLink>
                    </div>
                  </div>
                ))}
              </div>

              {filtered.length === 0 && (
                <div className="text-center py-10">
                  <p className="text-[#E6D28C]/70 text-lg">
                    No artists found matching your criteria.
                  </p>
                </div>
              )}
            </div>
          </div>
        )}

        {/* Artist Spotlight Tab Content */}
        {activeTab === "spotlight" && (
          <div className="scroll-animate opacity-0 translate-y-10 transition-all duration-1000">
            <div className="bg-[#111] p-6 sm:p-8 rounded-3xl border border-[#E6D28C]/10 shadow-[0_0_15px_rgba(230,210,140,0.1)]">
              <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold mb-6 bg-gradient-to-r from-[#E6D28C] to-[#D4AF37] bg-clip-text text-transparent border-l-4 border-[#D4AF37] pl-4 font-jetbrains">
                Artist Spotlight
              </h2>

              {featuredArtists.map((artist, index) => (
                <div
                  key={index}
                  className="mb-12 scroll-animate opacity-0 translate-y-10"
                >
                  <div className="bg-black/50 p-6 rounded-xl border border-[#E6D28C]/10 hover:border-[#E6D28C]/30 transition-all duration-300">
                    <div className="flex flex-col md:flex-row gap-8 items-center">
                      <div className="w-full md:w-1/3 flex justify-center">
                        <div className="w-48 h-48 rounded-full bg-[#E6D28C]/20 flex items-center justify-center overflow-hidden border-4 border-[#E6D28C]/30">
                          <img
                            src={artist_1}
                            alt={artist.name}
                            className="w-full h-full object-cover"
                          />
                        </div>
                      </div>
                      <div className="w-full md:w-2/3">
                        <h3 className="text-2xl font-bold text-[#E6D28C] mb-2">
                          {artist.name}
                        </h3>
                        <p className="text-[#E6D28C]/70 mb-1">
                          Role: {artist.role}
                        </p>
                        <p className="text-[#E6D28C]/70 mb-4">
                          Genre: {artist.genre}
                        </p>
                        <p className="text-[#E6D28C]/90 mb-4">{artist.bio}</p>
                        <div className="mb-4">
                          <h4 className="text-[#E6D28C] font-bold mb-2">
                            Achievements:
                          </h4>
                          <ul className="list-disc list-inside text-[#E6D28C]/80">
                            {artist.achievements.map((achievement, i) => (
                              <li key={i}>{achievement}</li>
                            ))}
                          </ul>
                        </div>
                        <Link to={artist.link} className="inline-block">
                          <button className="px-6 py-2 bg-gradient-to-r from-[#E6D28C] to-[#D4AF37] text-black rounded-full font-bold hover:shadow-[0_0_15px_rgba(230,210,140,0.3)] transition-all duration-300">
                            Full Profile
                          </button>
                        </Link>
                      </div>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* Testimonials Tab Content */}
        {activeTab === "testimonials" && (
          <div className="scroll-animate opacity-0 translate-y-10 transition-all duration-1000">
            <div className="bg-[#111] p-6 sm:p-8 rounded-3xl border border-[#E6D28C]/10 shadow-[0_0_15px_rgba(230,210,140,0.1)]">
              <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold mb-6 bg-gradient-to-r from-[#E6D28C] to-[#D4AF37] bg-clip-text text-transparent border-l-4 border-[#D4AF37] pl-4 font-jetbrains">
                Testimonials
              </h2>

              <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mt-8">
                {testimonials.map((testimonial, index) => (
                  <div
                    key={index}
                    className="scroll-animate opacity-0 translate-y-10"
                    style={{ transitionDelay: `${index * 200}ms` }}
                  >
                    <div className="bg-black/50 p-6 rounded-xl border border-[#E6D28C]/10 hover:border-[#E6D28C]/30 transition-all duration-300 h-full flex flex-col">
                      <div className="text-4xl text-[#E6D28C]/30 mb-4">❝</div>
                      <p className="text-[#E6D28C]/90 italic mb-6 flex-grow">
                        {testimonial.quote}
                      </p>
                      <div className="text-[#E6D28C] font-bold">
                        {testimonial.author}
                      </div>
                    </div>
                  </div>
                ))}
              </div>

              <div className="mt-12 text-center scroll-animate opacity-0 translate-y-10">
                <h3 className="text-xl font-bold text-[#E6D28C] mb-4">
                  Would you like to share your experience?
                </h3>
                <button className="px-6 py-3 bg-gradient-to-r from-[#E6D28C] to-[#D4AF37] text-black rounded-full font-bold hover:shadow-[0_0_15px_rgba(230,210,140,0.3)] transition-all duration-300">
                  Submit a Testimonial
                </button>
              </div>
            </div>
          </div>
        )}

        {/* Upcoming Events Tab Content */}
        {activeTab === "events" && (
          <div className="scroll-animate opacity-0 translate-y-10 transition-all duration-1000">
            <div className="bg-[#111] p-6 sm:p-8 rounded-3xl border border-[#E6D28C]/10 shadow-[0_0_15px_rgba(230,210,140,0.1)]">
              <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold mb-6 bg-gradient-to-r from-[#E6D28C] to-[#D4AF37] bg-clip-text text-transparent border-l-4 border-[#D4AF37] pl-4 font-jetbrains">
                Upcoming Events
              </h2>

              <div className="space-y-6 mt-8">
                {upcomingEvents.map((event, index) => (
                  <div
                    key={index}
                    className="scroll-animate opacity-0 translate-y-10"
                    style={{ transitionDelay: `${index * 200}ms` }}
                  >
                    <div className="bg-black/50 p-6 rounded-xl border border-[#E6D28C]/10 hover:border-[#E6D28C]/30 transition-all duration-300">
                      <div className="flex flex-col md:flex-row gap-6">
                        <div className="w-full md:w-1/4">
                          <div className="bg-[#E6D28C]/10 p-4 rounded-lg text-center">
                            <div className="text-[#E6D28C] text-xl font-bold">
                              {event.date}
                            </div>
                          </div>
                        </div>
                        <div className="w-full md:w-3/4">
                          <h3 className="text-xl font-bold text-[#E6D28C] mb-2">
                            {event.title}
                          </h3>
                          <p className="text-[#E6D28C]/70 mb-3">
                            Location: {event.location}
                          </p>
                          <div>
                            <h4 className="text-[#E6D28C] font-bold mb-2">
                              Featured Artists:
                            </h4>
                            <div className="flex flex-wrap gap-2">
                              {event.artists.map((artist, i) => (
                                <span
                                  key={i}
                                  className="px-3 py-1 bg-[#E6D28C]/10 text-[#E6D28C] rounded-full text-sm"
                                >
                                  {artist}
                                </span>
                              ))}
                            </div>
                          </div>
                          <button className="mt-4 px-4 py-2 bg-[#111] text-[#E6D28C] rounded-full text-sm border border-[#E6D28C]/30 hover:bg-[#E6D28C] hover:text-black transition-all duration-300">
                            Event Details
                          </button>
                        </div>
                      </div>
                    </div>
                  </div>
                ))}
              </div>

              <div className="mt-12 text-center scroll-animate opacity-0 translate-y-10">
                <button className="px-6 py-3 bg-gradient-to-r from-[#E6D28C] to-[#D4AF37] text-black rounded-full font-bold hover:shadow-[0_0_15px_rgba(230,210,140,0.3)] transition-all duration-300">
                  View All Events
                </button>
              </div>
            </div>
          </div>
        )}

        {/* Artist Modal */}
        {selectedArtist && (
          <div className="fixed inset-0 bg-black/80 flex items-center justify-center z-50 p-4">
            <div className="bg-[#111] rounded-xl border border-[#E6D28C]/20 max-w-3xl w-full max-h-[90vh] overflow-y-auto">
              <div className="p-6">
                <div className="flex justify-between items-center mb-6">
                  <h2 className="text-2xl font-bold text-[#E6D28C]">
                    {selectedArtist.name}
                  </h2>
                  <button
                    onClick={closeModal}
                    className="text-[#E6D28C]/70 hover:text-[#E6D28C] text-xl"
                  >
                    ✕
                  </button>
                </div>

                <div className="flex flex-col md:flex-row gap-6">
                  <div className="w-full md:w-1/3">
                    <div className="rounded-xl overflow-hidden border border-[#E6D28C]/20">
                      <img
                        src={artist_1}
                        alt={selectedArtist.name}
                        className="w-full h-auto object-cover"
                      />
                    </div>
                  </div>

                  <div className="w-full md:w-2/3">
                    <div className="space-y-4">
                      <div>
                        <h3 className="text-[#E6D28C]/70 text-sm">Role</h3>
                        <p className="text-[#E6D28C]">{selectedArtist.role}</p>
                      </div>

                      <div>
                        <h3 className="text-[#E6D28C]/70 text-sm">Genre</h3>
                        <p className="text-[#E6D28C]">{selectedArtist.genre}</p>
                      </div>

                      <div>
                        <h3 className="text-[#E6D28C]/70 text-sm">Biography</h3>
                        <p className="text-[#E6D28C]">{selectedArtist.bio}</p>
                      </div>

                      <div>
                        <h3 className="text-[#E6D28C]/70 text-sm">
                          Achievements
                        </h3>
                        <ul className="list-disc list-inside text-[#E6D28C]">
                          {selectedArtist.achievements.map((achievement, i) => (
                            <li key={i}>{achievement}</li>
                          ))}
                        </ul>
                      </div>
                    </div>

                    <div className="mt-6">
                      <Link to={selectedArtist.link} className="inline-block">
                        <button className="px-6 py-2 bg-gradient-to-r from-[#E6D28C] to-[#D4AF37] text-black rounded-full font-bold hover:shadow-[0_0_15px_rgba(230,210,140,0.3)] transition-all duration-300">
                          Visit Full Profile
                        </button>
                      </Link>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        )}
      </div>

      {/* Add custom styles for animations */}
      <style jsx="true">{`
        .animate-in {
          opacity: 1 !important;
          transform: translateY(0) !important;
        }
      `}</style>
    </>
  );
}

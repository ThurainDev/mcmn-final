import React, { useState } from "react";
import { NavLink } from "react-router-dom";
import Logo from "../../assets/logo.jpg";
import { Menu, X, Sun, Moon } from "lucide-react";
import { useTheme } from "../../context/ThemeContext";

export default function NavBar_2_Section({ scrolled, isVisible }) {
  const [showMenu, setShowMenu] = useState(false);
  const [showDropdown, setShowDropdown] = useState(false);
  const { isDarkMode, toggleTheme } = useTheme();

  return (
    <>
      <nav
        className={`transition-all duration-300 flex justify-between items-center padding py-2 font-jetbrains
  ${
    scrolled
      ? "bg-light-bg/80 dark:bg-dark-bg/80 backdrop-blur-md shadow-md"
      : "bg-gradient-to-r from-light-bg via-gray-50 to-light-bg dark:from-dark-bg dark:via-[#2C2C2E] dark:to-dark-bg"
  }`}
      >
        {/* Logo */}
        <div
          className={`text-2xl transition-all duration-1000 transform ${
            isVisible ? "translate-y-0 opacity-100" : "translate-y-10 opacity-0"
          }`}
        >
          <NavLink to={"/"}>
            <div className="flex justify-center items-center gap-3 group hover:scale-105 transition-transform duration-300">
              <img
                src={Logo}
                alt="MCMN Logo"
                width={40}
                className="rounded-full border border-transparent group-hover:border-light-accent/50 dark:group-hover:border-dark-accent/50 transition-all duration-300"
              />
              <span className="bg-gradient-to-r from-light-accent to-dark-accent dark:from-dark-accent dark:to-light-accent bg-clip-text text-transparent animate-gradient">
                MCMN
              </span>
            </div>
          </NavLink>
        </div>

        <div className="flex items-center gap-6">
          {/* Theme Toggle Button */}
          <button
            onClick={toggleTheme}
            className="p-2 rounded-full hover:bg-gray-100 dark:hover:bg-[#2C2C2E] transition-colors duration-300"
            aria-label="Toggle theme"
          >
            {isDarkMode ? (
              <Sun className="w-5 h-5 text-light-accent dark:text-dark-accent" />
            ) : (
              <Moon className="w-5 h-5 text-light-accent dark:text-dark-accent" />
            )}
          </button>

          {/* Desktop Menu */}
          <ul className="lg:flex hidden items-center gap-10">
            {/* About */}
            <li className="relative group">
              <NavLink
                to={"/about"}
                className={({ isActive }) =>
                  isActive
                    ? "text-light-accent dark:text-dark-accent font-semibold"
                    : "text-light-text dark:text-dark-text hover:text-light-accent dark:hover:text-dark-accent transition-colors duration-300"
                }
              >
                About
              </NavLink>
              <span className="absolute -bottom-1 left-0 w-0 h-0.5 bg-gradient-to-r from-light-accent to-dark-accent dark:from-dark-accent dark:to-light-accent transition-all duration-300 group-hover:w-full"></span>
            </li>

            {/* What We Provide */}
            <li className="relative group">
              <button
                onClick={() => setShowDropdown(!showDropdown)}
                className="flex items-center gap-1 text-light-text dark:text-dark-text hover:text-light-accent dark:hover:text-dark-accent transition-colors duration-300 focus:outline-none"
              >
                <NavLink
                  to={"/what-we-provide"}
                  className={({ isActive }) =>
                    isActive ? "text-light-accent dark:text-dark-accent font-semibold" : ""
                  }
                >
                  What We Provide
                </NavLink>
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  width="16"
                  height="16"
                  viewBox="0 0 24 24"
                  className={`transform transition-transform duration-300 ${
                    showDropdown ? "rotate-180" : ""
                  }`}
                >
                  <path fill="currentColor" d="m12 15l-5-5h10z" />
                </svg>
              </button>
              <span className="absolute -bottom-1 left-0 w-0 h-0.5 bg-gradient-to-r from-light-accent to-dark-accent dark:from-dark-accent dark:to-light-accent transition-all duration-300 group-hover:w-full"></span>

              {/* Dropdown Menu */}
              {showDropdown && (
                <ul className="absolute bg-light-bg/90 dark:bg-dark-bg/90 backdrop-blur-md mt-2 py-3 px-4 rounded-lg min-w-[230px] border border-light-accent/20 dark:border-dark-accent/20 shadow-[0_5px_15px_rgba(0,0,0,0.3)]">
                  {/* Music Distribution */}
                  <li className="py-1.5 hover:translate-x-1 transition-transform duration-300">
                    <NavLink
                      to={"/music-distribution"}
                      onClick={() => setShowDropdown(false)}
                      className="text-light-text dark:text-dark-text hover:text-light-accent dark:hover:text-dark-accent transition-colors duration-300 flex items-center gap-2"
                    >
                      <span className="w-1.5 h-1.5 rounded-full bg-light-accent/70 dark:bg-dark-accent/70"></span>
                      Music Distribution
                    </NavLink>
                  </li>

                  {/* Cover Song Licence */}
                  <li className="py-1.5 hover:translate-x-1 transition-transform duration-300">
                    <NavLink
                      to={"/cover-song-copyright-licence"}
                      onClick={() => setShowDropdown(false)}
                      className="text-light-text dark:text-dark-text hover:text-light-accent dark:hover:text-dark-accent transition-colors duration-300 flex items-center gap-2"
                    >
                      <span className="w-1.5 h-1.5 rounded-full bg-light-accent/70 dark:bg-dark-accent/70"></span>
                      Cover Song Licence
                    </NavLink>
                  </li>

                  {/* Church Licence */}
                  <li className="py-1.5 hover:translate-x-1 transition-transform duration-300">
                    <NavLink
                      to={"/church-copyright-licence"}
                      onClick={() => setShowDropdown(false)}
                      className="text-light-text dark:text-dark-text hover:text-light-accent dark:hover:text-dark-accent transition-colors duration-300 flex items-center gap-2"
                    >
                      <span className="w-1.5 h-1.5 rounded-full bg-light-accent/70 dark:bg-dark-accent/70"></span>
                      Church Licence
                    </NavLink>
                  </li>

                  {/* Music School */}
                  <li className="py-1.5 hover:translate-x-1 transition-transform duration-300">
                    <NavLink
                      to={"/music-school"}
                      onClick={() => setShowDropdown(false)}
                      className="text-light-text dark:text-dark-text hover:text-light-accent dark:hover:text-dark-accent transition-colors duration-300 flex items-center gap-2"
                    >
                      <span className="w-1.5 h-1.5 rounded-full bg-light-accent/70 dark:bg-dark-accent/70"></span>
                      Music School
                    </NavLink>
                  </li>

                  {/* Create Song */}
                  <li className="py-1.5 hover:translate-x-1 transition-transform duration-300">
                    <NavLink
                      to={"/create-song"}
                      onClick={() => setShowDropdown(false)}
                      className="text-light-text dark:text-dark-text hover:text-light-accent dark:hover:text-dark-accent transition-colors duration-300 flex items-center gap-2"
                    >
                      <span className="w-1.5 h-1.5 rounded-full bg-light-accent/70 dark:bg-dark-accent/70"></span>
                      Create Song
                    </NavLink>
                  </li>
                </ul>
              )}
            </li>

            {/* Artist */}
            <li className="relative group">
              <NavLink
                to={"/artist"}
                className={({ isActive }) =>
                  isActive
                    ? "text-light-accent dark:text-dark-accent font-semibold"
                    : "text-light-text dark:text-dark-text hover:text-light-accent dark:hover:text-dark-accent transition-colors duration-300"
                }
              >
                Artist
              </NavLink>
              <span className="absolute -bottom-1 left-0 w-0 h-0.5 bg-gradient-to-r from-light-accent to-dark-accent dark:from-dark-accent dark:to-light-accent transition-all duration-300 group-hover:w-full"></span>
            </li>

            {/* Song */}
            <li className="relative group">
              <NavLink
                to={"/song"}
                className={({ isActive }) =>
                  isActive
                    ? "text-light-accent dark:text-dark-accent font-semibold"
                    : "text-light-text dark:text-dark-text hover:text-light-accent dark:hover:text-dark-accent transition-colors duration-300"
                }
              >
                Song
              </NavLink>
              <span className="absolute -bottom-1 left-0 w-0 h-0.5 bg-gradient-to-r from-light-accent to-dark-accent dark:from-dark-accent dark:to-light-accent transition-all duration-300 group-hover:w-full"></span>
            </li>

            {/* Organization */}
            <li className="relative group">
              <NavLink
                to={"/organization"}
                className={({ isActive }) =>
                  isActive
                    ? "text-light-accent dark:text-dark-accent font-semibold"
                    : "text-light-text dark:text-dark-text hover:text-light-accent dark:hover:text-dark-accent transition-colors duration-300"
                }
              >
                Organization
              </NavLink>
              <span className="absolute -bottom-1 left-0 w-0 h-0.5 bg-gradient-to-r from-light-accent to-dark-accent dark:from-dark-accent dark:to-light-accent transition-all duration-300 group-hover:w-full"></span>
            </li>

            {/* Contact */}
            <li className="relative group">
              <NavLink
                to={"/contact"}
                className={({ isActive }) =>
                  isActive
                    ? "text-light-accent dark:text-dark-accent font-semibold"
                    : "text-light-text dark:text-dark-text hover:text-light-accent dark:hover:text-dark-accent transition-colors duration-300"
                }
              >
                Contact
              </NavLink>
              <span className="absolute -bottom-1 left-0 w-0 h-0.5 bg-gradient-to-r from-light-accent to-dark-accent dark:from-dark-accent dark:to-light-accent transition-all duration-300 group-hover:w-full"></span>
            </li>
          </ul>

          {/* Mobile Menu */}
          {showMenu && (
            <ul
              className="lg:hidden fixed left-0 right-0 top-[96px] bg-light-bg/95 dark:bg-dark-bg/95 backdrop-blur-md p-5 flex flex-col gap-5 font-jetbrains
        border-t border-light-accent/20 dark:border-dark-accent/20 shadow-lg"
            >
              {/* About */}
              <li className="border-b border-light-accent/10 dark:border-dark-accent/10 pb-2">
                <NavLink
                  to={"/about"}
                  onClick={() => setShowMenu(false)}
                  className={({ isActive }) =>
                    isActive
                      ? "text-light-accent dark:text-dark-accent font-semibold"
                      : "text-light-text dark:text-dark-text hover:text-light-accent dark:hover:text-dark-accent transition-colors duration-300"
                  }
                >
                  About
                </NavLink>
              </li>

              {/* What We Provide */}
              <li className="border-b border-light-accent/10 dark:border-dark-accent/10 pb-2">
                <NavLink
                  to={"/what-we-provide"}
                  onClick={() => setShowMenu(false)}
                  className={({ isActive }) =>
                    isActive
                      ? "text-light-accent dark:text-dark-accent font-semibold"
                      : "text-light-text dark:text-dark-text hover:text-light-accent dark:hover:text-dark-accent transition-colors duration-300"
                  }
                >
                  What We Provide
                </NavLink>
              </li>

              {/* Artist */}
              <li className="border-b border-light-accent/10 dark:border-dark-accent/10 pb-2">
                <NavLink
                  to={"/artist"}
                  onClick={() => setShowMenu(false)}
                  className={({ isActive }) =>
                    isActive
                      ? "text-light-accent dark:text-dark-accent font-semibold"
                      : "text-light-text dark:text-dark-text hover:text-light-accent dark:hover:text-dark-accent transition-colors duration-300"
                  }
                >
                  Artist
                </NavLink>
              </li>

              {/* Song */}
              <li className="border-b border-light-accent/10 dark:border-dark-accent/10 pb-2">
                <NavLink
                  to={"/song"}
                  onClick={() => setShowMenu(false)}
                  className={({ isActive }) =>
                    isActive
                      ? "text-light-accent dark:text-dark-accent font-semibold"
                      : "text-light-text dark:text-dark-text hover:text-light-accent dark:hover:text-dark-accent transition-colors duration-300"
                  }
                >
                  Song
                </NavLink>
              </li>

              {/* Organization */}
              <li className="border-b border-light-accent/10 dark:border-dark-accent/10 pb-2">
                <NavLink
                  to={"/organization"}
                  onClick={() => setShowMenu(false)}
                  className={({ isActive }) =>
                    isActive
                      ? "text-light-accent dark:text-dark-accent font-semibold"
                      : "text-light-text dark:text-dark-text hover:text-light-accent dark:hover:text-dark-accent transition-colors duration-300"
                  }
                >
                  Organization
                </NavLink>
              </li>

              {/* Contact */}
              <li>
                <NavLink
                  to={"/contact"}
                  onClick={() => setShowMenu(false)}
                  className={({ isActive }) =>
                    isActive
                      ? "text-light-accent dark:text-dark-accent font-semibold"
                      : "text-light-text dark:text-dark-text hover:text-light-accent dark:hover:text-dark-accent transition-colors duration-300"
                  }
                >
                  Contact
                </NavLink>
              </li>
            </ul>
          )}

          {/* Menu Icon */}
          <button
            onClick={() => setShowMenu(!showMenu)}
            className="lg:hidden block text-light-text dark:text-dark-text hover:text-light-accent dark:hover:text-dark-accent transition-colors duration-300"
          >
            {showMenu ? (
              <X
                size={24}
                className="animate-twinkle"
                style={{ animationDuration: "1s" }}
              />
            ) : (
              <Menu
                size={24}
                className="hover:scale-110 transition-transform duration-300"
              />
            )}
          </button>
        </div>
      </nav>
    </>
  );
}

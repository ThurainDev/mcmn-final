import React from "react";
import { NavLink } from "react-router-dom";

export default function Music_School_Section() {
  return (
    <>
      <div
        id="music-school"
        className="scroll-animate opacity-0 translate-y-10"
      >
        <div className="bg-light-bg/50 dark:bg-dark-bg/50 backdrop-blur-sm p-6 sm:p-8 rounded-3xl border border-light-accent/10 dark:border-dark-accent/10 shadow-[0_0_15px_rgba(0,0,0,0.1)]">
          <h2 className="text-2xl sm:text-3xl font-bold mb-4 bg-gradient-to-r from-light-accent to-dark-accent bg-clip-text text-transparent border-l-4 border-light-accent dark:border-dark-accent pl-4 font-jetbrains">
            Music School
          </h2>
          <p className="text-light-text/80 dark:text-dark-text/80 mt-4 font-jetbrains text-sm sm:text-base leading-relaxed">
            Our music school offers comprehensive training programs for worship
            musicians, from beginners to advanced levels. Learn from experienced
            professionals and develop your skills in a supportive environment.
          </p>

          <div className="mt-6 grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="bg-light-bg/30 dark:bg-dark-bg/30 p-5 rounded-xl border border-light-accent/5 dark:border-dark-accent/5 hover:border-light-accent/20 dark:hover:border-dark-accent/20 transition-all duration-300 hover:shadow-[0_0_10px_rgba(0,0,0,0.1)]">
              <div className="text-2xl mb-2">🎸</div>
              <h3 className="text-xl font-bold text-light-text dark:text-dark-text mb-2">
                Instrument Training
              </h3>
              <p className="text-light-text/80 dark:text-dark-text/80 text-sm">
                Professional instruction in guitar, piano, drums, bass, and
                vocals for worship ministry.
              </p>
            </div>
            <div className="bg-light-bg/30 dark:bg-dark-bg/30 p-5 rounded-xl border border-light-accent/5 dark:border-dark-accent/5 hover:border-light-accent/20 dark:hover:border-dark-accent/20 transition-all duration-300 hover:shadow-[0_0_10px_rgba(0,0,0,0.1)]">
              <div className="text-2xl mb-2">🎚️</div>
              <h3 className="text-xl font-bold text-light-text dark:text-dark-text mb-2">
                Music Production
              </h3>
              <p className="text-light-text/80 dark:text-dark-text/80 text-sm">
                Learn recording, mixing, and mastering techniques for
                professional-quality music production.
              </p>
            </div>
            <div className="bg-light-bg/30 dark:bg-dark-bg/30 p-5 rounded-xl border border-light-accent/5 dark:border-dark-accent/5 hover:border-light-accent/20 dark:hover:border-dark-accent/20 transition-all duration-300 hover:shadow-[0_0_10px_rgba(0,0,0,0.1)]">
              <div className="text-2xl mb-2">📝</div>
              <h3 className="text-xl font-bold text-light-text dark:text-dark-text mb-2">
                Songwriting
              </h3>
              <p className="text-light-text/80 dark:text-dark-text/80 text-sm">
                Develop your songwriting skills with guidance on lyrics, melody,
                harmony, and arrangement.
              </p>
            </div>
            <div className="bg-light-bg/30 dark:bg-dark-bg/30 p-5 rounded-xl border border-light-accent/5 dark:border-dark-accent/5 hover:border-light-accent/20 dark:hover:border-dark-accent/20 transition-all duration-300 hover:shadow-[0_0_10px_rgba(0,0,0,0.1)]">
              <div className="text-2xl mb-2">🎵</div>
              <h3 className="text-xl font-bold text-light-text dark:text-dark-text mb-2">
                Worship Leading
              </h3>
              <p className="text-light-text/80 dark:text-dark-text/80 text-sm">
                Master the art of leading worship, including team dynamics,
                song selection, and spiritual leadership.
              </p>
            </div>
          </div>

          <div className="mt-8 flex justify-center">
            <NavLink to="/music-school">
              <button className="bg-gradient-to-r from-light-accent to-dark-accent text-black px-6 py-3 rounded-full text-base font-bold hover:shadow-[0_0_15px_rgba(0,0,0,0.2)] transition-all duration-300 transform hover:scale-105">
                Learn More
              </button>
            </NavLink>
          </div>
        </div>
      </div>
    </>
  );
}

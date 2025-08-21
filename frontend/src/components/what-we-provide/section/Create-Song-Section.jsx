import React from "react";
import { NavLink } from "react-router-dom";

export default function Create_Song_Section() {
  return (
    <>
      <div id="create-song" className="scroll-animate opacity-0 translate-y-10">
        <div className="bg-light-bg/50 dark:bg-dark-bg/50 backdrop-blur-sm p-6 sm:p-8 rounded-3xl border border-light-accent/10 dark:border-dark-accent/10 shadow-[0_0_15px_rgba(0,0,0,0.1)]">
          <h2 className="text-2xl sm:text-3xl font-bold mb-4 bg-gradient-to-r from-light-accent to-dark-accent bg-clip-text text-transparent border-l-4 border-light-accent dark:border-dark-accent pl-4 font-jetbrains">
            Create Song
          </h2>
          <p className="text-light-text/80 dark:text-dark-text/80 mt-4 font-jetbrains text-sm sm:text-base leading-relaxed">
            Our song creation service pairs you with professional songwriters,
            producers, and musicians to bring your musical vision to life.
            Whether you need a complete song from scratch or help finishing an
            existing project, our team will work with you every step of the way.
          </p>

          <div className="mt-6 space-y-4">
            <div className="flex items-start">
              <div className="text-light-accent dark:text-dark-accent mr-3 mt-1">✓</div>
              <div>
                <h3 className="text-lg font-bold text-light-text dark:text-dark-text">
                  Custom Songwriting
                </h3>
                <p className="text-light-text/80 dark:text-dark-text/80 text-sm">
                  Professional songwriters will craft lyrics and melodies that
                  match your vision and message.
                </p>
              </div>
            </div>
            <div className="flex items-start">
              <div className="text-light-accent dark:text-dark-accent mr-3 mt-1">✓</div>
              <div>
                <h3 className="text-lg font-bold text-light-text dark:text-dark-text">
                  Full Production
                </h3>
                <p className="text-light-text/80 dark:text-dark-text/80 text-sm">
                  Complete arrangement, recording, mixing, and mastering
                  services with professional musicians.
                </p>
              </div>
            </div>
            <div className="flex items-start">
              <div className="text-light-accent dark:text-dark-accent mr-3 mt-1">✓</div>
              <div>
                <h3 className="text-lg font-bold text-light-text dark:text-dark-text">
                  Collaborative Process
                </h3>
                <p className="text-light-text/80 dark:text-dark-text/80 text-sm">
                  Work directly with our creative team throughout the entire
                  process with regular feedback opportunities.
                </p>
              </div>
            </div>
            <div className="flex items-start">
              <div className="text-[#D4AF37] mr-3 mt-1">✓</div>
              <div>
                <h3 className="text-lg font-bold text-[#E6D28C]">
                  Full Rights
                </h3>
                <p className="text-[#E6D28C]/80 text-sm">
                  You retain full ownership of your finished song with clear
                  copyright documentation.
                </p>
              </div>
            </div>
          </div>

          <div className="mt-8 flex justify-center">
            <NavLink to="/create-song">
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

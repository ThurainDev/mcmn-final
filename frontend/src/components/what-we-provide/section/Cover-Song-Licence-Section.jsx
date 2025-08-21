import React from "react";
import { NavLink } from "react-router-dom";

export default function Cover_Song_Licence_Section() {
  return (
    <>
      <div
        id="cover-song-licence"
        className="scroll-animate opacity-0 translate-y-10"
      >
        <div className="bg-light-bg/50 dark:bg-dark-bg/50 backdrop-blur-sm p-6 sm:p-8 rounded-3xl border border-light-accent/10 dark:border-dark-accent/10 shadow-[0_0_15px_rgba(0,0,0,0.1)]">
          <h2 className="text-2xl sm:text-3xl font-bold mb-4 bg-gradient-to-r from-light-accent to-dark-accent bg-clip-text text-transparent border-l-4 border-light-accent dark:border-dark-accent pl-4 font-jetbrains">
            Cover Song Licence
          </h2>
          <p className="text-light-text/80 dark:text-dark-text/80 mt-4 font-jetbrains text-sm sm:text-base leading-relaxed">
            Our cover song licensing service helps you legally record and
            distribute cover versions of your favorite songs. We handle all the
            necessary permissions and royalty payments, ensuring you can share
            your music without any copyright concerns.
          </p>

          <div className="mt-6 space-y-4">
            <div className="flex items-start">
              <div className="text-light-accent dark:text-dark-accent mr-3 mt-1">✓</div>
              <div>
                <h3 className="text-lg font-bold text-light-text dark:text-dark-text">
                  Legal Protection
                </h3>
                <p className="text-light-text/80 dark:text-dark-text/80 text-sm">
                  Ensure your cover songs are fully licensed and protected from
                  copyright claims.
                </p>
              </div>
            </div>
            <div className="flex items-start">
              <div className="text-light-accent dark:text-dark-accent mr-3 mt-1">✓</div>
              <div>
                <h3 className="text-lg font-bold text-light-text dark:text-dark-text">
                  Royalty Management
                </h3>
                <p className="text-light-text/80 dark:text-dark-text/80 text-sm">
                  We handle all royalty calculations and payments to original
                  songwriters and publishers.
                </p>
              </div>
            </div>
            <div className="flex items-start">
              <div className="text-light-accent dark:text-dark-accent mr-3 mt-1">✓</div>
              <div>
                <h3 className="text-lg font-bold text-light-text dark:text-dark-text">
                  Streamlined Process
                </h3>
                <p className="text-light-text/80 dark:text-dark-text/80 text-sm">
                  Simple application process with quick turnaround times for
                  licensing approval.
                </p>
              </div>
            </div>
            <div className="flex items-start">
              <div className="text-[#D4AF37] mr-3 mt-1">✓</div>
              <div>
                <h3 className="text-lg font-bold text-[#E6D28C]">
                  Distribution Ready
                </h3>
                <p className="text-[#E6D28C]/80 text-sm">
                  Licensed covers can be immediately distributed through our
                  music distribution service.
                </p>
              </div>
            </div>
          </div>

          <div className="mt-8 flex justify-center">
            <NavLink to="/cover-song-copyright-licence">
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

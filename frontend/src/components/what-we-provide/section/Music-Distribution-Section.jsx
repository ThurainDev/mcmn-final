import React from "react";
import { NavLink } from "react-router-dom";

export default function Music_Distribution_Section() {
  return (
    <>
      <div
        id="music-distribution"
        className="scroll-animate opacity-0 translate-y-10"
      >
        <div className="bg-light-bg/50 dark:bg-dark-bg/50 backdrop-blur-sm p-6 sm:p-8 rounded-3xl border border-light-accent/10 dark:border-dark-accent/10 shadow-[0_0_15px_rgba(0,0,0,0.1)]">
          <h2 className="text-2xl sm:text-3xl font-bold mb-4 bg-gradient-to-r from-light-accent to-dark-accent bg-clip-text text-transparent border-l-4 border-light-accent dark:border-dark-accent pl-4 font-jetbrains">
            Music Distribution
          </h2>
          <p className="text-light-text/80 dark:text-dark-text/80 mt-4 font-jetbrains text-sm sm:text-base leading-relaxed">
            Get your music on all major streaming platforms and reach a global
            audience. Our distribution service ensures your music is available
            on Spotify, Apple Music, YouTube Music, Amazon Music, and more.
          </p>

          <div className="mt-6 grid grid-cols-1 md:grid-cols-2 gap-4">
            <div className="bg-light-bg/30 dark:bg-dark-bg/30 p-4 rounded-xl border border-light-accent/5 dark:border-dark-accent/5 hover:border-light-accent/20 dark:hover:border-dark-accent/20 transition-all duration-300">
              <h3 className="text-light-text dark:text-dark-text font-bold mb-2">Global Reach</h3>
              <p className="text-light-text/70 dark:text-dark-text/70 text-sm">
                Distribution to Spotify, Apple Music, YouTube Music, Amazon
                Music, and 150+ platforms worldwide.
              </p>
            </div>
            <div className="bg-light-bg/30 dark:bg-dark-bg/30 p-4 rounded-xl border border-light-accent/5 dark:border-dark-accent/5 hover:border-light-accent/20 dark:hover:border-dark-accent/20 transition-all duration-300">
              <h3 className="text-light-text dark:text-dark-text font-bold mb-2">
                Artist-Friendly Terms
              </h3>
              <p className="text-light-text/70 dark:text-dark-text/70 text-sm">
                Keep 100% ownership of your music with transparent revenue
                sharing and no hidden fees.
              </p>
            </div>
            <div className="bg-light-bg/30 dark:bg-dark-bg/30 p-4 rounded-xl border border-light-accent/5 dark:border-dark-accent/5 hover:border-light-accent/20 dark:hover:border-dark-accent/20 transition-all duration-300">
              <h3 className="text-light-text dark:text-dark-text font-bold mb-2">
                Marketing Support
              </h3>
              <p className="text-light-text/70 dark:text-dark-text/70 text-sm">
                Promotional assistance to help your music reach the right
                audience and maximize impact.
              </p>
            </div>
            <div className="bg-light-bg/30 dark:bg-dark-bg/30 p-4 rounded-xl border border-light-accent/5 dark:border-dark-accent/5 hover:border-light-accent/20 dark:hover:border-dark-accent/20 transition-all duration-300">
              <h3 className="text-light-text dark:text-dark-text font-bold mb-2">
                Detailed Analytics
              </h3>
              <p className="text-light-text/70 dark:text-dark-text/70 text-sm">
                Access comprehensive streaming data and audience insights to
                grow your ministry.
              </p>
            </div>
          </div>

          <div className="mt-8 flex justify-center">
            <NavLink to="/music-distribution">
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

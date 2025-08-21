import React from "react";
import { NavLink } from "react-router-dom";

export default function Church_Licence_Section() {
  return (
    <>
      <div
        id="church-licence"
        className="scroll-animate opacity-0 translate-y-10"
      >
        <div className="bg-light-bg/50 dark:bg-dark-bg/50 backdrop-blur-sm p-6 sm:p-8 rounded-3xl border border-light-accent/10 dark:border-dark-accent/10 shadow-[0_0_15px_rgba(0,0,0,0.1)]">
          <h2 className="text-2xl sm:text-3xl font-bold mb-4 bg-gradient-to-r from-light-accent to-dark-accent bg-clip-text text-transparent border-l-4 border-light-accent dark:border-dark-accent pl-4 font-jetbrains">
            Church Licence
          </h2>
          <p className="text-light-text/80 dark:text-dark-text/80 mt-4 font-jetbrains text-sm sm:text-base leading-relaxed">
            Our church licensing program provides comprehensive coverage for
            worship ministries to legally use, perform, and adapt songs in
            church services, events, and recordings. We offer flexible options
            to suit churches of all sizes.
          </p>

          <div className="mt-6 grid grid-cols-1 md:grid-cols-2 gap-4">
            <div className="bg-light-bg/30 dark:bg-dark-bg/30 p-4 rounded-xl border border-light-accent/5 dark:border-dark-accent/5 hover:border-light-accent/20 dark:hover:border-dark-accent/20 transition-all duration-300">
              <h3 className="text-light-text dark:text-dark-text font-bold mb-2">
                Worship Services
              </h3>
              <p className="text-light-text/70 dark:text-dark-text/70 text-sm">
                License to perform songs during church services, including
                live streaming and recording.
              </p>
            </div>
            <div className="bg-light-bg/30 dark:bg-dark-bg/30 p-4 rounded-xl border border-light-accent/5 dark:border-dark-accent/5 hover:border-light-accent/20 dark:hover:border-dark-accent/20 transition-all duration-300">
              <h3 className="text-light-text dark:text-dark-text font-bold mb-2">
                Special Events
              </h3>
              <p className="text-light-text/70 dark:text-dark-text/70 text-sm">
                Coverage for concerts, conferences, and other church events
                throughout the year.
              </p>
            </div>
            <div className="bg-light-bg/30 dark:bg-dark-bg/30 p-4 rounded-xl border border-light-accent/5 dark:border-dark-accent/5 hover:border-light-accent/20 dark:hover:border-dark-accent/20 transition-all duration-300">
              <h3 className="text-light-text dark:text-dark-text font-bold mb-2">
                Digital Content
              </h3>
              <p className="text-light-text/70 dark:text-dark-text/70 text-sm">
                Permission to record and share worship songs on church websites,
                social media, and apps.
              </p>
            </div>
            <div className="bg-light-bg/30 dark:bg-dark-bg/30 p-4 rounded-xl border border-light-accent/5 dark:border-dark-accent/5 hover:border-light-accent/20 dark:hover:border-dark-accent/20 transition-all duration-300">
              <h3 className="text-light-text dark:text-dark-text font-bold mb-2">
                Song Adaptation
              </h3>
              <p className="text-light-text/70 dark:text-dark-text/70 text-sm">
                Rights to translate, arrange, and adapt songs for your specific
                ministry needs.
              </p>
            </div>
          </div>

          <div className="mt-8 flex justify-center">
            <NavLink to="/church-copyright-licence">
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

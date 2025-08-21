import React from "react";
import { NavLink } from "react-router-dom";

export default function Consultation_Services_Section() {
  return (
    <>
      <div id="consultation-services" className="scroll-animate opacity-0 translate-y-10">
        <div className="bg-light-bg/50 dark:bg-dark-bg/50 backdrop-blur-sm p-6 sm:p-8 rounded-3xl border border-light-accent/10 dark:border-dark-accent/10 shadow-[0_0_15px_rgba(0,0,0,0.1)]">
          <h2 className="text-2xl sm:text-3xl font-bold mb-4 bg-gradient-to-r from-light-accent to-dark-accent bg-clip-text text-transparent border-l-4 border-light-accent dark:border-dark-accent pl-4 font-jetbrains">
            Consultation Services
          </h2>
          <p className="text-light-text/80 dark:text-dark-text/80 mt-4 font-jetbrains text-sm sm:text-base leading-relaxed">
            Our consultation services provide expert guidance on music licensing,
            copyright, and business strategy. Whether you're an artist, church,
            or organization, we'll help you navigate the complex world of music
            rights and maximize your creative potential.
          </p>

          <div className="mt-6 space-y-4">
            <div className="flex items-start">
              <div className="text-light-accent dark:text-dark-accent mr-3 mt-1">✓</div>
              <div>
                <h3 className="text-lg font-bold text-light-text dark:text-dark-text">
                  Music Rights Consultation
                </h3>
                <p className="text-light-text/80 dark:text-dark-text/80 text-sm">
                  Expert advice on copyright, licensing, and royalty management
                  for your music.
                </p>
              </div>
            </div>
            <div className="flex items-start">
              <div className="text-light-accent dark:text-dark-accent mr-3 mt-1">✓</div>
              <div>
                <h3 className="text-lg font-bold text-light-text dark:text-dark-text">
                  Business Strategy
                </h3>
                <p className="text-light-text/80 dark:text-dark-text/80 text-sm">
                  Guidance on monetization, marketing, and growth strategies for
                  your music career or organization.
                </p>
              </div>
            </div>
            <div className="flex items-start">
              <div className="text-light-accent dark:text-dark-accent mr-3 mt-1">✓</div>
              <div>
                <h3 className="text-lg font-bold text-light-text dark:text-dark-text">
                  Legal Support
                </h3>
                <p className="text-light-text/80 dark:text-dark-text/80 text-sm">
                  Assistance with contracts, agreements, and legal documentation
                  for your music projects.
                </p>
              </div>
            </div>
          </div>

          <div className="mt-8 flex justify-center">
            <NavLink to="/consultation-services">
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

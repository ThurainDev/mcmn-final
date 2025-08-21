import React from "react";
import { NavLink } from "react-router-dom";

export default function Call_To_Action_Section() {
  return (
    <>
      <div id="call-to-action" className="scroll-animate opacity-0 translate-y-10">
        <div className="bg-light-bg/50 dark:bg-dark-bg/50 backdrop-blur-sm p-6 sm:p-8 rounded-3xl border border-light-accent/10 dark:border-dark-accent/10 shadow-[0_0_15px_rgba(0,0,0,0.1)]">
          <h2 className="text-2xl sm:text-3xl font-bold mb-4 bg-gradient-to-r from-light-accent to-dark-accent bg-clip-text text-transparent border-l-4 border-light-accent dark:border-dark-accent pl-4 font-jetbrains">
            Ready to Get Started?
          </h2>
          <p className="text-light-text/80 dark:text-dark-text/80 mt-4 font-jetbrains text-sm sm:text-base leading-relaxed">
            Take the next step in your musical journey. Whether you need music
            distribution, licensing, or consultation services, we're here to help
            you succeed. Contact us today to learn more about our services and
            how we can support your goals.
          </p>

          <div className="mt-8 flex flex-col sm:flex-row justify-center gap-4">
            <NavLink to="/contact">
              <button className="w-full sm:w-auto bg-gradient-to-r from-light-accent to-dark-accent text-black px-6 py-3 rounded-full text-base font-bold hover:shadow-[0_0_15px_rgba(0,0,0,0.2)] transition-all duration-300 transform hover:scale-105">
                Contact Us
              </button>
            </NavLink>
            <NavLink to="/services">
              <button className="w-full sm:w-auto bg-transparent border border-light-accent dark:border-dark-accent text-light-accent dark:text-dark-accent px-6 py-3 rounded-full text-base font-bold hover:bg-light-accent/10 dark:hover:bg-dark-accent/10 transition-all duration-300">
                View Services
              </button>
            </NavLink>
          </div>
        </div>
      </div>
    </>
  );
}

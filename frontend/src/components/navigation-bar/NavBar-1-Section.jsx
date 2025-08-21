import React from "react";

export default function NavBar_1_Section({ scrolled, setShowSignUpBox }) {
  return (
    <>
      <div
        className={`transition-all duration-300 flex items-center justify-end gap-6 padding py-2 font-jetbrains
    ${
      scrolled
        ? "bg-light-bg/90 dark:bg-dark-bg/90 backdrop-blur-sm text-light-text dark:text-dark-text"
        : "bg-light-bg dark:bg-dark-bg text-light-text dark:text-dark-text"
    }`}
      >
        <ul className="flex items-center gap-3 md:gap-6">
          {/* Mail */}
          <div className="flex items-center gap-1 group">
            <svg
              xmlns="http://www.w3.org/2000/svg"
              width="24"
              height="24"
              viewBox="0 0 24 24"
              className="transition-transform duration-300 group-hover:scale-110 group-hover:text-light-accent dark:group-hover:text-dark-accent"
            >
              <path
                fill="currentColor"
                d="M10 10 H 90 V 90 H 10 Z"
              />
            </svg>
            <li className="text-xs md:text-sm text-light-secondary dark:text-dark-secondary hover:text-light-accent dark:hover:text-dark-accent transition-colors duration-300">
              mcmn-mm@gmail.com
            </li>
          </div>

          {/* Phone */}
          <div className="flex items-center gap-1 group">
            <svg
              xmlns="http://www.w3.org/2000/svg"
              width="24"
              height="24"
              viewBox="0 0 24 24"
              className="transition-transform duration-300 group-hover:scale-110 group-hover:text-light-accent dark:group-hover:text-dark-accent"
            >
              <path
                fill="currentColor"
                d="M18.93 20q-2.528 0-5.184-1.266t-4.935-3.555t-3.545-4.935T4 5.07q0-.458.3-.763T5.05 4h2.473q.408 0 .712.257t.411.659L9.142 7.3q.07.42-.025.733t-.333.513L6.59 10.592q.616 1.117 1.361 2.076t1.59 1.817q.87.87 1.874 1.62q1.004.749 2.204 1.414l2.139-2.177q.244-.263.549-.347q.304-.083.674-.033l2.103.43q.408.1.662.411t.254.712v2.435q0 .45-.306.75t-.763.3M6.12 9.654l1.92-1.765q.095-.077.124-.212q.03-.135-.01-.25l-.443-2.12q-.039-.153-.135-.23T7.327 5H5.275q-.115 0-.192.077t-.077.192q.029 1.025.321 2.14t.794 2.245m8.45 8.334q1.014.502 2.16.743q1.148.24 2 .257q.115 0 .192-.077T19 18.72v-2.008q0-.153-.077-.25q-.077-.096-.23-.134l-1.85-.379q-.116-.039-.203-.01q-.086.03-.182.125zm0 0"
              />
            </svg>
            <li className="text-xs md:text-sm text-light-secondary dark:text-dark-secondary hover:text-light-accent dark:hover:text-dark-accent transition-colors duration-300">
              +959 111 222 333
            </li>
          </div>

          {/* Sign Up */}
          <button
            onClick={() => setShowSignUpBox(true)}
            className="bg-gradient-to-r from-light-accent to-dark-accent dark:from-dark-accent dark:to-light-accent text-light-bg dark:text-dark-bg px-2 py-0.5 sm:px-2.5 sm:py-1 md:px-3 md:py-1.5 lg:px-4 lg:py-2 
            rounded-lg sm:rounded-xl text-xs sm:text-sm md:text-base font-medium sm:font-semibold hover:shadow-[0_0_15px_rgba(203,174,125,0.3)] dark:hover:shadow-[0_0_15px_rgba(184,157,104,0.3)] transition-all duration-300 transform hover:scale-105 
            focus:outline-none focus:ring-2 focus:ring-light-accent dark:focus:ring-dark-accent focus:ring-offset-2 focus:ring-offset-light-bg dark:focus:ring-offset-dark-bg"
          >
            Sign Up
          </button>
        </ul>
      </div>
    </>
  );
}

import React from "react";

export default function Upcoming_Events_Section() {
  return (
    <>
      <div className="mt-16">
        <div className="bg-gradient-to-b from-light-bg/50 to-dark-bg/50 dark:from-dark-bg/50 dark:to-light-bg/50 rounded-3xl p-5 sm:p-8 border border-light-accent/20 dark:border-dark-accent/20 shadow-[0_0_10px_rgba(0,0,0,0.1)] transition-all duration-500">
          <div className="border-light-accent dark:border-dark-accent border-t-2">
            {/* Title */}
            <div className="m-5 flex flex-col items-center text-center">
              <p className="text-light-accent dark:text-dark-accent font-jetbrains tracking-wider drop-shadow-md">
                MARK YOUR CALENDAR
              </p>
              <h1 className="text-light-text dark:text-dark-text text-2xl sm:text-3xl pt-2 font-jetbrains font-bold bg-gradient-to-r from-light-accent to-dark-accent dark:from-dark-accent dark:to-light-accent bg-clip-text text-transparent drop-shadow-lg">
                Upcoming Events & Workshops
              </h1>
              <p className="text-light-text/80 dark:text-dark-text/80 mt-3 max-w-3xl font-jetbrains">
                Join us for special events, workshops, and performances
                throughout the year. These events provide valuable learning
                opportunities and chances to showcase your talents.
              </p>
            </div>

            {/* Events Grid */}
            <div className="mt-8 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {/* Event 1 */}
              <div className="bg-light-bg/30 dark:bg-dark-bg/30 rounded-3xl overflow-hidden border border-light-accent/20 dark:border-dark-accent/20 hover:border-light-accent/50 dark:hover:border-dark-accent/50 hover:shadow-lg hover:shadow-light-accent/10 dark:hover:shadow-dark-accent/10 transition-all duration-300 group hover:translate-y-[-5px]">
                <div className="p-6">
                  <div className="flex justify-between items-start mb-4">
                    <div>
                      <h3 className="text-light-text dark:text-dark-text text-xl font-jetbrains font-semibold group-hover:text-light-accent dark:group-hover:text-dark-accent transition-colors duration-300">
                        Songwriting Workshop
                      </h3>
                      <p className="text-light-accent dark:text-dark-accent text-sm font-jetbrains mt-1">
                        Learn to write your own music
                      </p>
                    </div>
                    <div className="bg-light-accent/10 dark:bg-dark-accent/10 rounded-lg p-2 text-center min-w-[60px]">
                      <p className="text-light-accent dark:text-dark-accent font-jetbrains font-bold text-xl">
                        22
                      </p>
                      <p className="text-light-accent dark:text-dark-accent font-jetbrains text-xs">
                        JUN
                      </p>
                    </div>
                  </div>
                  <p className="text-light-text/80 dark:text-dark-text/80 font-jetbrains text-sm group-hover:text-light-text dark:group-hover:text-dark-text transition-colors duration-300 mb-4">
                    Join our special workshop led by professional songwriters.
                    Learn the fundamentals of lyric writing, melody creation,
                    and song structure in this hands-on session.
                  </p>
                  <button className="w-full py-2 bg-gradient-to-r from-light-accent to-dark-accent dark:from-dark-accent dark:to-light-accent text-black rounded-full text-sm font-bold hover:shadow-[0_0_15px_rgba(0,0,0,0.2)] transition-all duration-300">
                    Register Now
                  </button>
                </div>
              </div>

              {/* Event 2 */}
              <div className="bg-light-bg/30 dark:bg-dark-bg/30 rounded-3xl overflow-hidden border border-light-accent/20 dark:border-dark-accent/20 hover:border-light-accent/50 dark:hover:border-dark-accent/50 hover:shadow-lg hover:shadow-light-accent/10 dark:hover:shadow-dark-accent/10 transition-all duration-300 group hover:translate-y-[-5px]">
                <div className="p-6">
                  <div className="flex justify-between items-start mb-4">
                    <div>
                      <h3 className="text-light-text dark:text-dark-text text-xl font-jetbrains font-semibold group-hover:text-light-accent dark:group-hover:text-dark-accent transition-colors duration-300">
                        Piano Masterclass
                      </h3>
                      <p className="text-light-accent dark:text-dark-accent text-sm font-jetbrains mt-1">
                        Advanced piano techniques
                      </p>
                    </div>
                    <div className="bg-light-accent/10 dark:bg-dark-accent/10 rounded-lg p-2 text-center min-w-[60px]">
                      <p className="text-light-accent dark:text-dark-accent font-jetbrains font-bold text-xl">
                        15
                      </p>
                      <p className="text-light-accent dark:text-dark-accent font-jetbrains text-xs">
                        JUL
                      </p>
                    </div>
                  </div>
                  <p className="text-light-text/80 dark:text-dark-text/80 font-jetbrains text-sm group-hover:text-light-text dark:group-hover:text-dark-text transition-colors duration-300 mb-4">
                    Master advanced piano techniques with our renowned piano instructor. This masterclass is perfect for intermediate to advanced players looking to refine their skills.
                  </p>
                  <button className="w-full py-2 bg-gradient-to-r from-light-accent to-dark-accent dark:from-dark-accent dark:to-light-accent text-black rounded-full text-sm font-bold hover:shadow-[0_0_15px_rgba(0,0,0,0.2)] transition-all duration-300">
                    Register Now
                  </button>
                </div>
              </div>

              {/* Event 3 */}
              <div className="bg-light-bg/30 dark:bg-dark-bg/30 rounded-3xl overflow-hidden border border-light-accent/20 dark:border-dark-accent/20 hover:border-light-accent/50 dark:hover:border-dark-accent/50 hover:shadow-lg hover:shadow-light-accent/10 dark:hover:shadow-dark-accent/10 transition-all duration-300 group hover:translate-y-[-5px]">
                <div className="p-6">
                  <div className="flex justify-between items-start mb-4">
                    <div>
                      <h3 className="text-light-text dark:text-dark-text text-xl font-jetbrains font-semibold group-hover:text-light-accent dark:group-hover:text-dark-accent transition-colors duration-300">
                        Vocal Workshop
                      </h3>
                      <p className="text-light-accent dark:text-dark-accent text-sm font-jetbrains mt-1">
                        Improve your singing voice
                      </p>
                    </div>
                    <div className="bg-light-accent/10 dark:bg-dark-accent/10 rounded-lg p-2 text-center min-w-[60px]">
                      <p className="text-light-accent dark:text-dark-accent font-jetbrains font-bold text-xl">
                        28
                      </p>
                      <p className="text-light-accent dark:text-dark-accent font-jetbrains text-xs">
                        JUL
                      </p>
                    </div>
                  </div>
                  <p className="text-light-text/80 dark:text-dark-text/80 font-jetbrains text-sm group-hover:text-light-text dark:group-hover:text-dark-text transition-colors duration-300 mb-4">
                    Discover the secrets of professional vocalists in this comprehensive workshop. Learn proper breathing techniques, vocal control, and performance skills.
                  </p>
                  <button className="w-full py-2 bg-gradient-to-r from-light-accent to-dark-accent dark:from-dark-accent dark:to-light-accent text-black rounded-full text-sm font-bold hover:shadow-[0_0_15px_rgba(0,0,0,0.2)] transition-all duration-300">
                    Register Now
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </>
  );
}

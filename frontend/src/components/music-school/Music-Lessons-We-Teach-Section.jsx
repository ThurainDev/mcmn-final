import React from "react";

export default function Music_Lessons_We_Teach_Section() {
  return (
    <>
      <div className="mt-16">
        <div className="bg-gradient-to-b from-light-bg/50 to-dark-bg/50 dark:from-dark-bg/50 dark:to-light-bg/50 rounded-3xl p-5 sm:p-8 border border-light-accent/20 dark:border-dark-accent/20 shadow-[0_0_10px_rgba(0,0,0,0.1)] transition-all duration-500">
          <div className="border-light-accent dark:border-dark-accent border-t-2">
            <div className="m-5 flex flex-col items-center text-center">
              <p className="text-light-accent dark:text-dark-accent font-jetbrains tracking-wider drop-shadow-md">
                MUSIC LESSONS
              </p>
              <h1 className="text-light-text dark:text-dark-text text-2xl sm:text-3xl pt-2 font-jetbrains font-bold bg-gradient-to-r from-light-accent to-dark-accent dark:from-dark-accent dark:to-light-accent bg-clip-text text-transparent drop-shadow-lg">
                Learn from Professional Musicians
              </h1>
              <p className="text-light-text/80 dark:text-dark-text/80 mt-3 max-w-3xl font-jetbrains">
                Our experienced instructors provide personalized lessons in various instruments and musical styles. Whether you're a beginner or advanced musician, we have the perfect program for you.
              </p>
            </div>

            <div className="mt-8">
              <div className="w-full md:w-[75%] grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-5">
                <div className="bg-light-bg/30 dark:bg-dark-bg/30 rounded-3xl p-8 flex flex-col items-center text-center border border-light-accent/10 dark:border-dark-accent/10 hover:border-light-accent/30 dark:hover:border-dark-accent/30 hover:shadow-lg hover:shadow-light-accent/10 dark:hover:shadow-dark-accent/10 transition-all duration-300 group hover:translate-y-[-5px]">
                  <div className="text-light-accent dark:text-dark-accent w-12 h-12 mb-2 group-hover:scale-110 transition-all duration-300">
                    <svg
                      xmlns="http://www.w3.org/2000/svg"
                      viewBox="0 0 24 24"
                      fill="currentColor"
                    >
                      <path d="M8 5a1 1 0 1 1 0 2 1 1 0 0 1 0-2m13 10v-3a1 1 0 0 0-1-1h-3v-1h3a2 2 0 0 1 2 2v3a2 2 0 0 1-2 2h-3v-1h3a1 1 0 0 0 1-1M2 12h1v1H2v-1m2 0h1v1H4v-1m2 0h1v1H6v-1m7.5-10a5.5 5.5 0 0 1 5.5 5.5v13a1 1 0 0 1-1 1h-9a1 1 0 0 1-1-1v-13A5.5 5.5 0 0 1 13.5 2m0 1A4.5 4.5 0 0 0 9 7.5v13h9v-13A4.5 4.5 0 0 0 13.5 3" />
                    </svg>
                  </div>
                  <h1 className="text-light-text dark:text-dark-text mt-2 font-jetbrains font-semibold group-hover:text-light-accent dark:group-hover:text-dark-accent transition-colors duration-300">
                    Strings
                  </h1>
                  <p className="text-light-text/80 dark:text-dark-text/80 mt-2 font-jetbrains group-hover:text-light-text dark:group-hover:text-dark-text transition-colors duration-300">
                    Violin, Fiddle, Viola, Cello, Bass, Harp
                  </p>
                </div>
                <div className="bg-light-bg/30 dark:bg-dark-bg/30 rounded-3xl p-8 flex flex-col items-center text-center border border-light-accent/10 dark:border-dark-accent/10 hover:border-light-accent/30 dark:hover:border-dark-accent/30 hover:shadow-lg hover:shadow-light-accent/10 dark:hover:shadow-dark-accent/10 transition-all duration-300 group hover:translate-y-[-5px]">
                  <div className="text-light-accent dark:text-dark-accent w-12 h-12 mb-2 group-hover:scale-110 transition-all duration-300">
                    <svg
                      xmlns="http://www.w3.org/2000/svg"
                      viewBox="0 0 24 24"
                      fill="currentColor"
                    >
                      <path d="M20 7h-3V6h3a1 1 0 0 0 1-1V4a1 1 0 0 0-1-1h-3V2h3a2 2 0 0 1 2 2v1a2 2 0 0 1-2 2m-7.5-7a5.5 5.5 0 0 1 5.5 5.5v13a1 1 0 0 1-1 1h-9a1 1 0 0 1-1-1v-13A5.5 5.5 0 0 1 12.5 0m0 1A4.5 4.5 0 0 0 8 5.5v13h9v-13A4.5 4.5 0 0 0 12.5 1M3 7h3V6H3a1 1 0 0 1-1-1V4a1 1 0 0 1 1-1h3V2H3a2 2 0 0 0-2 2v1a2 2 0 0 0 2 2m0 4h3v-1H3a1 1 0 0 1-1-1V8a1 1 0 0 1 1-1h3V6H3a2 2 0 0 0-2 2v1a2 2 0 0 0 2 2m0 4h3v-1H3a1 1 0 0 1-1-1v-1a1 1 0 0 1 1-1h3v-1H3a2 2 0 0 0-2 2v1a2 2 0 0 0 2 2" />
                    </svg>
                  </div>
                  <h1 className="text-light-text dark:text-dark-text mt-2 font-jetbrains font-semibold group-hover:text-light-accent dark:group-hover:text-dark-accent transition-colors duration-300">
                    Keyboard
                  </h1>
                  <p className="text-light-text/80 dark:text-dark-text/80 mt-2 font-jetbrains group-hover:text-light-text dark:group-hover:text-dark-text transition-colors duration-300">
                    Pianos, Harpsichords, Electronic Keyboards
                  </p>
                </div>
                <div className="bg-light-bg/30 dark:bg-dark-bg/30 rounded-3xl p-8 flex flex-col items-center text-center border border-light-accent/10 dark:border-dark-accent/10 hover:border-light-accent/30 dark:hover:border-dark-accent/30 hover:shadow-lg hover:shadow-light-accent/10 dark:hover:shadow-dark-accent/10 transition-all duration-300 group hover:translate-y-[-5px]">
                  <div className="text-light-accent dark:text-dark-accent w-12 h-12 mb-2 group-hover:scale-110 transition-all duration-300">
                    <svg
                      xmlns="http://www.w3.org/2000/svg"
                      viewBox="0 0 24 24"
                      fill="currentColor"
                    >
                      <path d="M19.59 3H22v2h-1.59L19 6.41v4.93c0 2.05-1.15 3.2-2.11 3.84-1.4.93-2.89.69-2.89.69v-8.5l1.15-1.39h3.22L19.59 3M3.41 4.59L2 6l7 7H4v5a3 3 0 0 0 3 3h10a3 3 0 0 0 3-3v-5h-3.59L20 9.41V6.59l-9.83 9.83c-.78.78-2.05.78-2.83 0l-8.93-8.93 2.83-2.83L4 7.41l1.76-1.76L7.41 4l-4-4z" />
                    </svg>
                  </div>
                  <h1 className="text-light-text dark:text-dark-text mt-2 font-jetbrains font-semibold group-hover:text-light-accent dark:group-hover:text-dark-accent transition-colors duration-300">
                    Guitar
                  </h1>
                  <p className="text-light-text/80 dark:text-dark-text/80 mt-2 font-jetbrains group-hover:text-light-text dark:group-hover:text-dark-text transition-colors duration-300">
                    Acoustic Guitar, Electric Guitar, Ukulele, Bass
                  </p>
                </div>
                <div className="bg-light-bg/30 dark:bg-dark-bg/30 rounded-3xl p-8 flex flex-col items-center text-center border border-light-accent/10 dark:border-dark-accent/10 hover:border-light-accent/30 dark:hover:border-dark-accent/30 hover:shadow-lg hover:shadow-light-accent/10 dark:hover:shadow-dark-accent/10 transition-all duration-300 group hover:translate-y-[-5px]">
                  <div className="text-light-accent dark:text-dark-accent w-12 h-12 mb-2 group-hover:scale-110 transition-all duration-300 animate-float">
                    <svg
                      xmlns="http://www.w3.org/2000/svg"
                      viewBox="0 0 24 24"
                      fill="currentColor"
                    >
                      <path d="M19.59 3H22v2h-1.59L19 6.41v4.93c0 2.05-1.15 3.2-2.11 3.84-1.4.93-2.89.69-2.89.69v-8.5l1.15-1.39h3.22L19.59 3M3.41 4.59L2 6l7 7H4v5a3 3 0 0 0 3 3h10a3 3 0 0 0 3-3v-5h-3.59L20 9.41V6.59l-9.83 9.83c-.78.78-2.05.78-2.83 0l-8.93-8.93 2.83-2.83L4 7.41l1.76-1.76L7.41 4l-4-4z" />
                    </svg>
                  </div>
                  <h1 className="text-light-text dark:text-dark-text mt-2 font-jetbrains font-semibold group-hover:text-light-accent dark:group-hover:text-dark-accent transition-colors duration-300">
                    Guitar
                  </h1>
                  <p className="text-light-text/80 dark:text-dark-text/80 mt-2 font-jetbrains group-hover:text-light-text dark:group-hover:text-dark-text transition-colors duration-300">
                    Acoustic Guitar, Electric Guitar, Ukulele, Bass
                  </p>
                </div>
                <div className="bg-light-bg/30 dark:bg-dark-bg/30 rounded-3xl p-8 flex flex-col items-center text-center border border-light-accent/10 dark:border-dark-accent/10 hover:border-light-accent/30 dark:hover:border-dark-accent/30 hover:shadow-lg hover:shadow-light-accent/10 dark:hover:shadow-dark-accent/10 transition-all duration-300 group hover:translate-y-[-5px]">
                  <div className="text-light-accent dark:text-dark-accent w-12 h-12 mb-2 group-hover:scale-110 transition-all duration-300">
                    <svg
                      xmlns="http://www.w3.org/2000/svg"
                      viewBox="0 0 24 24"
                      fill="currentColor"
                    >
                      <path d="M12 3v10.55c-.59-.34-1.27-.55-2-.55-2.21 0-4 1.79-4 4s1.79 4 4 4 4-1.79 4-4V7h4V3h-6z" />
                    </svg>
                  </div>
                  <h1 className="text-light-text dark:text-dark-text mt-2 font-jetbrains font-semibold group-hover:text-light-accent dark:group-hover:text-dark-accent transition-colors duration-300">
                    Voice
                  </h1>
                  <p className="text-light-text/80 dark:text-dark-text/80 mt-2 font-jetbrains group-hover:text-light-text dark:group-hover:text-dark-text transition-colors duration-300">
                    Classical, Broadway, Jazz, Pop, Rock, Folk
                  </p>
                </div>
                <div className="bg-light-bg/30 dark:bg-dark-bg/30 rounded-3xl p-8 flex flex-col items-center text-center border border-light-accent/10 dark:border-dark-accent/10 hover:border-light-accent/30 dark:hover:border-dark-accent/30 hover:shadow-lg hover:shadow-light-accent/10 dark:hover:shadow-dark-accent/10 transition-all duration-300 group hover:translate-y-[-5px]">
                  <div className="text-light-accent dark:text-dark-accent w-12 h-12 mb-2 group-hover:scale-110 transition-all duration-300">
                    <svg
                      xmlns="http://www.w3.org/2000/svg"
                      viewBox="0 0 24 24"
                      fill="currentColor"
                    >
                      <path d="M14.5 9.5 12 12l2.5 2.5L12 17l-2.5-2.5L7 17l-2.5-2.5L7 12 4.5 9.5 7 7l2.5 2.5L12 7l2.5 2.5m-5.7 12.2c.8.2 1.5.3 2.3.3 5.7 0 10.3-4.6 10.3-10.2S16.8 1.5 11.1 1.5 .8 6.1.8 11.8c0 2.8 1.2 5.4 3.1 7.2.2.2.3.5.2.7l-1.1 3.4 3.4-1.1c.3-.1.5 0 .7.2.6.4 1.2.7 1.7.9" />
                    </svg>
                  </div>
                  <h1 className="text-light-text dark:text-dark-text mt-2 font-jetbrains font-semibold group-hover:text-light-accent dark:group-hover:text-dark-accent transition-colors duration-300">
                    Percussion
                  </h1>
                  <p className="text-light-text/80 dark:text-dark-text/80 mt-2 font-jetbrains group-hover:text-light-text dark:group-hover:text-dark-text transition-colors duration-300">
                    Drums, Hand Percussion, Symphonic, Mallet
                  </p>
                </div>
                <div className="bg-light-bg/30 dark:bg-dark-bg/30 rounded-3xl p-8 flex flex-col items-center text-center border border-light-accent/10 dark:border-dark-accent/10 hover:border-light-accent/30 dark:hover:border-dark-accent/30 hover:shadow-lg hover:shadow-light-accent/10 dark:hover:shadow-dark-accent/10 transition-all duration-300 group hover:translate-y-[-5px]">
                  <div className="text-light-accent dark:text-dark-accent w-12 h-12 mb-2 group-hover:scale-110 transition-all duration-300">
                    <svg
                      xmlns="http://www.w3.org/2000/svg"
                      viewBox="0 0 24 24"
                      fill="currentColor"
                    >
                      <path d="M3 2h18c.6 0 1 .4 1 1v18c0 .6-.4 1-1 1H3c-.6 0-1-.4-1-1V3c0-.6.4-1 1-1m0 2v16h18V4H3m8 3h2v10h-2V7m-4 2h2v6H7V9m8 2h2v2h-2v-2z" />
                    </svg>
                  </div>
                  <h1 className="text-light-text dark:text-dark-text mt-2 font-jetbrains font-semibold group-hover:text-light-accent dark:group-hover:text-dark-accent transition-colors duration-300">
                    Woodwinds
                  </h1>
                  <p className="text-light-text/80 dark:text-dark-text/80 mt-2 font-jetbrains group-hover:text-light-text dark:group-hover:text-dark-text transition-colors duration-300">
                    Flute, Recorder, Piccolo, Clarinet
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </>
  );
}

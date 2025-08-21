import React, { useState } from "react";
import { NavLink } from "react-router-dom";
import { motion } from "framer-motion";

export default function PrivateLessons() {
  const [openChapter, setOpenChapter] = useState();

  const toggleChapter = (chapterNum) => {
    setOpenChapter(openChapter === chapterNum ? null : chapterNum);
  };

  // Animation variants
  const fadeIn = {
    hidden: { opacity: 0, y: 20 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.6 } },
  };

  const staggerContainer = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.2,
      },
    },
  };

  return (
    <>
      <div className="bg-[#1A2151] px-4 sm:px-6 md:padding pt-[80px] sm:pt-[100px] md:pt-[120px] pb-[30px]">
        <motion.div
          initial="hidden"
          animate="visible"
          variants={fadeIn}
          className="flex justify-between items-center"
        >
          <h1 className="text-2xl sm:text-3xl font-bold font-jetbrains text-[#E6D28C]">
            Private Lessons
          </h1>
          {/* Return */}
          <NavLink to={"/music-school"}>
            <button className="bg-gradient-to-r from-[#E6D28C] to-[#F0E6B8] text-[#1A2151] rounded-full px-5 sm:px-6 py-2 font-jetbrains font-semibold hover:shadow-lg hover:shadow-[#E6D28C]/20 hover:translate-y-[-2px] transition-all duration-300">
              Return
            </button>
          </NavLink>
        </motion.div>

        {/* Info */}
        <motion.div
          initial="hidden"
          animate="visible"
          variants={fadeIn}
          className="bg-gradient-to-b from-[#1A2151] to-[#141937] rounded-xl sm:rounded-2xl mt-4 sm:mt-5 p-6 sm:p-8 md:p-10 border border-[#E6D28C]/20 hover:shadow-[0_10px_30px_rgba(230,210,140,0.15)] transition-all duration-500"
        >
          {/* Instructor */}
          <div className="flex flex-col sm:flex-row sm:items-center gap-3 border-b border-[#E6D28C]/20 pb-5">
            <div className="shrink-0 bg-[#E6D28C]/10 p-3 rounded-full">
              <svg
                xmlns="http://www.w3.org/2000/svg"
                width="50"
                height="50"
                viewBox="0 0 14 14"
                className="text-[#E6D28C]"
              >
                <g
                  fill="none"
                  stroke="currentColor"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                >
                  <circle cx="7" cy="5.5" r="2.5" />
                  <path d="M2.73 11.9a5 5 0 0 1 8.54 0" />
                  <circle cx="7" cy="7" r="6.5" />
                </g>
              </svg>
            </div>
            <div className="font-jetbrains">
              <h1 className="text-gray-300 text-sm">Instructor</h1>
              <p className="text-white text-xl sm:text-2xl bg-gradient-to-r from-[#E6D28C] to-[#F0E6B8] bg-clip-text text-transparent">
                Saya David Paul
              </p>
            </div>
          </div>

          {/* Info */}
          <div className="font-jetbrains mt-5 sm:mt-8 flex flex-col sm:flex-row gap-5 sm:gap-10 border-b border-[#E6D28C]/20 pb-5">
            <div className="bg-[#1A2151] p-4 rounded-lg border border-[#E6D28C]/10 hover:border-[#E6D28C]/30 transition-all duration-300">
              <p className="text-gray-300 text-sm">Training Period</p>
              <h1 className="text-white text-lg">3 months</h1>
            </div>
            <div className="bg-[#1A2151] p-4 rounded-lg border border-[#E6D28C]/10 hover:border-[#E6D28C]/30 transition-all duration-300">
              <p className="text-gray-300 text-sm">Learning Students</p>
              <h1 className="text-white text-lg">26+</h1>
            </div>
            <div className="bg-[#1A2151] p-4 rounded-lg border border-[#E6D28C]/10 hover:border-[#E6D28C]/30 transition-all duration-300">
              <p className="text-gray-300 text-sm">Certified Students</p>
              <h1 className="text-white text-lg">20+</h1>
            </div>
          </div>

          {/* Course Fee */}
          <div className="mt-5 flex justify-between items-center">
            <div className="font-jetbrains">
              <p className="text-gray-300 text-sm">Course Fee</p>
              <h1 className="text-white text-xl sm:text-2xl bg-gradient-to-r from-[#E6D28C] to-[#F0E6B8] bg-clip-text text-transparent">
                300,000 MMK
              </h1>
            </div>

            {/* Enroll Now */}
            <NavLink to={"/music-school/private-lessons/checkout"}>
              <button className="bg-gradient-to-r from-[#E6D28C] to-[#F0E6B8] text-[#1A2151] rounded-full px-5 sm:px-6 py-2 font-jetbrains font-semibold hover:shadow-lg hover:shadow-[#E6D28C]/20 hover:translate-y-[-2px] transition-all duration-300">
                Enroll Now
              </button>
            </NavLink>
          </div>
        </motion.div>

        {/* About Course */}
        <motion.div
          initial="hidden"
          animate="visible"
          variants={fadeIn}
          className="bg-gradient-to-b from-[#1A2151] to-[#141937] rounded-xl sm:rounded-2xl mt-4 sm:mt-5 p-6 sm:p-8 md:p-10 border border-[#E6D28C]/20 hover:shadow-[0_10px_30px_rgba(230,210,140,0.15)] transition-all duration-500"
        >
          <div className="text-white font-jetbrains">
            <h1 className="text-xl sm:text-2xl bg-gradient-to-r from-[#E6D28C] to-[#F0E6B8] bg-clip-text text-transparent">
              About Course
            </h1>
            <p className="pt-3 text-gray-300 leading-relaxed">
              Lorem ipsum dolor sit amet consectetur, adipisicing elit.
              Voluptatem modi voluptatibus aut necessitatibus cupiditate, vero
              quod dicta rerum facere non culpa error, nam id laboriosam sunt
              officia hic et. Ducimus sequi maiores quod repellendus quam magnam
              nemo amet ut blanditiis nihil, impedit, natus eveniet eaque est
              labore quaerat expedita nesciunt fugiat perferendis magni placeat,
              minus consectetur tempora temporibus! Est vero laudantium quasi
              consectetur aliquam explicabo maiores, molestiae facilis esse ut
              fuga at corrupti nam libero harum sunt odit beatae, pariatur
              laboriosam fugiat praesentium saepe! Aperiam, beatae!
            </p>
          </div>
        </motion.div>

        {/* Course Outline */}
        <motion.div
          initial="hidden"
          animate="visible"
          variants={fadeIn}
          className="bg-gradient-to-b from-[#1A2151] to-[#141937] rounded-xl sm:rounded-2xl mt-4 sm:mt-5 p-6 sm:p-8 md:p-10 border border-[#E6D28C]/20 hover:shadow-[0_10px_30px_rgba(230,210,140,0.15)] transition-all duration-500"
        >
          <div className="font-jetbrains text-xl sm:text-2xl bg-gradient-to-r from-[#E6D28C] to-[#F0E6B8] bg-clip-text text-transparent">
            <h1>Course Outline</h1>
          </div>

          <motion.div
            variants={staggerContainer}
            initial="hidden"
            animate="visible"
            className="mt-5 flex flex-col gap-3 font-jetbrains"
          >
            {/* Chapter - 1 */}
            <div className="border border-[#E6D28C]/20 rounded-xl overflow-hidden">
              <motion.div
                variants={fadeIn}
                className="cursor-pointer"
                onClick={() => toggleChapter(1)}
              >
                <div
                  className={`bg-[#1A2151] text-lg text-[#E6D28C] rounded-t-xl px-6 py-3 select-none hover:bg-[#1A2151]/80 transition-all flex justify-between items-center ${
                    openChapter === 1 ? "border-b border-[#E6D28C]/20" : ""
                  }`}
                >
                  <span>Chapter - 1</span>
                  <svg
                    xmlns="http://www.w3.org/2000/svg"
                    width="20"
                    height="20"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    className={`transition-transform duration-300 ${
                      openChapter === 1 ? "transform rotate-180" : ""
                    }`}
                  >
                    <polyline points="6 9 12 15 18 9"></polyline>
                  </svg>
                </div>
              </motion.div>

              <div
                className={`overflow-hidden transition-all duration-500 ${
                  openChapter === 1
                    ? "max-h-[500px] opacity-100"
                    : "max-h-0 opacity-0"
                }`}
              >
                <ul className="px-6 py-4 flex flex-col gap-3 bg-[#1A2151]/50">
                  {[1, 2, 3, 4, 5].map((lesson) => (
                    <motion.div
                      key={lesson}
                      variants={fadeIn}
                      className="flex items-center gap-2 hover:text-[#E6D28C] transition-colors duration-300 text-gray-300"
                    >
                      <svg
                        xmlns="http://www.w3.org/2000/svg"
                        width="20"
                        height="20"
                        viewBox="0 0 14 14"
                        className="text-[#E6D28C]"
                      >
                        <g
                          fill="none"
                          stroke="currentColor"
                          strokeLinecap="round"
                          strokeLinejoin="round"
                        >
                          <circle cx="7" cy="7" r="6.5" />
                          <path d="m5.5 4.5l4 2.5l-4 2.5v-5z" />
                        </g>
                      </svg>
                      <li>Lesson - {lesson}</li>
                    </motion.div>
                  ))}
                </ul>
              </div>
            </div>

            {/* Chapter - 2 */}
            <div className="border border-[#E6D28C]/20 rounded-xl overflow-hidden">
              <motion.div
                variants={fadeIn}
                className="cursor-pointer"
                onClick={() => toggleChapter(2)}
              >
                <div
                  className={`bg-[#1A2151] text-lg text-[#E6D28C] rounded-t-xl px-6 py-3 select-none hover:bg-[#1A2151]/80 transition-all flex justify-between items-center ${
                    openChapter === 2 ? "border-b border-[#E6D28C]/20" : ""
                  }`}
                >
                  <span>Chapter - 2</span>
                  <svg
                    xmlns="http://www.w3.org/2000/svg"
                    width="20"
                    height="20"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    className={`transition-transform duration-300 ${
                      openChapter === 2 ? "transform rotate-180" : ""
                    }`}
                  >
                    <polyline points="6 9 12 15 18 9"></polyline>
                  </svg>
                </div>
              </motion.div>

              <div
                className={`overflow-hidden transition-all duration-500 ${
                  openChapter === 2
                    ? "max-h-[500px] opacity-100"
                    : "max-h-0 opacity-0"
                }`}
              >
                <ul className="px-6 py-4 flex flex-col gap-3 bg-[#1A2151]/50">
                  {[1, 2, 3, 4, 5].map((lesson) => (
                    <motion.div
                      key={lesson}
                      variants={fadeIn}
                      className="flex items-center gap-2 hover:text-[#E6D28C] transition-colors duration-300 text-gray-300"
                    >
                      <svg
                        xmlns="http://www.w3.org/2000/svg"
                        width="20"
                        height="20"
                        viewBox="0 0 14 14"
                        className="text-[#E6D28C]"
                      >
                        <g
                          fill="none"
                          stroke="currentColor"
                          strokeLinecap="round"
                          strokeLinejoin="round"
                        >
                          <circle cx="7" cy="7" r="6.5" />
                          <path d="m5.5 4.5l4 2.5l-4 2.5v-5z" />
                        </g>
                      </svg>
                      <li>Lesson - {lesson}</li>
                    </motion.div>
                  ))}
                </ul>
              </div>
            </div>
          </motion.div>
        </motion.div>
      </div>
    </>
  );
}

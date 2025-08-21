import React from "react";
import { NavLink } from "react-router-dom";

const programs = [
  // Private Lessons
  {
    id: 1,
    title: "Private Lessons",
    chapters: 6,
    lessons: 30,
    fees: 300000,
    students: 20,
    link: "/music-school/private-lessons",
    checkout: "/music-school/private-lessons/checkout",
  },
  // Group Classes
  {
    id: 2,
    title: "Group Classes",
    chapters: 5,
    lessons: 25,
    fees: 250000,
    students: 15,
    link: "/music-school/group-classes",
    checkout: "/music-school/group-classes/checkout",
  },
  // Online Classes
  {
    id: 3,
    title: "Online Classes",
    chapters: 4,
    lessons: 20,
    fees: 200000,
    students: 10,
    link: "/music-school/online-classes",
    checkout: "/music-school/online-classes/checkout",
  },
  // Summer Camps
  {
    id: 4,
    title: "Summer Camps",
    chapters: 3,
    lessons: 15,
    fees: 150000,
    students: 5,
    link: "/music-school/summer-camps",
    checkout: "/music-school/summer-camps/checkout",
  },
];

export default function Programs_We_Offer_Section() {
  return (
    <>
      <div className="bg-gradient-to-b from-light-bg/50 to-dark-bg/50 dark:from-dark-bg/50 dark:to-light-bg/50 rounded-3xl p-5 sm:p-8 border border-light-accent/20 dark:border-dark-accent/20 shadow-[0_0_10px_rgba(0,0,0,0.1)] transition-all duration-500">
        <div className="border-light-accent dark:border-dark-accent border-t-2">
          {/* Hero Section */}
          <div className="m-3 md:m-5 flex flex-col items-center text-center">
            <p className="text-light-accent dark:text-dark-accent font-jetbrains text-sm md:text-base tracking-wider drop-shadow-md">
              PROGRAMS WE OFFER
            </p>
            <h1 className="text-light-text dark:text-dark-text text-2xl md:text-3xl pt-2 font-jetbrains font-bold bg-gradient-to-r from-light-accent to-dark-accent dark:from-dark-accent dark:to-light-accent bg-clip-text text-transparent drop-shadow-lg">
              Advance your skills at our music school
            </h1>
          </div>
          {/* Programs */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 md:gap-5">
            {programs.length &&
              programs.map((program, index) => (
                <NavLink to={program.link} key={index}>
                  <div className="bg-light-bg/30 dark:bg-dark-bg/30 rounded-3xl p-6 md:p-8 flex flex-col items-center text-center group hover:scale-105 transition-all duration-300 border border-light-accent/20 dark:border-dark-accent/20 hover:border-light-accent/50 dark:hover:border-dark-accent/50 hover:shadow-lg hover:shadow-light-accent/10 dark:hover:shadow-dark-accent/10">
                    <div className="text-light-accent dark:text-dark-accent group-hover:scale-110 transition-all duration-300">
                      <svg
                        xmlns="http://www.w3.org/2000/svg"
                        width="40"
                        height="40"
                        viewBox="0 0 24 24"
                        fill="currentColor"
                      >
                        <path d="M13.75 2a.75.75 0 0 0-1.5 0v12.536A4.75 4.75 0 1 0 13.75 18V6.243A6.74 6.74 0 0 0 19 8.75a.75.75 0 0 0 0-1.5A5.25 5.25 0 0 1 13.75 2" />
                      </svg>
                    </div>
                    {/* Title */}
                    <h1 className="text-light-text dark:text-dark-text text-xl md:text-2xl mt-3 font-jetbrains font-semibold group-hover:text-light-accent dark:group-hover:text-dark-accent transition-colors duration-300">
                      {program.title}
                    </h1>
                    {/* Lessons */}
                    <p className="text-light-text/80 dark:text-dark-text/80 mt-3 font-jetbrains text-sm md:text-base">
                      Chapters - {program.chapters}
                    </p>
                    {/* Lessons */}
                    <p className="text-light-text/80 dark:text-dark-text/80 mt-3 font-jetbrains text-sm md:text-base">
                      Lessons - {program.lessons}
                    </p>
                    {/* Fees */}
                    <p className="text-light-text/80 dark:text-dark-text/80 mt-3 font-jetbrains text-sm md:text-base">
                      Fees: {program.fees} MMK
                    </p>
                    <div className="flex justify-center items-center space-x-2 mt-3">
                      <svg
                        xmlns="http://www.w3.org/2000/svg"
                        width="20"
                        height="20"
                        viewBox="0 0 512 512"
                        className="text-[#E6D28C]"
                      >
                        <path
                          fill="currentColor"
                          fillRule="evenodd"
                          d="m283.735 52.918l31.295 26.614a42.7 42.7 0 0 0 24.213 10.03l40.947 3.309c20.86 1.686 37.42 18.246 39.106 39.106l3.31 40.947a42.7 42.7 0 0 0 10.029 24.213l26.614 31.294c13.557 15.942 13.557 39.362 0 55.304l-26.614 31.295a42.7 42.7 0 0 0-10.03 24.213l-3.31 40.947c-1.685 20.86-18.246 37.42-39.105 39.106l-40.947 3.31a42.7 42.7 0 0 0-24.213 10.029l-31.295 26.614c-15.942 13.557-39.362 13.557-55.304 0l-31.294-26.614a42.7 42.7 0 0 0-24.213-10.03l-40.947-3.31c-20.86-1.685-37.42-18.246-39.106-39.105l-3.31-40.947a42.7 42.7 0 0 0-10.03-24.213l-26.613-31.295c-13.557-15.942-13.557-39.362 0-55.304l26.614-31.294a42.7 42.7 0 0 0 10.03-24.213l3.309-40.947c1.686-20.86 18.246-37.42 39.106-39.106l40.947-3.31a42.7 42.7 0 0 0 24.213-10.03l31.294-26.613c15.942-13.557 39.362-13.557 55.304 0m52.6 126.863L234.667 282.002l-48.916-48.916l-30.167 30.166l79.083 79.084l131.836-132.388z"
                        />
                      </svg>
                      {/* Students */}
                      <p className="text-gray-300 font-jetbrains text-sm md:text-sm">
                        {program.students} students certified
                      </p>
                    </div>
                    {/* Enroll Now */}
                    <div className="mt-5">
                      <NavLink to={program.checkout}>
                        <button className="bg-gradient-to-r from-[#E6D28C] to-[#F0E6B8] text-[#1A2151] rounded-full px-4 md:px-6 py-2 font-jetbrains font-semibold text-sm md:text-base hover:shadow-lg hover:shadow-[#E6D28C]/20 hover:translate-y-[-2px] transition-all duration-300">
                          Enroll Now
                        </button>
                      </NavLink>
                    </div>
                  </div>
                </NavLink>
              ))}
          </div>
        </div>
      </div>
    </>
  );
}

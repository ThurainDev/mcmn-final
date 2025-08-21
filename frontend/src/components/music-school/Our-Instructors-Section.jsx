import React from "react";

const instructors = [
  {
    id: 1,
    name: "John Smith",
    title: "Piano & Keyboard Instructor",
    bio: "15+ years of experience teaching classical and contemporary piano techniques.",
  },
  {
    id: 2,
    name: "Sarah Johnson",
    title: "Vocal Coach",
    bio: "Professional vocalist with expertise in multiple genres and vocal techniques.",
  },
  {
    id: 3,
    name: "Michael Chen",
    title: "Guitar Instructor",
    bio: "Versatile guitarist specializing in acoustic, electric, and bass guitar instruction.",
  },
  {
    id: 4,
    name: "Emily Williams",
    title: "Violin Instructor",
    bio: "Classically trained violinist with experience teaching students of all ages and levels.",
  },
];

export default function Our_Instructors_Section() {
  return (
    <>
      <div className="mt-16">
        <div className="bg-gradient-to-b from-light-bg/50 to-dark-bg/50 dark:from-dark-bg/50 dark:to-light-bg/50 rounded-3xl p-5 sm:p-8 border border-light-accent/20 dark:border-dark-accent/20 shadow-[0_0_10px_rgba(0,0,0,0.1)] transition-all duration-500">
          <div className="border-light-accent dark:border-dark-accent border-t-2">
            {/* Hero Section */}
            <div className="m-5 flex flex-col items-center text-center">
              <p className="text-light-accent dark:text-dark-accent font-jetbrains tracking-wider drop-shadow-md">
                MEET OUR TEAM
              </p>
              <h1 className="text-light-text dark:text-dark-text text-2xl sm:text-3xl pt-2 font-jetbrains font-bold bg-gradient-to-r from-light-accent to-dark-accent dark:from-dark-accent dark:to-light-accent bg-clip-text text-transparent drop-shadow-lg">
                Learn from the best musicians in Myanmar
              </h1>
              <p className="text-light-text/80 dark:text-dark-text/80 mt-3 max-w-3xl font-jetbrains">
                Our instructors are accomplished musicians with years of
                performance and teaching experience. They are passionate about
                sharing their knowledge and helping students achieve their
                musical goals.
              </p>
            </div>

            {/* Instructors */}
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5 mt-8">
              {instructors.map((instructor, index) => (
                <div
                  key={index}
                  className="bg-light-bg/30 dark:bg-dark-bg/30 rounded-3xl overflow-hidden border border-light-accent/20 dark:border-dark-accent/20 hover:border-light-accent/50 dark:hover:border-dark-accent/50 hover:shadow-lg hover:shadow-light-accent/10 dark:hover:shadow-dark-accent/10 transition-all duration-300 group hover:translate-y-[-5px]"
                >
                  {/* Profile Picture */}
                  <div className="p-6">
                    <div className="flex items-center mb-4">
                      <div className="w-16 h-16 rounded-full bg-light-accent/10 dark:bg-dark-accent/10 flex items-center justify-center mr-4">
                        <span className="text-light-accent dark:text-dark-accent text-2xl">🎹</span>
                      </div>
                      <div>
                        <h3 className="text-light-text dark:text-dark-text text-xl font-jetbrains font-semibold group-hover:text-light-accent dark:group-hover:text-dark-accent transition-colors duration-300">
                          {instructor.name}
                        </h3>
                        <p className="text-light-accent dark:text-dark-accent text-sm font-jetbrains">
                          {instructor.title}
                        </p>
                      </div>
                    </div>
                    <p className="text-light-text/80 dark:text-dark-text/80 font-jetbrains text-sm group-hover:text-light-text dark:group-hover:text-dark-text transition-colors duration-300 mb-4">
                      {instructor.bio}
                    </p>
                    {/* Social Media */}
                    <div className="flex space-x-3 mt-4">
                      <button className="text-light-accent dark:text-dark-accent hover:text-light-accent dark:hover:text-dark-accent transition-colors duration-300">
                        <svg
                          xmlns="http://www.w3.org/2000/svg"
                          width="20"
                          height="20"
                          fill="currentColor"
                          viewBox="0 0 16 16"
                        >
                          <path d="M5.026 15c6.038 0 9.341-5.003 9.341-9.334 0-.14 0-.282-.006-.422A6.685 6.685 0 0 0 16 3.542a6.658 6.658 0 0 1-1.889.518 3.301 3.301 0 0 0 1.447-1.817 6.533 6.533 0 0 1-2.087.793A3.286 3.286 0 0 0 7.875 6.03a9.325 9.325 0 0 1-6.767-3.429 3.289 3.289 0 0 0 1.018 4.382A3.323 3.323 0 0 1 .64 6.575v.045a3.288 3.288 0 0 0 2.632 3.218 3.203 3.203 0 0 1-.865.115 3.23 3.23 0 0 1-.614-.057 3.283 3.283 0 0 0 3.067 2.277A6.588 6.588 0 0 1 .78 13.58a6.32 6.32 0 0 1-.78-.045A9.344 9.344 0 0 0 5.026 15z" />
                        </svg>
                      </button>
                      <button className="text-light-accent dark:text-dark-accent hover:text-light-accent dark:hover:text-dark-accent transition-colors duration-300">
                        <svg
                          xmlns="http://www.w3.org/2000/svg"
                          width="20"
                          height="20"
                          fill="currentColor"
                          viewBox="0 0 16 16"
                        >
                          <path d="M16 8.049c0-4.446-3.582-8.05-8-8.05C3.58 0-.002 3.603-.002 8.05c0 4.017 2.926 7.347 6.75 7.951v-5.625h-2.03V8.05H6.75V6.275c0-2.017 1.195-3.131 3.022-3.131.876 0 1.791.157 1.791.157v1.98h-1.009c-.993 0-1.303.621-1.303 1.258v1.51h2.218l-.354 2.326H9.25V16c3.824-.604 6.75-3.934 6.75-7.951z" />
                        </svg>
                      </button>
                      <button className="text-light-accent dark:text-dark-accent hover:text-light-accent dark:hover:text-dark-accent transition-colors duration-300">
                        <svg
                          xmlns="http://www.w3.org/2000/svg"
                          width="20"
                          height="20"
                          fill="currentColor"
                          viewBox="0 0 16 16"
                        >
                          <path d="M0 1.146C0 .513.526 0 1.175 0h13.65C15.474 0 16 .513 16 1.146v13.708c0 .633-.526 1.146-1.175 1.146H1.175C.526 16 0 15.487 0 14.854V1.146zm4.943 12.248V6.169H2.542v7.225h2.401zm-1.2-8.212c.837 0 1.358-.554 1.358-1.248-.015-.709-.52-1.248-1.342-1.248-.822 0-1.359.54-1.359 1.248 0 .694.521 1.248 1.327 1.248h.016zm4.908 8.212V9.359c0-.216.016-.432.08-.586.173-.431.568-.878 1.232-.878.869 0 1.216.662 1.216 1.634v3.865h2.401V9.25c0-2.22-1.184-3.252-2.764-3.252-1.274 0-1.845.7-2.165 1.193v.025h-.016a5.54 5.54 0 0 1 .016-.025V6.169h-2.4c.03.678 0 7.225 0 7.225h2.4z" />
                        </svg>
                      </button>
                    </div>
                  </div>
                </div>
              ))}
            </div>

            {/* View All Instructors Button */}
            <div className="flex justify-center mt-8 mb-4">
              <button className="bg-gradient-to-r from-light-accent to-dark-accent dark:from-dark-accent dark:to-light-accent text-light-bg dark:text-dark-bg rounded-full px-6 py-2 font-jetbrains font-semibold hover:shadow-lg hover:shadow-light-accent/20 dark:hover:shadow-dark-accent/20 hover:translate-y-[-2px] transition-all duration-300">
                View All Instructors
              </button>
            </div>
          </div>
        </div>
      </div>
    </>
  );
}

import React from "react";
import { NavLink } from "react-router-dom";

export default function About() {
  return (
    <>
      <div className="min-h-screen bg-light-bg dark:bg-dark-bg">
        {/* Hero Section */}
        <div className="relative h-[60vh] flex items-center justify-center overflow-hidden">
          {/* Background Image */}
          <div className="absolute inset-0 z-0">
            <img
              src="/images/about-hero.jpg"
              alt="About Hero Background"
              className="w-full h-full object-cover"
            />
            <div className="absolute inset-0 bg-gradient-to-b from-light-bg/50 to-dark-bg/50 dark:from-dark-bg/50 dark:to-light-bg/50"></div>
          </div>

          {/* Content */}
          <div className="relative z-10 text-center px-4">
            <h1 className="text-light-text dark:text-dark-text text-4xl md:text-6xl font-jetbrains font-bold mb-6">
              About MCMN
            </h1>
            <p className="text-light-text/80 dark:text-dark-text/80 text-lg md:text-xl mb-8 max-w-2xl mx-auto">
              Empowering Christian musicians and artists in Myanmar through music distribution, licensing, and education.
            </p>
          </div>
        </div>

        {/* Mission & Vision Section */}
        <div className="py-20 px-4">
          <div className="max-w-7xl mx-auto">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
              {/* Mission */}
              <div className="bg-light-bg/30 dark:bg-dark-bg/30 rounded-3xl p-8 border border-light-accent/20 dark:border-dark-accent/20">
                <h2 className="text-light-text dark:text-dark-text text-3xl font-jetbrains font-bold mb-6">
                  Our Mission
                </h2>
                <p className="text-light-text/80 dark:text-dark-text/80 mb-6">
                  To provide comprehensive music services that empower Christian artists and organizations in Myanmar, fostering a vibrant and sustainable music ecosystem.
                </p>
                <ul className="space-y-4">
                  <li className="flex items-start">
                    <span className="text-light-accent dark:text-dark-accent mr-3">•</span>
                    <span className="text-light-text/80 dark:text-dark-text/80">Support and promote Christian music in Myanmar</span>
                  </li>
                  <li className="flex items-start">
                    <span className="text-light-accent dark:text-dark-accent mr-3">•</span>
                    <span className="text-light-text/80 dark:text-dark-text/80">Provide accessible music education and resources</span>
                  </li>
                  <li className="flex items-start">
                    <span className="text-light-accent dark:text-dark-accent mr-3">•</span>
                    <span className="text-light-text/80 dark:text-dark-text/80">Facilitate legal music licensing and distribution</span>
                  </li>
                </ul>
              </div>

              {/* Vision */}
              <div className="bg-light-bg/30 dark:bg-dark-bg/30 rounded-3xl p-8 border border-light-accent/20 dark:border-dark-accent/20">
                <h2 className="text-light-text dark:text-dark-text text-3xl font-jetbrains font-bold mb-6">
                  Our Vision
                </h2>
                <p className="text-light-text/80 dark:text-dark-text/80 mb-6">
                  To be the leading platform for Christian music in Myanmar, connecting artists, organizations, and audiences while promoting excellence in music creation and performance.
                </p>
                <ul className="space-y-4">
                  <li className="flex items-start">
                    <span className="text-light-accent dark:text-dark-accent mr-3">•</span>
                    <span className="text-light-text/80 dark:text-dark-text/80">Build a thriving Christian music community</span>
                  </li>
                  <li className="flex items-start">
                    <span className="text-light-accent dark:text-dark-accent mr-3">•</span>
                    <span className="text-light-text/80 dark:text-dark-text/80">Create opportunities for musical growth and collaboration</span>
                  </li>
                  <li className="flex items-start">
                    <span className="text-light-accent dark:text-dark-accent mr-3">•</span>
                    <span className="text-light-text/80 dark:text-dark-text/80">Establish sustainable music industry practices</span>
                  </li>
                </ul>
              </div>
            </div>
          </div>
        </div>

        {/* Values Section */}
        <div className="py-20 px-4 bg-light-bg/50 dark:bg-dark-bg/50">
          <div className="max-w-7xl mx-auto">
            <h2 className="text-light-text dark:text-dark-text text-3xl md:text-4xl font-jetbrains font-bold text-center mb-12">
              Our Values
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
              {/* Value 1 */}
              <div className="bg-light-bg/30 dark:bg-dark-bg/30 rounded-3xl p-8 border border-light-accent/20 dark:border-dark-accent/20 hover:border-light-accent/50 dark:hover:border-dark-accent/50 hover:shadow-lg hover:shadow-light-accent/10 dark:hover:shadow-dark-accent/10 transition-all duration-300">
                <div className="text-light-accent dark:text-dark-accent mb-4">
                  <svg
                    xmlns="http://www.w3.org/2000/svg"
                    className="h-12 w-12"
                    fill="none"
                    viewBox="0 0 24 24"
                    stroke="currentColor"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={2}
                      d="M12 6V4m0 2a2 2 0 100 4m0-4a2 2 0 110 4m-6 8a2 2 0 100-4m0 4a2 2 0 110-4m0 4v2m0-6V4m6 6v10m6-2a2 2 0 100-4m0 4a2 2 0 110-4m0 4v2m0-6V4"
                    />
                  </svg>
                </div>
                <h3 className="text-light-text dark:text-dark-text text-xl font-jetbrains font-semibold mb-4">
                  Excellence
                </h3>
                <p className="text-light-text/80 dark:text-dark-text/80">
                  We strive for excellence in all aspects of our services and support.
                </p>
              </div>

              {/* Value 2 */}
              <div className="bg-light-bg/30 dark:bg-dark-bg/30 rounded-3xl p-8 border border-light-accent/20 dark:border-dark-accent/20 hover:border-light-accent/50 dark:hover:border-dark-accent/50 hover:shadow-lg hover:shadow-light-accent/10 dark:hover:shadow-dark-accent/10 transition-all duration-300">
                <div className="text-light-accent dark:text-dark-accent mb-4">
                  <svg
                    xmlns="http://www.w3.org/2000/svg"
                    className="h-12 w-12"
                    fill="none"
                    viewBox="0 0 24 24"
                    stroke="currentColor"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={2}
                      d="M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0zm6 3a2 2 0 11-4 0 2 2 0 014 0zM7 10a2 2 0 11-4 0 2 2 0 014 0z"
                    />
                  </svg>
                </div>
                <h3 className="text-light-text dark:text-dark-text text-xl font-jetbrains font-semibold mb-4">
                  Community
                </h3>
                <p className="text-light-text/80 dark:text-dark-text/80">
                  We foster a supportive community that encourages growth and collaboration.
                </p>
              </div>

              {/* Value 3 */}
              <div className="bg-light-bg/30 dark:bg-dark-bg/30 rounded-3xl p-8 border border-light-accent/20 dark:border-dark-accent/20 hover:border-light-accent/50 dark:hover:border-dark-accent/50 hover:shadow-lg hover:shadow-light-accent/10 dark:hover:shadow-dark-accent/10 transition-all duration-300">
                <div className="text-light-accent dark:text-dark-accent mb-4">
                  <svg
                    xmlns="http://www.w3.org/2000/svg"
                    className="h-12 w-12"
                    fill="none"
                    viewBox="0 0 24 24"
                    stroke="currentColor"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={2}
                      d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z"
                    />
                  </svg>
                </div>
                <h3 className="text-light-text dark:text-dark-text text-xl font-jetbrains font-semibold mb-4">
                  Integrity
                </h3>
                <p className="text-light-text/80 dark:text-dark-text/80">
                  We maintain the highest standards of integrity in all our operations.
                </p>
              </div>
            </div>
          </div>
        </div>

        {/* CTA Section */}
        <div className="py-20 px-4">
          <div className="max-w-7xl mx-auto text-center">
            <h2 className="text-light-text dark:text-dark-text text-3xl md:text-4xl font-jetbrains font-bold mb-8">
              Join Our Community
            </h2>
            <p className="text-light-text/80 dark:text-dark-text/80 text-lg mb-8 max-w-2xl mx-auto">
              Be part of our mission to empower Christian musicians and artists in Myanmar.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <NavLink
                to="/contact"
                className="bg-gradient-to-r from-light-accent to-dark-accent dark:from-dark-accent dark:to-light-accent text-light-bg dark:text-dark-bg px-8 py-3 rounded-full font-jetbrains font-semibold hover:shadow-lg hover:shadow-light-accent/20 dark:hover:shadow-dark-accent/20 hover:translate-y-[-2px] transition-all duration-300"
              >
                Contact Us
              </NavLink>
              <NavLink
                to="/what-we-provide"
                className="bg-light-bg/30 dark:bg-dark-bg/30 text-light-text dark:text-dark-text px-8 py-3 rounded-full font-jetbrains font-semibold border border-light-accent/20 dark:border-dark-accent/20 hover:border-light-accent/50 dark:hover:border-dark-accent/50 hover:shadow-lg hover:shadow-light-accent/10 dark:hover:shadow-dark-accent/10 hover:translate-y-[-2px] transition-all duration-300"
              >
                Explore Services
              </NavLink>
            </div>
          </div>
        </div>
      </div>
    </>
  );
}

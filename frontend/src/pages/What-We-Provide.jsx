import React, { useState, useEffect } from "react";
import { NavLink } from "react-router-dom";
import { HashLink } from "react-router-hash-link";
// components | sections
import Services_Overview_Section from "../components/what-we-provide/section/Services-Overview-Section";
import Music_Distribution_Section from "../components/what-we-provide/section/Music-Distribution-Section";
import Cover_Song_Licence_Section from "../components/what-we-provide/section/Cover-Song-Licence-Section";
import Church_Licence_Section from "../components/what-we-provide/section/Church-Licence-Section";
import Music_School_Section from "../components/what-we-provide/section/Music-School-Section";
import Create_Song_Section from "../components/what-we-provide/section/Create-Song-Section";
import Consultation_Services_Section from "../components/what-we-provide/section/Consultation-Services-Section";
import Call_To_Action_Section from "../components/what-we-provide/section/Call-To-Action-Section";

export default function WhatWeProvide() {
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    setIsVisible(true);

    // For scroll animations
    const handleScroll = () => {
      const elements = document.querySelectorAll(".scroll-animate");
      elements.forEach((el) => {
        const rect = el.getBoundingClientRect();
        const isInView = rect.top <= window.innerHeight * 0.75;
        if (isInView) {
          el.classList.add("animate-in");
        }
      });
    };

    window.addEventListener("scroll", handleScroll);
    handleScroll(); // Initial check

    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <>
      <div className="padding pt-[130px] pb-[30px] bg-light-bg dark:bg-dark-bg text-light-text dark:text-dark-text">
        {/* Hero Section */}
        <div
          className={`transition-all duration-1000 transform ${
            isVisible ? "translate-y-0 opacity-100" : "translate-y-10 opacity-0"
          }`}
        >
          <div className="relative rounded-3xl overflow-hidden">
            <div className="absolute inset-0 bg-gradient-to-r from-light-bg via-gray-50 to-light-bg dark:from-dark-bg dark:via-[#2C2C2E] dark:to-dark-bg z-0"></div>
            <div className="absolute inset-0 bg-[url('/images/music-notes-pattern.png')] opacity-5 z-0"></div>

            <div className="relative z-10 text-center px-4">
              <h1 className="text-4xl md:text-6xl lg:text-7xl font-bold mb-4 bg-gradient-to-r from-light-accent to-dark-accent bg-clip-text text-transparent animate-gradient drop-shadow-[0_0_2px_rgba(0,0,0,0.8)]">
                What We Provide
              </h1>
              <p className="text-lg md:text-xl text-light-text/80 dark:text-dark-text/80 max-w-3xl mx-auto mb-6">
                Comprehensive services for Christian musicians and ministries in
                Myanmar
              </p>
            </div>

            {/* Enhanced animated elements */}
            <div className="absolute top-1/4 left-1/4 w-8 h-8 rounded-full bg-gradient-to-br from-light-accent/30 to-dark-accent/20 animate-float blur-[1px]"></div>
            <div className="absolute bottom-1/3 right-1/4 w-6 h-6 rounded-full bg-gradient-to-tr from-light-accent/25 to-dark-accent/15 animate-twinkle blur-[1px]"></div>
            <div className="absolute top-1/3 right-1/3 w-4 h-4 rounded-full bg-gradient-to-bl from-light-accent/30 to-dark-accent/20 animate-spin-slow blur-[1px]"></div>
            <div
              className="absolute bottom-1/4 left-1/3 w-5 h-5 rounded-full bg-gradient-to-tl from-light-accent/20 to-dark-accent/10 animate-float blur-[1px]"
              style={{ animationDelay: "1s" }}
            ></div>
            <div
              className="absolute top-2/3 right-1/2 w-3 h-3 rounded-full bg-gradient-to-r from-light-accent/25 to-dark-accent/15 animate-twinkle blur-[1px]"
              style={{ animationDelay: "0.5s" }}
            ></div>
          </div>
        </div>

        {/* SECTION: Services Overview */}
        <Services_Overview_Section />

        {/* Left Side - Content */}
        <div className="flex flex-col lg:flex-row mt-10 gap-8">
          <div className="w-full lg:w-[75%] xl:w-[80%] space-y-8">
            {/* SECTION: Music Distribution */}
            <Music_Distribution_Section />

            {/* SECTION: Cover Song Licence */}
            <Cover_Song_Licence_Section />

            {/* SECTION: Church Licence */}
            <Church_Licence_Section />

            {/* SECTION: Music School */}
            <Music_School_Section />

            {/* SECTION: Create Song */}
            <Create_Song_Section />

            {/* SECTION: Consultation Services */}
            <Consultation_Services_Section />

            {/* SECTION: Call to Action */}
            <Call_To_Action_Section />
          </div>

          {/* Right Side - Navigation */}
          <div className="hidden lg:block lg:w-[25%] xl:w-[20%] lg:sticky lg:top-[120px] h-fit">
            <div className="bg-light-bg/50 dark:bg-dark-bg/50 backdrop-blur-sm p-6 rounded-3xl border border-light-accent/10 dark:border-dark-accent/10 shadow-[0_0_15px_rgba(0,0,0,0.1)]">
              <h3 className="text-xl font-bold text-light-text dark:text-dark-text mb-4">Quick Links</h3>
              <nav className="space-y-2">
                <HashLink
                  smooth
                  to="#music-distribution"
                  className="block text-light-text/80 dark:text-dark-text/80 hover:text-light-accent dark:hover:text-dark-accent transition-colors duration-300"
                >
                  Music Distribution
                </HashLink>
                <HashLink
                  smooth
                  to="#cover-song-licence"
                  className="block text-light-text/80 dark:text-dark-text/80 hover:text-light-accent dark:hover:text-dark-accent transition-colors duration-300"
                >
                  Cover Song Licence
                </HashLink>
                <HashLink
                  smooth
                  to="#church-licence"
                  className="block text-light-text/80 dark:text-dark-text/80 hover:text-light-accent dark:hover:text-dark-accent transition-colors duration-300"
                >
                  Church Licence
                </HashLink>
                <HashLink
                  smooth
                  to="#music-school"
                  className="block text-light-text/80 dark:text-dark-text/80 hover:text-light-accent dark:hover:text-dark-accent transition-colors duration-300"
                >
                  Music School
                </HashLink>
                <HashLink
                  smooth
                  to="#create-song"
                  className="block text-light-text/80 dark:text-dark-text/80 hover:text-light-accent dark:hover:text-dark-accent transition-colors duration-300"
                >
                  Create Song
                </HashLink>
                <HashLink
                  smooth
                  to="#consultation"
                  className="block text-light-text/80 dark:text-dark-text/80 hover:text-light-accent dark:hover:text-dark-accent transition-colors duration-300"
                >
                  Consultation Services
                </HashLink>
              </nav>
            </div>
          </div>
        </div>
      </div>

      {/* Add custom styles for scroll animations */}
      <style jsx>{`
        .scroll-animate {
          transition: opacity 1s ease-out, transform 1s ease-out;
        }
        .animate-in {
          opacity: 1 !important;
          transform: translateY(0) !important;
        }
      `}</style>
    </>
  );
}

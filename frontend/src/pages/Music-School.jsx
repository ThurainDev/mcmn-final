import React from "react";
import tunes_academy_logo from "../assets/tunes_academy_logo.jpg";
// components
import Programs_We_Offer_Section from "../components/music-school/Programs-We-Offer-Section";
import Music_Lessons_We_Teach_Section from "../components/music-school/Music-Lessons-We-Teach-Section";
import Digital_Certificate_Section from "../components/music-school/Digital-Certificate-Section";
import Our_Instructors_Section from "../components/music-school/Our-Instructors-Section";
import Student_Testimonials_Section from "../components/music-school/Student-Testimonials-Section";
import Upcoming_Events_Section from "../components/music-school/Upcoming-Events-Section";
import FAQ_Section from "../components/music-school/FAQ-Section";

export default function MusicSchool() {
  return (
    <div className="bg-[#1A2151] padding pt-[120px] pb-[30px] text-white min-h-screen">
      {/* Hero Section */}
      <div className="flex flex-col items-center text-center relative overflow-hidden ">
        <div className="absolute top-0 left-0 w-full h-full bg-[#1A2151] opacity-90 z-0"></div>
        <div className="flex flex-col md:flex-row items-center gap-4 md:gap-8">
          <img
            src={tunes_academy_logo}
            alt="Tunes Academy Logo"
            className="w-[200px] md:w-[300px] mb-4 md:mb-0"
          />
          <div className="relative z-10">
            <h1 className="text-3xl md:text-5xl font-bold font-jetbrains bg-gradient-to-r from-[#E6D28C] to-[#F0E6B8] bg-clip-text text-transparent animate-gradient">
              TUNES ACADEMY
            </h1>
            <p className="mt-2 text-lg md:text-xl font-jetbrains text-[#E6D28C]">
              Unlock your musical talent
            </p>
            <p className="mt-3 md:mt-5 font-jetbrains text-gray-300 max-w-3xl mx-auto text-sm md:text-base">
              Welcome to Tunes Academy, where we nurture musical talent through
              expert instruction and personalized learning paths. Our
              comprehensive programs cater to students of all ages and skill
              levels, providing the foundation for a lifelong appreciation and
              mastery of music.
            </p>
          </div>
        </div>
      </div>

      <div className="mt-10 md:mt-10">
        {/* Programs we offer */}
        <Programs_We_Offer_Section />

        {/* Music lessons we teach */}
        <Music_Lessons_We_Teach_Section />

        {/* SECTION: Digital Certificate */}
        <Digital_Certificate_Section />

        {/* SECTION: Our Instructors */}
        <Our_Instructors_Section />

        {/* SECTION: Student Testimonials */}
        <Student_Testimonials_Section />

        {/* SECTION: Upcoming Events */}
        <Upcoming_Events_Section />

        {/* SECTION: FAQ */}
        <FAQ_Section />
      </div>
    </div>
  );
}

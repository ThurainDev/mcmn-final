import React, { useState, useEffect } from "react";
// components | sections
import About_Section from "./section/About-Section";
import Services_Section from "./section/Services-Section";
import Distribution_Process_Section from "./section/Distribution-Process-Section";
import Benefits_Section from "./section/Benefits-Section";

export default function MusicDistribution() {
  // Animation state for scroll effects
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    setIsVisible(true);

    // For scroll animations
    const handleScroll = () => {
      const elements = document.querySelectorAll(".scroll-animate");
      elements.forEach((el) => {
        const rect = el.getBoundingClientRect();
        const isInView = rect.top < window.innerHeight - 100;
        if (isInView) {
          el.classList.add("animate-in");
        }
      });
    };

    window.addEventListener("scroll", handleScroll);
    handleScroll(); // Check on initial load

    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <>
      <div className="padding pt-[120px] pb-[60px] bg-black">
        {/* Hero Section */}
        <div
          className={`transition-all duration-1000 transform ${
            isVisible ? "translate-y-0 opacity-100" : "translate-y-10 opacity-0"
          }`}
        >
          <div className="rounded-3xl bg-[#111] border border-[#E6D28C]/10 shadow-[0_0_15px_rgba(230,210,140,0.1)] overflow-hidden p-8 md:p-12 relative">
            {/* Background elements */}
            <div className="absolute inset-0 bg-gradient-to-r from-[#111] via-black to-[#111] z-0"></div>
            <div className="absolute inset-0 bg-[url('/images/music-notes-pattern.png')] opacity-5 z-0"></div>
            <div className="absolute inset-0 bg-gradient-to-br from-[#D4AF37]/[0.07] via-transparent to-transparent z-0"></div>

            <div className="relative z-10 text-center space-y-6 max-w-4xl mx-auto">
              <h1 className="text-3xl md:text-5xl font-bold font-jetbrains bg-gradient-to-r from-[#E6D28C] to-[#D4AF37] bg-clip-text text-transparent animate-gradient">
                Music Distribution
              </h1>
              <p className="text-lg md:text-xl text-[#E6D28C]/80">
                သခင်ယေရှုရဲ့နာမတော်မြတ်၌ မဂ်လာပါလို့အားလုံးကိုနှုတ်ဆက်ပါတယ်။{" "}
                <span className="font-semibold italic">
                  Myanmar Christian Music Network{" "}
                </span>
                မှအယောက်စီတိုင်းကို နွေးထွေးစွာကြိုဆိုလိုက်ပါတယ်။
              </p>
              <div className="flex justify-center">
                <div className="h-1 w-24 bg-gradient-to-r from-[#E6D28C] to-[#D4AF37] rounded-full"></div>
              </div>
            </div>

            {/* Animated elements */}
            {/* <div className="absolute top-1/3 right-1/4 w-4 h-4 rounded-full bg-gradient-to-bl from-[#E6D28C]/30 to-[#D4AF37]/20 animate-spin-slow blur-[1px]"></div>
            <div
              className="absolute bottom-1/4 left-1/3 w-5 h-5 rounded-full bg-gradient-to-tl from-[#E6D28C]/20 to-[#D4AF37]/10 animate-float blur-[1px]"
              style={{ animationDelay: "1s" }}
            ></div> */}
          </div>
        </div>

        {/* SECTION: About */}
        <About_Section />

        {/* SECTION: Services */}
        <Services_Section />

        {/* SECTION: Distribution Process */}
        <Distribution_Process_Section />

        {/* SECTION: Benefits */}
        <Benefits_Section />

        {/* Call to Action - NEW */}
        <div className="mt-12 scroll-animate opacity-0 translate-y-10 transition-all duration-1000">
          <div className="bg-gradient-to-r from-[#111] via-black to-[#111] rounded-3xl border border-[#E6D28C]/10 shadow-[0_0_15px_rgba(230,210,140,0.1)] overflow-hidden p-8 md:p-12 relative">
            <div className="absolute inset-0 bg-[url('/images/music-notes-pattern.png')] opacity-5 z-0"></div>

            <div className="relative z-10 max-w-3xl mx-auto text-center">
              <h2 className="text-2xl md:text-3xl font-bold mb-6 bg-gradient-to-r from-[#E6D28C] to-[#D4AF37] bg-clip-text text-transparent animate-gradient">
                Ready to Share Your Music with the World?
              </h2>
              <p className="text-[#E6D28C]/80 text-lg mb-8">
                သင့်ရဲ့ ခရစ်ယာန်တေးသီချင်းများကို ကမ္ဘာတစ်ဝှမ်းသို့
                ဖြန့်ဖြူးလိုပါက ယခုပင် ကျွန်ုပ်တို့ထံ ဆက်သွယ်ပါ
              </p>
              <button className="bg-gradient-to-r from-[#E6D28C] to-[#D4AF37] text-black px-6 py-3 rounded-full text-base md:text-lg font-bold hover:shadow-[0_0_15px_rgba(230,210,140,0.5)] transition-all duration-300 transform hover:scale-105">
                Contact Us Now
              </button>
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

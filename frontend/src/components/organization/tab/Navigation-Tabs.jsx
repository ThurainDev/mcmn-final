import React from "react";

export default function Navigation_Tabs({ activeTab, setActiveTab }) {
  return (
    <>
      <div className="flex justify-center mt-8 mb-4 border-b border-[#E6D28C]/20">
        <button
          onClick={() => setActiveTab("partners")}
          className={`px-4 py-2 mx-2 text-sm md:text-base font-medium transition-all duration-300 ${
            activeTab === "partners"
              ? "text-[#D4AF37] border-b-2 border-[#D4AF37]"
              : "text-[#E6D28C]/70 hover:text-[#E6D28C]"
          }`}
        >
          Partner Organizations
        </button>
        <button
          onClick={() => setActiveTab("testimonials")}
          className={`px-4 py-2 mx-2 text-sm md:text-base font-medium transition-all duration-300 ${
            activeTab === "testimonials"
              ? "text-[#D4AF37] border-b-2 border-[#D4AF37]"
              : "text-[#E6D28C]/70 hover:text-[#E6D28C]"
          }`}
        >
          Testimonials
        </button>
        <button
          onClick={() => setActiveTab("events")}
          className={`px-4 py-2 mx-2 text-sm md:text-base font-medium transition-all duration-300 ${
            activeTab === "events"
              ? "text-[#D4AF37] border-b-2 border-[#D4AF37]"
              : "text-[#E6D28C]/70 hover:text-[#E6D28C]"
          }`}
        >
          Collaborative Events
        </button>
        <button
          onClick={() => setActiveTab("join")}
          className={`px-4 py-2 mx-2 text-sm md:text-base font-medium transition-all duration-300 ${
            activeTab === "join"
              ? "text-[#D4AF37] border-b-2 border-[#D4AF37]"
              : "text-[#E6D28C]/70 hover:text-[#E6D28C]"
          }`}
        >
          Join Us
        </button>
      </div>
    </>
  );
}

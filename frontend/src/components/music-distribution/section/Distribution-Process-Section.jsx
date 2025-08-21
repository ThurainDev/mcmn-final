import React from "react";

const Steps = [
  {
    id: 1,
    title: "Submit Your Music",
    description: "သင့်ရဲ့သီချင်းများနှင့် လိုအပ်သော အချက်အလက်များကို ပေးပို့ပါ",
  },
  {
    id: 2,
    title: "Review & Preparation",
    description:
      "ကျွန်ုပ်တို့မှ သင့်သီချင်းများကို စစ်ဆေးပြီး ဖြန့်ဖြူးရန် ပြင်ဆင်ပေးပါမည်",
  },
  {
    id: 3,
    title: "Global Distribution",
    description:
      "သင့်သီချင်းများကို ကမ္ဘာတစ်ဝှမ်းရှိ Digital Platforms များပေါ်သို့ ဖြန့်ဖြူးပေးပါမည်",
  },
];

export default function Distribution_Process_Section() {
  return (
    <>
      <div className="mt-12 scroll-animate opacity-0 translate-y-10 transition-all duration-1000">
        <div className="bg-[#111] rounded-3xl border border-[#E6D28C]/10 shadow-[0_0_15px_rgba(230,210,140,0.1)] overflow-hidden p-8 md:p-12">
          <h2 className="text-2xl md:text-3xl font-bold mb-8 text-center bg-gradient-to-r from-[#E6D28C] to-[#D4AF37] bg-clip-text text-transparent animate-gradient">
            Distribution Process
          </h2>

          {/* Steps */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 max-w-5xl mx-auto">
            {Steps.length &&
              Steps.map((step, index) => (
                <div
                  key={index}
                  className="bg-black rounded-xl overflow-hidden border border-[#E6D28C]/20 hover:border-[#E6D28C]/50 hover:shadow-[0_0_15px_rgba(230,210,140,0.2)] transition-all duration-300 transform hover:-translate-y-1 group p-6"
                >
                  <div className="w-16 h-16 rounded-full bg-[#E6D28C]/10 flex items-center justify-center text-2xl font-bold text-[#E6D28C] mb-4 mx-auto group-hover:bg-[#E6D28C]/20 transition-all duration-300">
                    {step.id}
                  </div>
                  <h3 className="text-xl font-bold text-[#E6D28C] text-center mb-3">
                    {step.title}
                  </h3>
                  <p className="text-[#E6D28C]/70 text-center leading-7">
                    {step.description}
                  </p>
                </div>
              ))}
          </div>
        </div>
      </div>
    </>
  );
}

import React from "react";

const Steps = [
  {
    id: 1,
    title: "Submit Song Details",
    description:
      "Provide information about the original song you want to cover, including title, artist, and your planned use.",
  },
  {
    id: 2,
    title: "License Processing",
    description:
      "We handle all the paperwork and secure the necessary permissions from copyright holders.",
  },
  {
    id: 3,
    title: "Release Your Cover",
    description:
      "Once approved, you'll receive your license documentation and can legally distribute your cover song.",
  },
];

export default function Licensing_Process_Section() {
  return (
    <>
      <div className="padding mt-8 scroll-animate opacity-0 translate-y-10 transition-all duration-1000">
        <div className="bg-light-bg/50 dark:bg-dark-bg/50 backdrop-blur-sm rounded-3xl border border-light-accent/10 dark:border-dark-accent/10 shadow-[0_0_15px_rgba(0,0,0,0.1)] p-8 md:p-12">
          <h2 className="text-2xl md:text-3xl font-bold mb-8 text-center bg-gradient-to-r from-light-accent to-dark-accent bg-clip-text text-transparent animate-gradient">
            How It Works
          </h2>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {Steps.map((step) => (
              <div
                key={step.id}
                className="bg-light-bg/30 dark:bg-dark-bg/30 p-6 rounded-xl border border-light-accent/10 dark:border-dark-accent/10 hover:border-light-accent/20 dark:hover:border-dark-accent/20 transition-all duration-300"
              >
                <div className="w-12 h-12 bg-gradient-to-r from-light-accent to-dark-accent rounded-full flex items-center justify-center text-black font-bold text-xl mb-4">
                  {step.id}
                </div>
                <h3 className="text-xl font-bold text-light-text dark:text-dark-text mb-3">
                  {step.title}
                </h3>
                <p className="text-light-text/80 dark:text-dark-text/80">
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

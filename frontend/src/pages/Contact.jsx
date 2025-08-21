import React, { useState, useEffect } from "react";

export default function Contact() {
  const [formData, setFormData] = useState({
    firstName: "",
    lastName: "",
    email: "",
    message: "",
  });

  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    setIsVisible(true);
  }, []);

  // Handle input changes
  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData({ ...formData, [name]: value });
  };

  // Handle form submission
  const handleSubmit = (e) => {
    e.preventDefault();
    alert("Form submitted!");
  };

  return (
    <>
      <div className="padding pt-[120px] pb-[30px] min-h-screen bg-gradient-to-b from-[#111] to-[#000] text-[#E6D28C]">
        {/* Title Section with Animation */}
        <div
          className={`text-center space-y-3 mb-12 transition-all duration-1000 transform ${
            isVisible ? "translate-y-0 opacity-100" : "translate-y-10 opacity-0"
          }`}
        >
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold font-jetbrains bg-gradient-to-r from-[#E6D28C] to-[#D4AF37] bg-clip-text text-transparent animate-gradient">
            Get In Touch
          </h2>
          <p className="text-sm md:text-base font-jetbrains text-[#E6D28C]/80 max-w-2xl mx-auto">
            Lorem Ipsum is simply dummy text of the printing and typesetting
            industry. Lorem Ipsum has been the industry's standard dummy text
            ever since the 1500s...
          </p>
        </div>

        <div className="flex flex-col lg:flex-row justify-between gap-8 md:gap-12">
          {/* Contact Information */}
          <div className="w-full lg:w-1/3 p-6 bg-[#111] rounded-lg shadow-[0_0_15px_rgba(230,210,140,0.15)] border border-[#E6D28C]/20 hover:shadow-[0_0_20px_rgba(230,210,140,0.3)] transition-all duration-500">
            <h3 className="text-xl font-semibold mb-6 text-[#E6D28C] border-b border-[#E6D28C]/30 pb-2">
              Contact Information
            </h3>
            <p className="text-sm text-[#E6D28C]/70 mb-6">
              Lorem Ipsum is simply dummy text of the printing and typesetting
              industry.
            </p>

            <div className="space-y-6">
              <div className="flex items-center group">
                <span className="mr-3 w-8 h-8 flex items-center justify-center bg-[#E6D28C]/10 rounded-full text-[#E6D28C] group-hover:bg-[#E6D28C]/20 transition-all duration-300">
                  📞
                </span>
                <span className="text-sm group-hover:text-[#E6D28C] transition-colors duration-300">
                  +959 111 222 333
                </span>
              </div>
              <div className="flex items-center group">
                <span className="mr-3 w-8 h-8 flex items-center justify-center bg-[#E6D28C]/10 rounded-full text-[#E6D28C] group-hover:bg-[#E6D28C]/20 transition-all duration-300">
                  📧
                </span>
                <span className="text-sm group-hover:text-[#E6D28C] transition-colors duration-300">
                  mcmn@org.mail.com
                </span>
              </div>
              <div className="flex items-center group">
                <span className="mr-3 w-8 h-8 flex items-center justify-center bg-[#E6D28C]/10 rounded-full text-[#E6D28C] group-hover:bg-[#E6D28C]/20 transition-all duration-300">
                  📍
                </span>
                <span className="text-sm group-hover:text-[#E6D28C] transition-colors duration-300">
                  Baw Ga St. Northokkala, Yangon
                </span>
              </div>
            </div>
          </div>

          {/* Contact Form */}
          <div className="w-full lg:w-2/3 p-6 md:p-8 bg-[#111] rounded-lg shadow-[0_0_15px_rgba(230,210,140,0.15)] border border-[#E6D28C]/20 hover:shadow-[0_0_20px_rgba(230,210,140,0.3)] transition-all duration-500 transform hover:-translate-y-1">
            <h3 className="text-xl font-semibold mb-6 text-[#E6D28C] border-b border-[#E6D28C]/30 pb-2">
              Send Us a Message
            </h3>
            <form onSubmit={handleSubmit}>
              <div className="flex flex-col md:flex-row gap-4 mb-4">
                <div className="w-full md:w-1/2 relative">
                  <input
                    type="text"
                    name="firstName"
                    value={formData.firstName}
                    onChange={handleChange}
                    placeholder="First Name"
                    className="w-full p-3 rounded-md border border-[#E6D28C]/30 bg-black/50 text-[#E6D28C] placeholder-[#E6D28C]/50 focus:outline-none focus:ring-2 focus:ring-[#E6D28C]/50 focus:border-transparent transition-all duration-300"
                  />
                </div>
                <div className="w-full md:w-1/2 relative">
                  <input
                    type="text"
                    name="lastName"
                    value={formData.lastName}
                    onChange={handleChange}
                    placeholder="Last Name"
                    className="w-full p-3 rounded-md border border-[#E6D28C]/30 bg-black/50 text-[#E6D28C] placeholder-[#E6D28C]/50 focus:outline-none focus:ring-2 focus:ring-[#E6D28C]/50 focus:border-transparent transition-all duration-300"
                  />
                </div>
              </div>

              <div className="mb-4 relative">
                <input
                  type="email"
                  name="email"
                  value={formData.email}
                  onChange={handleChange}
                  placeholder="Email"
                  className="w-full p-3 rounded-md border border-[#E6D28C]/30 bg-black/50 text-[#E6D28C] placeholder-[#E6D28C]/50 focus:outline-none focus:ring-2 focus:ring-[#E6D28C]/50 focus:border-transparent transition-all duration-300"
                />
              </div>

              <div className="mb-6 relative">
                <textarea
                  name="message"
                  value={formData.message}
                  onChange={handleChange}
                  placeholder="Message"
                  rows="4"
                  className="w-full p-3 rounded-md border border-[#E6D28C]/30 bg-black/50 text-[#E6D28C] placeholder-[#E6D28C]/50 focus:outline-none focus:ring-2 focus:ring-[#E6D28C]/50 focus:border-transparent transition-all duration-300 resize-none"
                />
              </div>

              <button
                type="submit"
                className="w-full py-3 bg-gradient-to-r from-[#E6D28C] to-[#D4AF37] text-black rounded-full text-base font-jetbrains font-bold hover:from-[#D4AF37] hover:to-[#E6D28C] transition-all duration-300 transform hover:scale-[1.02] hover:shadow-[0_0_15px_rgba(230,210,140,0.5)]"
              >
                Submit
              </button>
            </form>
          </div>
        </div>

        {/* Title Section with Animation */}
        <div
          className={`text-center mt-16 mb-12 transition-all duration-1000 transform ${
            isVisible ? "translate-y-0 opacity-100" : "translate-y-10 opacity-0"
          }`}
          style={{ transitionDelay: "200ms" }}
        >
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold font-jetbrains bg-gradient-to-r from-[#E6D28C] to-[#D4AF37] bg-clip-text text-transparent animate-gradient mb-4">
            Select Your Giving Option Below
          </h2>
        </div>

        {/* Giving Options Section */}
        <div className="flex flex-col lg:flex-row gap-8 justify-between">
          {/* Direct Transfer Section */}
          <div className="w-full lg:w-1/2 bg-[#111] p-6 md:p-8 rounded-xl shadow-[0_0_15px_rgba(230,210,140,0.15)] border border-[#E6D28C]/20 hover:shadow-[0_0_20px_rgba(230,210,140,0.3)] transition-all duration-500 ">
            <h3 className="text-xl font-semibold mb-6 flex items-center text-[#E6D28C] border-b border-[#E6D28C]/30 pb-2">
              <span className="mr-3 w-8 h-8 flex items-center justify-center bg-[#E6D28C]/10 rounded-full text-[#E6D28C]">
                💳
              </span>{" "}
              Direct Transfer
            </h3>
            <div className="space-y-6">
              <div className="p-4 rounded-lg bg-black/30 hover:bg-black/50 transition-all duration-300 border border-[#E6D28C]/10">
                <h4 className="font-semibold text-[#E6D28C]">CB BANK</h4>
                <p className="text-[#E6D28C]/70 text-sm md:text-base">
                  Name: SAW ELISHA MO, NAW RAY WAH PHAW, CHIT KO KO OO, ZIN MYO
                  OO
                </p>
                <p className="text-[#E6D28C]/70 text-sm md:text-base">
                  Account Name: 0084600100098997, 0143600900004782
                </p>
              </div>
              <div className="p-4 rounded-lg bg-black/30 hover:bg-black/50 transition-all duration-300 border border-[#E6D28C]/10">
                <h4 className="font-semibold text-[#E6D28C]">AYA BANK</h4>
                <p className="text-[#E6D28C]/70 text-sm md:text-base">
                  Name: SAW ELISHA MO, NAW RAY WAH PHAW, CHIT KO KO OO, ZIN MYO
                  OO
                </p>
                <p className="text-[#E6D28C]/70 text-sm md:text-base">
                  Account Name: 0084600100098997, 0143600900004782
                </p>
              </div>
              <div className="p-4 rounded-lg bg-black/30 hover:bg-black/50 transition-all duration-300 border border-[#E6D28C]/10">
                <h4 className="font-semibold text-[#E6D28C]">KBZ BANK</h4>
                <p className="text-[#E6D28C]/70 text-sm md:text-base">
                  Name: SAW ELISHA MO, NAW RAY WAH PHAW, CHIT KO KO OO, ZIN MYO
                  OO
                </p>
                <p className="text-[#E6D28C]/70 text-sm md:text-base">
                  Account Name: 0084600100098997, 0143600900004782
                </p>
              </div>
              <div className="p-4 rounded-lg bg-black/30 hover:bg-black/50 transition-all duration-300 border border-[#E6D28C]/10">
                <h4 className="font-semibold text-[#E6D28C]">YOMA BANK</h4>
                <p className="text-[#E6D28C]/70 text-sm md:text-base">
                  Name: SAW ELISHA MO, NAW RAY WAH PHAW, CHIT KO KO OO, ZIN MYO
                  OO
                </p>
                <p className="text-[#E6D28C]/70 text-sm md:text-base">
                  Account Name: 0084600100098997, 0143600900004782
                </p>
              </div>
            </div>
          </div>

          {/* KBZ Pay & Wave Pay Section */}
          <div className="w-full lg:w-1/2 bg-gradient-to-br from-[#000] to-[#111] text-[#E6D28C] p-6 md:p-8 rounded-xl shadow-[0_0_15px_rgba(230,210,140,0.15)] border border-[#E6D28C]/20 hover:shadow-[0_0_20px_rgba(230,210,140,0.3)] transition-all duration-500 ">
            <h3 className="text-xl font-semibold mb-6 flex items-center text-[#E6D28C] border-b border-[#E6D28C]/30 pb-2">
              <span className="mr-3 w-8 h-8 flex items-center justify-center bg-[#E6D28C]/10 rounded-full text-[#E6D28C]">
                📱
              </span>{" "}
              KBZ PAY & WAVE MONEY
            </h3>
            <div className="space-y-6">
              <div className="p-4 rounded-lg bg-black/30 hover:bg-black/50 transition-all duration-300 border border-[#E6D28C]/10">
                <h4 className="font-semibold text-[#E6D28C]">KBZ Pay</h4>
                <p className="text-[#E6D28C]/70 text-sm md:text-base">
                  Name: Mary San Min
                </p>
                <p className="text-[#E6D28C]/70 text-sm md:text-base">
                  Phone No: 09 421 120 143
                </p>
              </div>
              <div className="p-4 rounded-lg bg-black/30 hover:bg-black/50 transition-all duration-300 border border-[#E6D28C]/10">
                <h4 className="font-semibold text-[#E6D28C]">WAVE Pay</h4>
                <p className="text-[#E6D28C]/70 text-sm md:text-base">
                  Name: Mary San Min
                </p>
                <p className="text-[#E6D28C]/70 text-sm md:text-base">
                  Phone No: 09 421 120 143
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </>
  );
}

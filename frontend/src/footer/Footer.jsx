import React, { useEffect } from "react";
import { Link } from "react-router-dom";

export default function Footer() {
  useEffect(() => {
    // For scroll animations
    const handleScroll = () => {
      const elements = document.querySelectorAll(".scroll-animate");
      elements.forEach((el) => {
        const rect = el.getBoundingClientRect();
        const isInView = rect.top <= window.innerHeight * 0.9;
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
      <footer className="padding bg-gradient-to-r from-light-bg via-gray-50 to-light-bg dark:from-dark-bg dark:via-[#2C2C2E] dark:to-dark-bg font-jetbrains relative overflow-hidden">
        {/* Gold dust effect overlay */}
        <div className="absolute inset-0 z-0">
          <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,_#B89D68_0%,_transparent_70%)] dark:bg-[radial-gradient(ellipse_at_center,_#CBAE7D_0%,_transparent_70%)] opacity-[0.03] mix-blend-overlay"></div>
          <div className="absolute bottom-1/4 right-1/3 w-48 h-48 bg-[radial-gradient(ellipse_at_center,_#B89D68_0%,_transparent_70%)] dark:bg-[radial-gradient(ellipse_at_center,_#CBAE7D_0%,_transparent_70%)] opacity-[0.03] mix-blend-overlay"></div>
        </div>
        
        {/* Diagonal accent */}
        <div className="absolute inset-0 bg-gradient-to-br from-light-accent/[0.07] dark:from-dark-accent/[0.07] via-transparent to-transparent z-0"></div>
        <div className="absolute inset-0 bg-gradient-to-tl from-transparent via-transparent to-light-accent/[0.05] dark:to-dark-accent/[0.05] z-0"></div>

        {/* Main footer content */}
        <div className="relative z-10 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {/* Company Info */}
          <div className="scroll-animate opacity-0 translate-y-10">
            <h2 className="text-xl font-bold mb-4 bg-gradient-to-r from-light-accent to-dark-accent dark:from-dark-accent dark:to-light-accent bg-clip-text text-transparent animate-gradient">
              MCMN
            </h2>
            <p className="text-light-text/80 dark:text-dark-text/80 mb-4">
              Empowering artists and organizations with comprehensive music solutions.
            </p>
            <div className="flex gap-4">
              <a href="#" className="text-light-text/80 dark:text-dark-text/80 hover:text-light-accent dark:hover:text-dark-accent transition-colors duration-300">
                <svg className="w-6 h-6" fill="currentColor" viewBox="0 0 24 24" aria-hidden="true">
                  <path fillRule="evenodd" d="M22 12c0-5.523-4.477-10-10-10S2 6.477 2 12c0 4.991 3.657 9.128 8.438 9.878v-6.987h-2.54V12h2.54V9.797c0-2.506 1.492-3.89 3.777-3.89 1.094 0 2.238.195 2.238.195v2.46h-1.26c-1.243 0-1.63.771-1.63 1.562V12h2.773l-.443 2.89h-2.33v6.988C18.343 21.128 22 16.991 22 12z" clipRule="evenodd" />
                </svg>
              </a>
              <a href="#" className="text-light-text/80 dark:text-dark-text/80 hover:text-light-accent dark:hover:text-dark-accent transition-colors duration-300">
                <svg className="w-6 h-6" fill="currentColor" viewBox="0 0 24 24" aria-hidden="true">
                  <path d="M8.29 20.251c7.547 0 11.675-6.253 11.675-11.675 0-.178 0-.355-.012-.53A8.348 8.348 0 0022 5.92a8.19 8.19 0 01-2.357.646 4.118 4.118 0 001.804-2.27 8.224 8.224 0 01-2.605.996 4.107 4.107 0 00-6.993 3.743 11.65 11.65 0 01-8.457-4.287 4.106 4.106 0 001.27 5.477A4.072 4.072 0 012.8 9.713v.052a4.105 4.105 0 003.292 4.022 4.095 4.095 0 01-1.853.07 4.108 4.108 0 003.834 2.85A8.233 8.233 0 012 18.407a11.616 11.616 0 006.29 1.84" />
                </svg>
              </a>
              <a href="#" className="text-light-text/80 dark:text-dark-text/80 hover:text-light-accent dark:hover:text-dark-accent transition-colors duration-300">
                <svg className="w-6 h-6" fill="currentColor" viewBox="0 0 24 24" aria-hidden="true">
                  <path fillRule="evenodd" d="M12.315 2c2.43 0 2.784.013 3.808.06 1.064.049 1.791.218 2.427.465a4.902 4.902 0 011.772 1.153 4.902 4.902 0 011.153 1.772c.247.636.416 1.363.465 2.427.048 1.067.06 1.407.06 4.123v.08c0 2.643-.012 2.987-.06 4.043-.049 1.064-.218 1.791-.465 2.427a4.902 4.902 0 01-1.153 1.772 4.902 4.902 0 01-1.772 1.153c-.636.247-1.363.416-2.427.465-1.067.048-1.407.06-4.123.06h-.08c-2.643 0-2.987-.012-4.043-.06-1.064-.049-1.791-.218-2.427-.465a4.902 4.902 0 01-1.772-1.153 4.902 4.902 0 01-1.153-1.772c-.247-.636-.416-1.363-.465-2.427-.047-1.024-.06-1.379-.06-3.808v-.63c0-2.43.013-2.784.06-3.808.049-1.064.218-1.791.465-2.427a4.902 4.902 0 011.153-1.772A4.902 4.902 0 015.45 2.525c.636-.247 1.363-.416 2.427-.465C8.901 2.013 9.256 2 11.685 2h.63zm-.081 1.802h-.468c-2.456 0-2.784.011-3.807.058-.975.045-1.504.207-1.857.344-.467.182-.8.398-1.15.748-.35.35-.566.683-.748 1.15-.137.353-.3.882-.344 1.857-.047 1.023-.058 1.351-.058 3.807v.468c0 2.456.011 2.784.058 3.807.045.975.207 1.504.344 1.857.182.466.399.8.748 1.15.35.35.683.566 1.15.748.353.137.882.3 1.857.344 1.054.048 1.37.058 4.041.058h.08c2.597 0 2.917-.01 3.96-.058.976-.045 1.505-.207 1.858-.344.466-.182.8-.398 1.15-.748.35-.35.566-.683.748-1.15.137-.353.3-.882.344-1.857.048-1.055.058-1.37.058-4.041v-.08c0-2.597-.01-2.917-.058-3.96-.045-.976-.207-1.505-.344-1.858a3.097 3.097 0 00-.748-1.15 3.098 3.098 0 00-1.15-.748c-.353-.137-.882-.3-1.857-.344-1.023-.047-1.351-.058-3.807-.058zM12 6.865a5.135 5.135 0 110 10.27 5.135 5.135 0 010-10.27zm0 1.802a3.333 3.333 0 100 6.666 3.333 3.333 0 000-6.666zm5.338-3.205a1.2 1.2 0 110 2.4 1.2 1.2 0 010-2.4z" clipRule="evenodd" />
                </svg>
              </a>
            </div>
          </div>

          {/* Quick Links */}
          <div className="scroll-animate opacity-0 translate-y-10" style={{ transitionDelay: '100ms' }}>
            <h2 className="text-xl font-bold mb-4 bg-gradient-to-r from-light-accent to-dark-accent dark:from-dark-accent dark:to-light-accent bg-clip-text text-transparent animate-gradient">
              Quick Links
            </h2>
            <ul className="space-y-2">
              <li>
                <Link to="/about" className="text-light-text/80 dark:text-dark-text/80 hover:text-light-accent dark:hover:text-dark-accent transition-colors duration-300 flex items-center gap-2 group">
                  <span className="w-1.5 h-1.5 rounded-full bg-light-accent/70 dark:bg-dark-accent/70 group-hover:scale-125 transition-transform duration-300"></span>
                  About Us
                </Link>
              </li>
              <li>
                <Link to="/what-we-provide" className="text-light-text/80 dark:text-dark-text/80 hover:text-light-accent dark:hover:text-dark-accent transition-colors duration-300 flex items-center gap-2 group">
                  <span className="w-1.5 h-1.5 rounded-full bg-light-accent/70 dark:bg-dark-accent/70 group-hover:scale-125 transition-transform duration-300"></span>
                  Services
                </Link>
              </li>
              <li>
                <Link to="/artist" className="text-light-text/80 dark:text-dark-text/80 hover:text-light-accent dark:hover:text-dark-accent transition-colors duration-300 flex items-center gap-2 group">
                  <span className="w-1.5 h-1.5 rounded-full bg-light-accent/70 dark:bg-dark-accent/70 group-hover:scale-125 transition-transform duration-300"></span>
                  Artists
                </Link>
              </li>
              <li>
                <Link to="/song" className="text-light-text/80 dark:text-dark-text/80 hover:text-light-accent dark:hover:text-dark-accent transition-colors duration-300 flex items-center gap-2 group">
                  <span className="w-1.5 h-1.5 rounded-full bg-light-accent/70 dark:bg-dark-accent/70 group-hover:scale-125 transition-transform duration-300"></span>
                  Songs
                </Link>
              </li>
            </ul>
          </div>

          {/* Contact Info */}
          <div className="scroll-animate opacity-0 translate-y-10" style={{ transitionDelay: '200ms' }}>
            <h2 className="text-xl font-bold mb-4 bg-gradient-to-r from-light-accent to-dark-accent dark:from-dark-accent dark:to-light-accent bg-clip-text text-transparent animate-gradient">
              Contact Us
            </h2>
            <ul className="space-y-3">
              <li className="flex items-start gap-3">
                <svg className="w-6 h-6 text-light-accent dark:text-dark-accent mt-1" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
                </svg>
                <span className="text-light-text/80 dark:text-dark-text/80">
                  123 Music Street, Yangon, Myanmar
                </span>
              </li>
              <li className="flex items-center gap-3">
                <svg className="w-6 h-6 text-light-accent dark:text-dark-accent" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
                </svg>
                <a href="mailto:contact@mcmn-mm.com" className="text-light-text/80 dark:text-dark-text/80 hover:text-light-accent dark:hover:text-dark-accent transition-colors duration-300">
                  contact@mcmn-mm.com
                </a>
              </li>
              <li className="flex items-center gap-3">
                <svg className="w-6 h-6 text-light-accent dark:text-dark-accent" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" />
                </svg>
                <a href="tel:+959123456789" className="text-light-text/80 dark:text-dark-text/80 hover:text-light-accent dark:hover:text-dark-accent transition-colors duration-300">
                  +959 123 456 789
                </a>
              </li>
            </ul>
          </div>

          {/* Newsletter */}
          <div className="scroll-animate opacity-0 translate-y-10" style={{ transitionDelay: '300ms' }}>
            <h2 className="text-xl font-bold mb-4 bg-gradient-to-r from-light-accent to-dark-accent dark:from-dark-accent dark:to-light-accent bg-clip-text text-transparent animate-gradient">
              Newsletter
            </h2>
            <p className="text-light-text/80 dark:text-dark-text/80 mb-3">
              Subscribe for updates on new releases and events.
            </p>
            <div className="flex flex-col gap-2">
              <input
                type="email"
                placeholder="Your email address"
                className="px-4 py-2 rounded-lg bg-light-bg/50 dark:bg-dark-bg/50 border border-light-accent/30 dark:border-dark-accent/30 text-light-text dark:text-dark-text placeholder-light-text/50 dark:placeholder-dark-text/50 focus:outline-none focus:border-light-accent dark:focus:border-dark-accent transition-all duration-300"
              />
              <button className="px-4 py-2 bg-gradient-to-r from-light-accent to-dark-accent dark:from-dark-accent dark:to-light-accent text-black rounded-lg text-sm font-bold hover:shadow-[0_0_15px_rgba(184,157,104,0.5)] dark:hover:shadow-[0_0_15px_rgba(203,174,125,0.5)] transition-all duration-300 transform hover:scale-105">
                Subscribe
              </button>
            </div>
          </div>
        </div>

        {/* Divider with gradient */}
        <div className="relative z-10">
          <div className="h-px w-full bg-gradient-to-r from-transparent via-light-accent/30 dark:via-dark-accent/30 to-transparent my-6"></div>
        </div>

        {/* Copyright section */}
        <div className="relative z-10 flex flex-col md:flex-row justify-between items-center py-4 text-sm">
          <div className="text-light-text/70 dark:text-dark-text/70 mb-4 md:mb-0 text-center md:text-left">
            <p>© 2025 MCMN-MM.COM. All Rights Reserved.</p>
          </div>
          <div className="flex flex-wrap justify-center gap-x-4 gap-y-2">
            <Link to="/faq" className="text-light-text/70 dark:text-dark-text/70 hover:text-light-accent dark:hover:text-dark-accent transition-colors duration-300">FAQ</Link>
            <Link to="/copyright" className="text-light-text/70 dark:text-dark-text/70 hover:text-light-accent dark:hover:text-dark-accent transition-colors duration-300">Copyright</Link>
            <Link to="/privacy" className="text-light-text/70 dark:text-dark-text/70 hover:text-light-accent dark:hover:text-dark-accent transition-colors duration-300">Privacy Policy</Link>
            <Link to="/terms" className="text-light-text/70 dark:text-dark-text/70 hover:text-light-accent dark:hover:text-dark-accent transition-colors duration-300">Terms & Conditions</Link>
          </div>
        </div>

        {/* Animated particles */}
        <div className="absolute bottom-1/4 left-1/4 w-6 h-6 rounded-full bg-gradient-to-br from-light-accent/20 dark:from-dark-accent/20 to-light-accent/10 dark:to-dark-accent/10 animate-float blur-[1px]"></div>
        <div className="absolute top-1/3 right-1/4 w-4 h-4 rounded-full bg-gradient-to-tr from-light-accent/15 dark:from-dark-accent/15 to-light-accent/5 dark:to-dark-accent/5 animate-twinkle blur-[1px]"></div>
        <div 
          className="absolute top-2/3 right-1/3 w-5 h-5 rounded-full bg-gradient-to-bl from-light-accent/20 dark:from-dark-accent/20 to-light-accent/10 dark:to-dark-accent/10 animate-float blur-[1px]"
          style={{ animationDelay: "1s" }}
        ></div>
      </footer>

      {/* Add custom styles for scroll animations */}
      <style jsx="true">{`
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

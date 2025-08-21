import React, { useState } from "react";
import NavigationBar from "../navigationBar/NavigationBar";
import { Outlet } from "react-router-dom";
import Footer from "../footer/Footer";
import SignUpBox from "../components/SignUpBox";
import SignUpForm from "../components/SignUpForm";
import { ThemeProvider } from "../context/ThemeContext";

export default function Layout() {
  const [showSignUpBox, setShowSignUpBox] = useState(false);
  return (
    <ThemeProvider>
      <div className="min-h-screen bg-light-bg dark:bg-dark-bg text-light-text dark:text-dark-text transition-colors duration-300">
        <NavigationBar setShowSignUpBox={setShowSignUpBox} />
        {showSignUpBox && (
          <SignUpBox>
            <SignUpForm setShowSignUpBox={setShowSignUpBox} />
          </SignUpBox>
        )}
        <Outlet />
        <Footer />
      </div>
    </ThemeProvider>
  );
}

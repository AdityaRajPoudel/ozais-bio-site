import "./App.css";
import { useEffect, useState } from "react";

import Hero from "./components/Hero";
import About from "./components/About";
import Restaurants from "./components/Restaurants";
import SocialLinks from "./components/SocialLinks";

import qrImage from "./assets/qr.jpg";

function App() {
  const [isDark, setIsDark] = useState(false);
  const [showBackToTop, setShowBackToTop] = useState(false);

  // Apply dark mode class to body when toggled
  useEffect(() => {
    if (isDark) {
      document.body.classList.add("dark-mode");
    } else {
      document.body.classList.remove("dark-mode");
    }
  }, [isDark]);

  // Scroll listener for back-to-top visibility
  useEffect(() => {
    const handleScroll = () => {
      setShowBackToTop(window.scrollY > 250);
    };

    window.addEventListener("scroll", handleScroll);
    handleScroll();
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  // Scroll-reveal using IntersectionObserver
  useEffect(() => {
    const elements = document.querySelectorAll(".reveal");
    if (!elements.length) return;

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("reveal-visible");
          }
        });
      },
      { threshold: 0.15 }
    );

    elements.forEach((el) => observer.observe(el));

    return () => observer.disconnect();
  }, []);

  const handleBackToTop = () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const toggleDarkMode = () => setIsDark((prev) => !prev);

  return (
    <>
      {/* Floating controls in viewport */}
      <div className="floating-controls">
        {/* Floating QR to open your app / menu */}
        <a
          href="https://example.com" // TODO: replace with your real link
          target="_blank"
          rel="noreferrer"
          className="floating-qr-btn"
        >
          <img src={qrImage} alt="Scan QR" />
        </a>

        {/* Dark mode toggle */}
        <button
          className="dark-toggle"
          onClick={toggleDarkMode}
          aria-label="Toggle dark mode"
        >
          {isDark ? "☾" : "☀"}
        </button>
      </div>

      <div className="page">
        <div className="shell">
          <Hero />
          <About />
          <Restaurants />
          <SocialLinks />

          <footer className="footer">
            <span>Ozais Dewan · Pizza Chef</span>
            <span>Canberra, Australia</span>
          </footer>
        </div>

        {/* Back to top button */}
        {showBackToTop && (
          <button
            className="back-to-top"
            onClick={handleBackToTop}
            aria-label="Back to top"
          >
            ↑
          </button>
        )}
      </div>
    </>
  );
}

export default App;

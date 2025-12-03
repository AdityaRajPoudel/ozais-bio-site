// src/components/Hero.jsx
import qrImage from "../assets/qr.jpg";

export default function Hero() {
  return (
    <header className="hero">
      <div className="hero-content">
        <div className="hero-text">
          <h1 className="hero-motto">
            Love At
            <br />
            The First Slice
          </h1>
          <p className="hero-subtitle">
            Canberra-based pizza chef crafting Roman-style slices and
            slow-fermented dough.
          </p>
        </div>

        <a
          className="hero-qr-card"
          href="https://example.com" // same or different link as floating QR
          target="_blank"
          rel="noreferrer"
        >
          <img src={qrImage} alt="Scan to explore my work" />
          <span className="hero-qr-label">Scan to Download the app</span>
        </a>
      </div>
    </header>
  );
}

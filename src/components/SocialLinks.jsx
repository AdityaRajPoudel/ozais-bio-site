// src/components/SocialLinks.jsx

export default function SocialLinks() {
  return (
    <section className="card section-tilt social-section reveal">
      <h2 className="section-title">Connect with me</h2>
      <p className="social-subtitle">
        I’m open to collaborations, pop-ups, and kitchen opportunities.
      </p>

      <div className="social-buttons">
        <a
          href="https://www.linkedin.com" // TODO: your real LinkedIn
          target="_blank"
          rel="noreferrer"
          className="social-btn social-btn-linkedin social-3d"
        >
          <span className="social-icon linkedin-icon">in</span>
          <span className="social-text">LinkedIn</span>
        </a>

        <a
          href="https://www.instagram.com" // TODO: your real Instagram
          target="_blank"
          rel="noreferrer"
          className="social-btn social-btn-instagram social-3d"
        >
          <span className="social-icon instagram-icon">⌾</span>
          <span className="social-text">Instagram</span>
        </a>
      </div>

      <p className="social-note">
        I’ll add a direct email contact once the site is live and updated.
      </p>
    </section>
  );
}

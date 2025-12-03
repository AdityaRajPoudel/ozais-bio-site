// src/components/About.jsx

export default function About() {
  return (
    <section className="card about-section section-tilt reveal">
      <h2 className="section-title">About Ozais</h2>

      <div className="about-grid">
        <div className="about-text">
          <p className="about-tagline">
            Pizza Chef · 3 Years Experience · Dough Specialist
          </p>

          <p>
            I’m a pizza chef based in Canberra, Australia, with three years of
            hands-on experience working across busy pizza kitchens and pop-ups.
            My focus is on Roman-style slices, clean flavours, and dough that is
            light, airy, and easy to love.
          </p>

          <p>
            Behind every pizza I make is a simple idea: balance. From dough
            hydration and slow fermentation to careful topping choices, I aim
            for slices that feel modern yet familiar — the kind of pizza you
            remember after the first bite.
          </p>
        </div>

        <div className="about-info">
          <div className="info-pill">Based in Canberra, Australia</div>
          <div className="info-pill">Roman-style slices & events</div>
          <div className="info-pill">Dough, ovens & service flow</div>
        </div>
      </div>
    </section>
  );
}

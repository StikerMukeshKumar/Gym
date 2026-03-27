function CTA() {
  return (
    <section id="cta-banner" className="section cta-section">
      <div className="cta-bg"></div>
      <div className="cta-content">
        <div className="section-eyebrow" style={{ justifyContent: "center" }}>
          THE TIME IS NOW
        </div>
        <h2 className="cta-title">
          START YOUR FITNESS
          <br />
          <span className="accent-text">JOURNEY TODAY</span>
        </h2>
        <p>First month FREE for new members. Limited spots available.</p>
        <a href="#contact" className="btn btn-primary glow-btn btn-lg">
          CLAIM FREE MONTH →
        </a>
      </div>
    </section>
  );
}

export default CTA;
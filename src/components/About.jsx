import body from "../assets/gym/body.webp";

function About() {
  return (
    <section id="about" className="section">
      <div className="container">

        <div className="about-grid">

          {/* LEFT SIDE IMAGE */}
          <div className="about-visual">
            <div className="about-img-frame">

              <div className="about-img-main">
                <img
                  src={body}
                  alt="gym"
                  style={{
                    width: "100%",
                    height: "480px",
                    objectFit: "cover",
                    borderRadius: "10px"
                  }}
                />
              </div>

              <div className="about-img-accent"></div>

              <div className="about-badge">
                <span className="badge-num">6</span>
                <span className="badge-txt">
                  YEARS <br /> STRONG
                </span>
              </div>

            </div>
          </div>

          {/* RIGHT SIDE TEXT */}
          <div className="about-text">

            <div className="section-eyebrow">
              WHO WE ARE
            </div>

            <h2 className="section-title">
              MORE THAN A GYM.
              <br />
              <span className="accent-text">
                A LIFESTYLE.
              </span>
            </h2>

            <p className="about-body">
              APEX Gym is where champions are forged. We combine cutting-edge
              equipment, world-class trainers, and a relentless community to
              push you beyond every limit you thought you had.
            </p>

            {/* FEATURES */}
            <div className="about-feats">

              <div className="feat-item">
                <div className="feat-icon">⚡</div>
                <div>
                  <strong>State-of-the-Art Equipment</strong>
                  <p>2000+ sq ft of premium machines</p>
                </div>
              </div>

              <div className="feat-item">
                <div className="feat-icon">🔥</div>
                <div>
                  <strong>Expert Coaching</strong>
                  <p>15+ certified elite trainers</p>
                </div>
              </div>

              <div className="feat-item">
                <div className="feat-icon">🏆</div>
                <div>
                  <strong>Proven Results</strong>
                  <p>98% member transformation rate</p>
                </div>
              </div>

            </div>

            <a href="#programs" className="btn btn-primary">
              DISCOVER MORE →
            </a>

          </div>

        </div>

      </div>
    </section>
  );
}

export default About;
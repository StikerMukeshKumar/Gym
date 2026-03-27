function Contact() {
  return (
    <section id="contact" className="section">
      <div className="container">
        {/* Section Header */}
        <div className="section-header">
          <div className="section-eyebrow">GET IN TOUCH</div>
          <h2 className="section-title">
            CONTACT <span className="accent-text">US</span>
          </h2>
        </div>

        <div className="contact-grid">
          {/* Contact Form */}
          <div className="contact-form-wrap">
            <form id="contact-form" className="contact-form">
              <div className="form-row">
                <div className="form-group">
                  <label>NAME</label>
                  <input type="text" placeholder="Your name" required />
                </div>
                <div className="form-group">
                  <label>EMAIL</label>
                  <input type="email" placeholder="your@email.com" required />
                </div>
              </div>
              <div className="form-group">
                <label>SUBJECT</label>
                <input type="text" placeholder="Membership inquiry..." />
              </div>
              <div className="form-group">
                <label>MESSAGE</label>
                <textarea
                  rows="4"
                  placeholder="Tell us about your fitness goals..."
                ></textarea>
              </div>
              <button
                type="submit"
                className="btn btn-primary glow-btn"
                style={{ width: "100%" }}
              >
                SEND MESSAGE →
              </button>
            </form>
          </div>

          {/* Contact Info */}
          <div className="contact-info">
            <div className="contact-item">
              <div className="ci-icon">📍</div>
              <div>
                <strong>LOCATION</strong>
                <p>
                  Street G.T. Road, Panipat District
                  <br />
                  Panipat-132103, Haryana
                </p>
              </div>
            </div>

            <div className="contact-item">
              <div className="ci-icon">📞</div>
              <div>
                <strong>PHONE</strong>
                <p>+91 8059513600</p>
              </div>
            </div>

            <div className="contact-item">
              <div className="ci-icon">📧</div>
              <div>
                <strong>EMAIL</strong>
                <p>stikermukeshkumar@gmail.com</p>
              </div>
            </div>

            <div className="contact-item">
              <div className="ci-icon">🕐</div>
              <div>
                <strong>HOURS</strong>
                <p>
                  Mon–Fri: 5 AM – 11 PM
                  <br />
                  Sat–Sun: 6 AM – 10 PM
                  <br />
                  <span style={{ color: "var(--green)" }}>
                    Pro/Elite: 24/7
                  </span>
                </p>
              </div>
            </div>

            <div className="contact-map">
              <div className="map-placeholder">
                🗺️ APEX GYM
                <br />
                Panipat, HR
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

export default Contact;
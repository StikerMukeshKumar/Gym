function Footer() {
  return (
    <footer id="footer">
      {/* Footer Top */}
      <div className="footer-top">
        <div className="container">
          <div className="footer-grid">
            {/* Brand */}
            <div className="footer-brand">
              <div className="nav-logo" style={{ marginBottom: "16px" }}>
                <span className="logo-apex">APEX</span>
                <span className="logo-gym">GYM</span>
              </div>
              <p>Forge your legacy. Build your ultimate body. Join the APEX family.</p>
              <div className="footer-socials">
                <a href="#" className="social-btn">IG</a>
                <a href="#" className="social-btn">FB</a>
                <a href="#" className="social-btn">TW</a>
                <a href="#" className="social-btn">YT</a>
              </div>
            </div>

            {/* Quick Links */}
            <div className="footer-col">
              <h5>QUICK LINKS</h5>
              <ul>
                <li><a href="#about">About Us</a></li>
                <li><a href="#programs">Programs</a></li>
                <li><a href="#trainers">Trainers</a></li>
                <li><a href="#membership">Membership</a></li>
                <li><a href="#gallery">Gallery</a></li>
              </ul>
            </div>

            {/* Programs */}
            <div className="footer-col">
              <h5>PROGRAMS</h5>
              <ul>
                <li><a href="#">Bodybuilding</a></li>
                <li><a href="#">Weight Loss</a></li>
                <li><a href="#">CrossFit</a></li>
                <li><a href="#">Strength</a></li>
                <li><a href="#">Personal Training</a></li>
              </ul>
            </div>

            {/* Support */}
            <div className="footer-col">
              <h5>SUPPORT</h5>
              <ul>
                <li><a href="#">FAQ</a></li>
                <li><a href="#contact">Contact</a></li>
                <li><a href="#">Privacy Policy</a></li>
                <li><a href="#">Terms of Use</a></li>
                <li><a href="#">Careers</a></li>
              </ul>
            </div>
          </div>
        </div>
      </div>

      {/* Footer Bottom */}
      <div className="footer-bottom">
        <div className="container">
          <p>© 2026 APEX GYM. ALL RIGHTS RESERVED. DESIGN BY MUKESH DEV.</p>
        </div>
      </div>
    </footer>
  );
}

export default Footer;
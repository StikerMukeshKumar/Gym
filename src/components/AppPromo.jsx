function AppPromo() {
  return (
    <section id="app" className="section dark-section">
      <div className="container">
        <div className="app-promo-grid">

          {/* Text Side */}
          <div className="app-text">
            <div className="section-eyebrow">APEX ON THE GO</div>
            <h2 className="section-title">
              DOWNLOAD THE <span className="accent-text">APEX APP</span>
            </h2>
            <p>
              Track workouts, book classes, watch video guides, log nutrition,
              and connect with your trainer — all in one powerful app.
            </p>

            <div className="app-features">
              <div className="app-feat">📱 Live class booking</div>
              <div className="app-feat">📊 Progress tracking</div>
              <div className="app-feat">🎥 500+ workout videos</div>
              <div className="app-feat">🥗 Meal planner</div>
            </div>

            <div className="app-store-btns">
              <a href="#" className="store-btn">🍎 APP STORE</a>
              <a href="#" className="store-btn">▶ GOOGLE PLAY</a>
            </div>
          </div>

          {/* Visual Side */}
          <div className="app-visual">
            <div className="phone-mockup">
              <div className="phone-screen">
                📱<br />
                APEX<br />
                FITNESS APP
              </div>
            </div>
          </div>

        </div>
      </div>
    </section>
  );
}

export default AppPromo;
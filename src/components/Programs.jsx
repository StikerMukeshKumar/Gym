function Programs() {
  return (
    <section id="programs" className="section dark-section">
      <div className="container">

        <div className="section-header">
          <div className="section-eyebrow">WHAT WE OFFER</div>

          <h2 className="section-title">
            ELITE TRAINING <span className="accent-text">PROGRAMS</span>
          </h2>

          <p className="section-sub">
            Every program engineered for maximum results. Choose your path.
          </p>
        </div>

        <div className="programs-grid" id="programs-grid">

          {/* BODYBUILDING */}
          <div className="prog-card" data-prog="bodybuilding">
            <div className="prog-icon">🏋️</div>
            <div className="prog-glow"></div>

            <h3>BODYBUILDING</h3>

            <p>
              Build massive muscle with hypertrophy-focused training protocols
              designed by IFBB pros.
            </p>

            <div className="prog-meta">
              <span>12 WEEKS</span>
              <span>ADVANCED</span>
            </div>

            <a href="#" className="prog-link">
              EXPLORE →
            </a>
          </div>


          {/* WEIGHT LOSS */}
          <div className="prog-card" data-prog="weightloss">
            <div className="prog-icon">🔥</div>
            <div className="prog-glow"></div>

            <h3>WEIGHT LOSS</h3>

            <p>
              Torch fat with science-backed HIIT circuits and metabolic
              conditioning workouts.
            </p>

            <div className="prog-meta">
              <span>8 WEEKS</span>
              <span>ALL LEVELS</span>
            </div>

            <a href="#" className="prog-link">
              EXPLORE →
            </a>
          </div>


          {/* STRENGTH TRAINING */}
          <div className="prog-card featured" data-prog="strength">

            <div className="prog-featured-badge">
              MOST POPULAR
            </div>

            <div className="prog-icon">💪</div>
            <div className="prog-glow"></div>

            <h3>STRENGTH TRAINING</h3>

            <p>
              Get brutally strong with progressive overload powerlifting and
              compound movement mastery.
            </p>

            <div className="prog-meta">
              <span>16 WEEKS</span>
              <span>INTERMEDIATE</span>
            </div>

            <a href="#" className="prog-link">
              EXPLORE →
            </a>

          </div>


          {/* CARDIO */}
          <div className="prog-card" data-prog="cardio">

            <div className="prog-icon">🏃</div>
            <div className="prog-glow"></div>

            <h3>CARDIO TRAINING</h3>

            <p>
              Elevate endurance, heart health, and stamina with our dynamic
              cardio programming.
            </p>

            <div className="prog-meta">
              <span>6 WEEKS</span>
              <span>BEGINNER</span>
            </div>

            <a href="#" className="prog-link">
              EXPLORE →
            </a>

          </div>


          {/* CROSSFIT */}
          <div className="prog-card" data-prog="crossfit">

            <div className="prog-icon">⚡</div>
            <div className="prog-glow"></div>

            <h3>CROSSFIT</h3>

            <p>
              Explosive functional fitness combining Olympic lifting,
              gymnastics, and conditioning.
            </p>

            <div className="prog-meta">
              <span>ONGOING</span>
              <span>INTERMEDIATE</span>
            </div>

            <a href="#" className="prog-link">
              EXPLORE →
            </a>

          </div>


          {/* PERSONAL TRAINING */}
          <div className="prog-card" data-prog="personal">

            <div className="prog-icon">🎯</div>
            <div className="prog-glow"></div>

            <h3>PERSONAL TRAINING</h3>

            <p>
              1-on-1 sessions with elite certified trainers. Fully customized
              to your body and goals.
            </p>

            <div className="prog-meta">
              <span>FLEXIBLE</span>
              <span>ALL LEVELS</span>
            </div>

            <a href="#" className="prog-link">
              EXPLORE →
            </a>

          </div>

        </div>
      </div>
    </section>
  )
}

export default Programs
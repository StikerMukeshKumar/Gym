function Transformations() {
  return (
    <section id="transformations" className="section dark-section">
      <div className="container">

        <div className="section-header">
          <div className="section-eyebrow">REAL RESULTS</div>

          <h2 className="section-title">
            TRANSFORMATION <span className="accent-text">STORIES</span>
          </h2>
        </div>

        <div className="transforms-grid">

          {/* CARD 1 */}
          <div className="transform-card">

            <div className="transform-before-after">

              <div className="ba-side before">
                <span>BEFORE</span>
                <div className="ba-img">😔</div>
              </div>

              <div className="ba-divider">→</div>

              <div className="ba-side after">
                <span>AFTER</span>
                <div className="ba-img">💪</div>
              </div>

            </div>

            <div className="transform-info">
              <h4>JAMES R.</h4>
              <p>Lost 42 lbs in 16 weeks</p>
              <div className="stars">★★★★★</div>
            </div>

          </div>


          {/* CARD 2 */}
          <div className="transform-card">

            <div className="transform-before-after">

              <div className="ba-side before">
                <span>BEFORE</span>
                <div className="ba-img">😔</div>
              </div>

              <div className="ba-divider">→</div>

              <div className="ba-side after">
                <span>AFTER</span>
                <div className="ba-img">🏋️</div>
              </div>

            </div>

            <div className="transform-info">
              <h4>SARAH M.</h4>
              <p>Gained 18 lbs of muscle in 6 months</p>
              <div className="stars">★★★★★</div>
            </div>

          </div>


          {/* CARD 3 */}
          <div className="transform-card">

            <div className="transform-before-after">

              <div className="ba-side before">
                <span>BEFORE</span>
                <div className="ba-img">😫</div>
              </div>

              <div className="ba-divider">→</div>

              <div className="ba-side after">
                <span>AFTER</span>
                <div className="ba-img">🔥</div>
              </div>

            </div>

            <div className="transform-info">
              <h4>MIKE T.</h4>
              <p>Competed in first bodybuilding show</p>
              <div className="stars">★★★★★</div>
            </div>

          </div>

        </div>

      </div>
    </section>
  )
}

export default Transformations
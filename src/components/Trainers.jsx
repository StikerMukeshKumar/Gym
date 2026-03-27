import Marcus from "../assets/gym/Marcus.webp";
import Diana from "../assets/gym/Diana.webp";
import Jake from "../assets/gym/Jake.webp";
import aria from "../assets/gym/aria.webp";

function Trainers() {
  return (
    <section id="trainers" className="section">
      <div className="container">

        <div className="section-header">
          <div className="section-eyebrow">
            MEET THE ELITE
          </div>

          <h2 className="section-title">
            OUR <span className="accent-text">COACHES</span>
          </h2>
        </div>

        <div className="trainers-grid">

          {/* Trainer 1 */}
          <div className="trainer-card">

            <div className="trainer-img">
              <img src={Marcus} alt="Marcus" />
            </div>

            <div className="trainer-overlay">
              <div className="trainer-socials">
                <a href="#">IG</a>
                <a href="#">TW</a>
                <a href="#">YT</a>
              </div>
            </div>

            <div className="trainer-info">
              <h3>MARCUS STEEL</h3>
              <span>Head of Strength & Conditioning</span>
            </div>

          </div>

          {/* Trainer 2 */}
          <div className="trainer-card">

            <div className="trainer-img">
              <img src={Diana} alt="Diana" />
            </div>

            <div className="trainer-overlay">
              <div className="trainer-socials">
                <a href="#">IG</a>
                <a href="#">TW</a>
                <a href="#">YT</a>
              </div>
            </div>

            <div className="trainer-info">
              <h3>DIANA VOSS</h3>
              <span>IFBB Pro · Bodybuilding Coach</span>
            </div>

          </div>

          {/* Trainer 3 */}
          <div className="trainer-card">

            <div className="trainer-img">
              <img src={Jake} alt="Jake" />
            </div>

            <div className="trainer-overlay">
              <div className="trainer-socials">
                <a href="#">IG</a>
                <a href="#">TW</a>
                <a href="#">YT</a>
              </div>
            </div>

            <div className="trainer-info">
              <h3>JAKE FURY</h3>
              <span>CrossFit L3 · Endurance Specialist</span>
            </div>

          </div>

          {/* Trainer 4 */}
          <div className="trainer-card">

            <div className="trainer-img">
              <img src={aria} alt="Aria" />
            </div>

            <div className="trainer-overlay">
              <div className="trainer-socials">
                <a href="#">IG</a>
                <a href="#">TW</a>
                <a href="#">YT</a>
              </div>
            </div>

            <div className="trainer-info">
              <h3>ARIA STORM</h3>
              <span>Nutrition · Weight Loss Expert</span>
            </div>

          </div>

        </div>
      </div>
    </section>
  );
}

export default Trainers;
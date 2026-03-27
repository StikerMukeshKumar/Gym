import girlgym from "../assets/gym/beautiful-girlgym.webp";
import femalegym from "../assets/gym/beautifulfemale-gym.webp";
import energy from "../assets/gym/energy.webp";
import interior from "../assets/gym/fitness-interior-design.webp";
import gymwall from "../assets/gym/gym-wall.webp";
import shoulders from "../assets/gym/woman-barbell-shoulders.webp";

function Gallery() {
  const galleryItems = [
    { img: girlgym, title: "Weight Room", tall: true },
    { img: femalegym, title: "Cardio Zone", tall: false },
    { img: energy, title: "Free Weights", tall: false },
    { img: interior, title: "CrossFit Box", tall: true },
    { img: gymwall, title: "Combat Zone", tall: false },
    { img: shoulders, title: "Recovery Room", tall: false },
  ];

  return (
    <section id="gallery" className="section dark-section">
      <div className="container">

        <div className="section-header">
          <div className="section-eyebrow">OUR SPACE</div>
          <h2 className="section-title">
            GYM <span className="accent-text">GALLERY</span>
          </h2>
        </div>

        <div className="gallery-masonry">
          {galleryItems.map((item, idx) => (
            <div className={`gal-item ${item.tall ? "gi-tall" : ""}`} key={idx}>
              
              <div className="gal-inner">
                <img src={item.img} alt={item.title} />
              </div>

              <div className="gal-overlay">
                {item.title}
              </div>

            </div>
          ))}
        </div>

      </div>
    </section>
  );
}

export default Gallery;
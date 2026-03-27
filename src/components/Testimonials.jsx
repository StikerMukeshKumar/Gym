import { useState } from "react"

function Testimonials() {

  const [index, setIndex] = useState(0)

  const testimonials = [
    {
      text: "APEX completely changed my life. In 6 months I went from 280 lbs to 215 lbs. The coaches are world-class and the community keeps you accountable. Best investment I've ever made.",
      name: "JAMES DURANGO",
      role: "Member since 2022",
      avatar: "JD"
    },
    {
      text: "As a competitive athlete, I've trained at gyms across the country. APEX has equipment and coaching that rivals any pro facility. Marcus completely rebuilt my squat — added 80 lbs to my max.",
      name: "SARAH KLINE",
      role: "Elite Member",
      avatar: "SK"
    },
    {
      text: "I was intimidated walking in the first day. Now I can't imagine NOT being here. The 24/7 access is a game changer for my schedule, and Aria's nutrition coaching cut my body fat by 12% in 3 months.",
      name: "MIKE TORRES",
      role: "Member since 2023",
      avatar: "MT"
    }
  ]

  const nextSlide = () => {
    setIndex((index + 1) % testimonials.length)
  }

  const prevSlide = () => {
    setIndex((index - 1 + testimonials.length) % testimonials.length)
  }

  return (
    <section id="testimonials" className="section">

      <div className="container">

        <div className="section-header">

          <div className="section-eyebrow">
            WHAT THEY SAY
          </div>

          <h2 className="section-title">
            MEMBER <span className="accent-text">REVIEWS</span>
          </h2>

        </div>


        <div className="testi-slider-wrap">

          <div className="testi-track">

            {testimonials.map((item, i) => (
              <div
                className={`testi-card ${i === index ? "active" : ""}`}
                key={i}
              >

                <div className="testi-stars">
                  ★★★★★
                </div>

                <p>
                  "{item.text}"
                </p>

                <div className="testi-author">

                  <div className="testi-avatar">
                    {item.avatar}
                  </div>

                  <div>
                    <strong>{item.name}</strong>
                    <span>{item.role}</span>
                  </div>

                </div>

              </div>
            ))}

          </div>


          {/* CONTROLS */}

          <div className="testi-controls">

            <button
              className="testi-btn"
              onClick={prevSlide}
            >
              ←
            </button>


            <div className="testi-dots">

              {testimonials.map((_, i) => (
                <div
                  key={i}
                  className={`t-dot ${i === index ? "active" : ""}`}
                  onClick={() => setIndex(i)}
                />
              ))}

            </div>


            <button
              className="testi-btn"
              onClick={nextSlide}
            >
              →
            </button>

          </div>

        </div>

      </div>

    </section>
  )
}

export default Testimonials
function Achievements() {

  const awards = [
    {
      icon: "🏆",
      title: "Best Gym 2024",
      org: "Fitness Magazine Awards"
    },
    {
      icon: "🥇",
      title: "#1 Training Facility",
      org: "City Sports Authority"
    },
    {
      icon: "⭐",
      title: "5-Star Certified",
      org: "National Fitness Council"
    },
    {
      icon: "🎖️",
      title: "Excellence Award",
      org: "Health & Wellness Expo 2023"
    }
  ]

  return (
    <section id="achievements" className="section">

      <div className="container">

        <div className="section-header">

          <div className="section-eyebrow">
            OUR ACCOLADES
          </div>

          <h2 className="section-title">
            AWARDS & <span className="accent-text">ACHIEVEMENTS</span>
          </h2>

        </div>


        <div className="awards-grid">

          {awards.map((award, index) => (

            <div className="award-item" key={index}>

              <div className="award-icon">
                {award.icon}
              </div>

              <h4>
                {award.title}
              </h4>

              <p>
                {award.org}
              </p>

            </div>

          ))}

        </div>

      </div>

    </section>
  )
}

export default Achievements
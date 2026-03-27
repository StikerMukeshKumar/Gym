function Nutrition() {

  const tips = [
    {
      icon: "🥩",
      title: "PROTEIN FIRST",
      text: "Aim for 1g per pound of bodyweight. Prioritize lean meats, eggs, and whey for optimal muscle protein synthesis."
    },
    {
      icon: "💧",
      title: "HYDRATION",
      text: "Drink 1oz per pound of bodyweight daily. Performance drops 10% with just 2% dehydration."
    },
    {
      icon: "⚡",
      title: "PRE-WORKOUT FUEL",
      text: "Eat a balanced meal 2-3 hours before training. Fast carbs + protein 30 mins out for peak performance."
    },
    {
      icon: "🔄",
      title: "POST-WORKOUT WINDOW",
      text: "Consume 40g protein + fast carbs within 30 minutes of training to maximize muscle recovery."
    }
  ]

  return (
    <section id="nutrition" className="section dark-section">

      <div className="container">

        <div className="section-header">

          <div className="section-eyebrow">
            FUEL YOUR GAINS
          </div>

          <h2 className="section-title">
            NUTRITION <span className="accent-text">TIPS</span>
          </h2>

        </div>


        <div className="nutrition-grid">

          {tips.map((tip, index) => (

            <div className="nutr-card" key={index}>

              <div className="nutr-icon">
                {tip.icon}
              </div>

              <h4>
                {tip.title}
              </h4>

              <p>
                {tip.text}
              </p>

            </div>

          ))}

        </div>

      </div>

    </section>
  )
}

export default Nutrition
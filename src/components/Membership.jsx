import { useState } from "react"

function Membership() {

  const [billing, setBilling] = useState("monthly")

  const prices = {
    basic: billing === "monthly" ? 29 : 290,
    pro: billing === "monthly" ? 59 : 590,
    elite: billing === "monthly" ? 99 : 990
  }

  return (
    <section id="membership" className="section">
      <div className="container">

        <div className="section-header">
          <div className="section-eyebrow">
            CHOOSE YOUR LEVEL
          </div>

          <h2 className="section-title">
            MEMBERSHIP <span className="accent-text">PLANS</span>
          </h2>

          <p className="section-sub">
            No contracts. No hidden fees. Just results.
          </p>

          {/* TOGGLE */}
          <div className="billing-toggle">

            <button
              className={billing === "monthly" ? "active" : ""}
              onClick={() => setBilling("monthly")}
            >
              Monthly
            </button>

            <button
              className={billing === "yearly" ? "active" : ""}
              onClick={() => setBilling("yearly")}
            >
              Yearly
            </button>

          </div>

        </div>


        <div className="plans-grid">

          {/* BASIC */}
          <div className="plan-card">

            <div className="plan-name">
              BASIC
            </div>

            <div className="plan-price">
              <span className="currency">$</span>
              {prices.basic}
              <span className="period">
                /{billing === "monthly" ? "mo" : "yr"}
              </span>
            </div>

            <ul className="plan-features">
              <li>✓ Full Gym Access</li>
              <li>✓ Locker Room</li>
              <li>✓ Group Classes (5/month)</li>
              <li>✓ Fitness Assessment</li>
              <li className="dim">✗ Personal Trainer</li>
              <li className="dim">✗ Nutrition Coaching</li>
            </ul>

            <a href="#contact" className="btn btn-ghost plan-btn">
              GET STARTED
            </a>

          </div>


          {/* PRO */}
          <div className="plan-card featured-plan">

            <div className="plan-popular">
              MOST POPULAR
            </div>

            <div className="plan-name">
              PRO
            </div>

            <div className="plan-price">
              <span className="currency">$</span>
              {prices.pro}
              <span className="period">
                /{billing === "monthly" ? "mo" : "yr"}
              </span>
            </div>

            <ul className="plan-features">
              <li>✓ Full Gym Access 24/7</li>
              <li>✓ Premium Locker Room</li>
              <li>✓ Unlimited Group Classes</li>
              <li>✓ 4 Personal Training Sessions</li>
              <li>✓ Nutrition Consultation</li>
              <li className="dim">✗ VIP Recovery Suite</li>
            </ul>

            <a href="#contact" className="btn btn-primary glow-btn plan-btn">
              GET STARTED
            </a>

          </div>


          {/* ELITE */}
          <div className="plan-card">

            <div className="plan-name">
              ELITE
            </div>

            <div className="plan-price">
              <span className="currency">$</span>
              {prices.elite}
              <span className="period">
                /{billing === "monthly" ? "mo" : "yr"}
              </span>
            </div>

            <ul className="plan-features">
              <li>✓ All Pro Features</li>
              <li>✓ Unlimited Personal Training</li>
              <li>✓ VIP Recovery Suite</li>
              <li>✓ Custom Meal Planning</li>
              <li>✓ Priority Booking</li>
              <li>✓ Guest Passes (4/month)</li>
            </ul>

            <a href="#contact" className="btn btn-ghost plan-btn">
              GET STARTED
            </a>

          </div>

        </div>

      </div>
    </section>
  )
}

export default Membership
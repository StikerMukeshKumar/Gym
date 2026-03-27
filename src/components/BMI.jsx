import { useState } from "react"

function BMI() {

  const [unit, setUnit] = useState("metric")
  const [height, setHeight] = useState("")
  const [weight, setWeight] = useState("")
  const [age, setAge] = useState("")
  const [gender, setGender] = useState("male")

  const [bmi, setBmi] = useState(null)
  const [category, setCategory] = useState("Enter your data")

  const calculateBMI = () => {

    if (!height || !weight) return

    let bmiValue

    if (unit === "metric") {
      const h = height / 100
      bmiValue = weight / (h * h)
    } else {
      bmiValue = (weight / (height * height)) * 703
    }

    bmiValue = bmiValue.toFixed(1)
    setBmi(bmiValue)

    if (bmiValue < 18.5) {
      setCategory("Underweight")
    } 
    else if (bmiValue < 25) {
      setCategory("Normal")
    } 
    else if (bmiValue < 30) {
      setCategory("Overweight")
    } 
    else {
      setCategory("Obese")
    }

  }

  return (

    <section id="bmi" className="section dark-section">

      <div className="container">

        <div className="section-header">

          <div className="section-eyebrow">
            KNOW YOUR NUMBERS
          </div>

          <h2 className="section-title">
            BMI <span className="accent-text">CALCULATOR</span>
          </h2>

        </div>


        <div className="bmi-wrap">

          {/* FORM */}

          <div className="bmi-form">

            <div className="bmi-unit-toggle">

              <button
                className={`unit-btn ${unit==="metric"?"active":""}`}
                onClick={()=>setUnit("metric")}
              >
                METRIC
              </button>

              <button
                className={`unit-btn ${unit==="imperial"?"active":""}`}
                onClick={()=>setUnit("imperial")}
              >
                IMPERIAL
              </button>

            </div>


            <div className="bmi-inputs">

              <div className="bmi-field">
                <label>HEIGHT</label>
                <input
                  type="number"
                  value={height}
                  onChange={(e)=>setHeight(e.target.value)}
                  className="bmi-input"
                />
                <span className="bmi-unit">
                  {unit==="metric" ? "cm" : "in"}
                </span>
              </div>


              <div className="bmi-field">
                <label>WEIGHT</label>
                <input
                  type="number"
                  value={weight}
                  onChange={(e)=>setWeight(e.target.value)}
                  className="bmi-input"
                />
                <span className="bmi-unit">
                  {unit==="metric" ? "kg" : "lb"}
                </span>
              </div>


              <div className="bmi-field">
                <label>AGE</label>
                <input
                  type="number"
                  value={age}
                  onChange={(e)=>setAge(e.target.value)}
                  className="bmi-input"
                />
                <span className="bmi-unit">yr</span>
              </div>


              <div className="bmi-field">
                <label>GENDER</label>

                <select
                  value={gender}
                  onChange={(e)=>setGender(e.target.value)}
                  className="bmi-input"
                >
                  <option value="male">Male</option>
                  <option value="female">Female</option>
                </select>

              </div>

            </div>


            <button
              className="btn btn-primary glow-btn"
              style={{width:"100%"}}
              onClick={calculateBMI}
            >
              CALCULATE BMI
            </button>

          </div>



          {/* RESULT */}

          <div className="bmi-result">

            <div className="bmi-gauge">

              <div className="bmi-num-display">
                <span>{bmi || "--"}</span>
                <span className="bmi-category">{category}</span>
              </div>

            </div>


            <div className="bmi-scale">

              <div className="scale-item underweight">
                <span>Under 18.5</span>
                <strong>Underweight</strong>
              </div>

              <div className="scale-item normal">
                <span>18.5 – 24.9</span>
                <strong>Normal</strong>
              </div>

              <div className="scale-item overweight">
                <span>25 – 29.9</span>
                <strong>Overweight</strong>
              </div>

              <div className="scale-item obese">
                <span>30+</span>
                <strong>Obese</strong>
              </div>

            </div>


            <p className="bmi-tip">
              Calculate your BMI to receive personalized fitness recommendations.
            </p>

          </div>

        </div>

      </div>

    </section>

  )
}

export default BMI
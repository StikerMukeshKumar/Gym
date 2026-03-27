function Equipment() {

  const equipmentList = [
    {
      icon: "🏋️",
      title: "OLYMPIC PLATFORMS",
      text: "6 full competition-spec Olympic platforms with bumper plates"
    },
    {
      icon: "📊",
      title: "CABLE SYSTEMS",
      text: "Dual-adjustable pulley systems for full range motion training"
    },
    {
      icon: "🚴",
      title: "CARDIO DECK",
      text: "50+ machines: treadmills, bikes, rowers, and stairclimbers"
    },
    {
      icon: "🧲",
      title: "PLATE-LOADED",
      text: "Full selection of plate-loaded machines for compound movements"
    }
  ]

  return (
    <section id="equipment" className="section">

      <div className="container">

        <div className="section-header">

          <div className="section-eyebrow">
            WORLD-CLASS GEAR
          </div>

          <h2 className="section-title">
            GYM <span className="accent-text">EQUIPMENT</span>
          </h2>

        </div>


        <div className="equip-showcase">

          {equipmentList.map((item, index) => (

            <div className="equip-item" key={index}>

              <div className="equip-icon">
                {item.icon}
              </div>

              <h4>
                {item.title}
              </h4>

              <p>
                {item.text}
              </p>

            </div>

          ))}

        </div>

      </div>

    </section>
  )
}

export default Equipment
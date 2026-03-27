const scheduleData = [
  {
    day: "MON",
    classes: [
      { time: "6:00 AM", name: "STRENGTH", trainer: "Marcus Steel", type: "strength" },
      { time: "12:00 PM", name: "HIIT CARDIO", trainer: "Aria Storm", type: "cardio" },
      { time: "6:00 PM", name: "CROSSFIT", trainer: "Jake Fury", type: "cross" },
    ],
  },
  {
    day: "TUE",
    classes: [
      { time: "7:00 AM", name: "BODYBUILDING", trainer: "Diana Voss", type: "body" },
      { time: "5:30 PM", name: "SPIN CLASS", trainer: "Aria Storm", type: "cardio" },
    ],
  },
  {
    day: "WED",
    classes: [
      { time: "6:00 AM", name: "POWERLIFTING", trainer: "Marcus Steel", type: "strength" },
      { time: "7:00 PM", name: "CROSSFIT WOD", trainer: "Jake Fury", type: "cross" },
    ],
  },
  {
    day: "THU",
    classes: [
      { time: "6:30 AM", name: "HYPERTROPHY", trainer: "Diana Voss", type: "body" },
      { time: "12:00 PM", name: "BOOTCAMP", trainer: "Aria Storm", type: "cardio" },
    ],
  },
  {
    day: "FRI",
    classes: [
      { time: "6:00 AM", name: "DEADLIFT DAY", trainer: "Marcus Steel", type: "strength" },
      { time: "6:00 PM", name: "CROSSFIT", trainer: "Jake Fury", type: "cross" },
    ],
  },
  {
    day: "SAT",
    classes: [
      { time: "8:00 AM", name: "OPEN TRAINING", trainer: "All Trainers", type: "body" },
      { time: "10:00 AM", name: "YOGA & RECOVERY", trainer: "Aria Storm", type: "cardio" },
    ],
  },
];

function Schedule() {
  return (
    <section id="schedule" className="section">
      <div className="container">
        <div className="section-header">
          <div className="section-eyebrow">THIS WEEK</div>
          <h2 className="section-title">
            CLASS <span className="accent-text">SCHEDULE</span>
          </h2>
        </div>

        <div className="schedule-grid">
          {scheduleData.map((dayItem) => (
            <div key={dayItem.day} className="schedule-day">
              <div className="day-header">{dayItem.day}</div>
              {dayItem.classes.map((cls, index) => (
                <div key={index} className={`schedule-class sc-${cls.type}`}>
                  <div className="sc-time">{cls.time}</div>
                  <div>
                    <strong>{cls.name}</strong>
                    <span>{cls.trainer}</span>
                  </div>
                </div>
              ))}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

export default Schedule;
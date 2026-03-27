import { useState } from "react"

function VideoWorkout() {

  const videos = [
    {
      title: "FULL BODY BLAST",
      duration: "45 min",
      level: "All levels",
      trainer: "Marcus Steel"
    },
    {
      title: "CHEST & BACK",
      duration: "30 min",
      level: "Intermediate"
    },
    {
      title: "LEG DAY DESTROYER",
      duration: "40 min",
      level: "Advanced"
    },
    {
      title: "HIIT INFERNO",
      duration: "20 min",
      level: "All levels"
    },
    {
      title: "CORE CRUSHER",
      duration: "25 min",
      level: "Beginner"
    }
  ]

  const [featured, setFeatured] = useState(videos[0])

  return (

    <section id="video-workout" className="section dark-section">

      <div className="container">

        <div className="section-header">

          <div className="section-eyebrow">
            TRAIN ANYWHERE
          </div>

          <h2 className="section-title">
            VIDEO <span className="accent-text">WORKOUTS</span>
          </h2>

        </div>


        <div className="video-grid">


          {/* Featured Video */}

          <div className="video-card">

            <div className="video-thumb">
              <div className="vid-placeholder">
                ▶ {featured.title} — {featured.duration}
              </div>
            </div>

            <div className="play-btn-wrap">
              <div className="play-btn">
                ▶
              </div>
            </div>

            <div className="video-info">

              <h4>
                {featured.title}
              </h4>

              <p>
                {featured.duration} · {featured.level}
                {featured.trainer && ` · ${featured.trainer}`}
              </p>

            </div>

          </div>



          {/* Video List */}

          <div className="video-list">

            {videos.slice(1).map((video, index) => (

              <div
                className="vid-list-item"
                key={index}
                onClick={() => setFeatured(video)}
              >

                <div className="vid-list-thumb">
                  ▶
                </div>

                <div>

                  <strong>
                    {video.title}
                  </strong>

                  <p>
                    {video.duration} · {video.level}
                  </p>

                </div>

              </div>

            ))}

          </div>


        </div>

      </div>

    </section>
  )
}

export default VideoWorkout
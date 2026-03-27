import React, { useEffect, useRef } from "react";
import { gsap } from "gsap";

function Hero() {
  const canvasRef = useRef(null);

  useEffect(() => {
    const db1 = document.querySelector(".db1");
    const db2 = document.querySelector(".db2");
    const db3 = document.querySelector(".db3");

    // Floating dumbbells animation
    gsap.to([db1, db2, db3], {
      y: "-=20",
      repeat: -1,
      yoyo: true,
      duration: 2,
      stagger: 0.3,
      ease: "power1.inOut",
    });

    // Energy line flicker animation
    gsap.to(".energy-line", {
      scaleY: 1.2,
      transformOrigin: "bottom center",
      repeat: -1,
      yoyo: true,
      duration: 0.8,
      stagger: 0.2,
      ease: "power1.inOut",
    });
  }, []);

  return (
    <section id="hero">
      <canvas ref={canvasRef} id="hero-canvas"></canvas>

      <div className="hero-bg-overlay"></div>

      {/* Floating dumbbells */}
      <div className="float-db db1">🏋️</div>
      <div className="float-db db2">💪</div>
      <div className="float-db db3">🏋️</div>

      {/* Energy lines */}
      <div className="energy-line el1"></div>
      <div className="energy-line el2"></div>
      <div className="energy-line el3"></div>

      <div className="hero-content">
        <div className="hero-eyebrow">
          <span className="eyebrow-line"></span>
          <span>APEX FITNESS CLUB — EST. 2018</span>
          <span className="eyebrow-line"></span>
        </div>

        <h1 className="hero-title">
          <div className="title-line">
            <span className="word">BUILD</span>
          </div>
          <div className="title-line">
            <span className="word">YOUR</span>
            <span className="word accent">ULTIMATE</span>
          </div>
          <div className="title-line">
            <span className="word">BODY</span>
          </div>
        </h1>

        <p className="hero-sub">
          Elite training. Proven results. Unlimited potential.
          <br />
          Your transformation starts the moment you walk through our doors.
        </p>

        <div className="hero-btns">
          <a href="#membership" className="btn btn-primary glow-btn">
            JOIN NOW →
          </a>
          <a href="#programs" className="btn btn-ghost">
            EXPLORE PROGRAMS
          </a>
        </div>

        <div className="hero-stats">
          <div className="hero-stat">
            <span className="stat-n">500+</span>
            <span className="stat-l">MEMBERS</span>
          </div>
          <div className="stat-divider"></div>
          <div className="hero-stat">
            <span className="stat-n">15+</span>
            <span className="stat-l">TRAINERS</span>
          </div>
          <div className="stat-divider"></div>
          <div className="hero-stat">
            <span className="stat-n">6</span>
            <span className="stat-l">LOCATIONS</span>
          </div>
        </div>
      </div>

      <div className="hero-scroll-hint">
        <div className="scroll-line"></div>
        <span>SCROLL</span>
      </div>
    </section>
  );
}

export default Hero;
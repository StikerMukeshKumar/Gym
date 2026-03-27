import React, { useEffect } from "react";
import gsap from "gsap";

const CustomCursor = () => {
  useEffect(() => {
    const dot = document.getElementById("cursor-dot");
    const dumbbell = document.getElementById("cursor-dumbbell");

    let mx = 0, my = 0;
    let dbX = 0, dbY = 0;
    let rotAngle = 0;
    let prevMX = 0;

    const moveCursor = (e) => {
      mx = e.clientX;
      my = e.clientY;

      gsap.to(dot, { left: mx, top: my, duration: 0.1 });
      
      const deltaX = mx - prevMX;
      rotAngle += deltaX * 0.3;
      rotAngle = Math.max(-25, Math.min(25, rotAngle));
      prevMX = mx;
    };

    const lerpCursor = () => {
      dbX += (mx - dbX) * 0.1;
      dbY += (my - dbY) * 0.1;
      gsap.set(dumbbell, { left: dbX, top: dbY, rotation: rotAngle });
      rotAngle *= 0.85;
      requestAnimationFrame(lerpCursor);
    };

    window.addEventListener("mousemove", moveCursor);
    lerpCursor();

    // Example hover effect for buttons
    const buttons = document.querySelectorAll("button, a");
    buttons.forEach((el) => {
      el.addEventListener("mouseenter", () => {
        gsap.to(dumbbell, { scale: 1.6, y: -8, duration: 0.35, ease: "back.out(2)" });
      });
      el.addEventListener("mouseleave", () => {
        gsap.to(dumbbell, { scale: 1, y: 0, duration: 0.4, ease: "elastic.out(1,0.5)" });
      });
    });

    return () => {
      window.removeEventListener("mousemove", moveCursor);
      buttons.forEach((el) => {
        el.removeEventListener("mouseenter", () => {});
        el.removeEventListener("mouseleave", () => {});
      });
    };
  }, []);

  return (
    <>
      <div id="cursor-dot" style={{ position: "fixed", top: 0, left: 0, width: 8, height: 8, borderRadius: "50%", background: "#FF2D2D", pointerEvents: "none", zIndex: 9999 }}></div>
      <div id="cursor-dumbbell" style={{ position: "fixed", top: 0, left: 0, width: 80, height: 30, pointerEvents: "none", zIndex: 9998 }}>
        <svg viewBox="0 0 80 30" fill="none" xmlns="http://www.w3.org/2000/svg">
          <rect x="0" y="8" width="12" height="14" rx="3" fill="#FF2D2D"/>
          <rect x="3" y="5" width="6" height="20" rx="2" fill="#FF4444"/>
          <rect x="9" y="11" width="62" height="8" rx="3" fill="#888"/>
          <rect x="68" y="8" width="12" height="14" rx="3" fill="#FF2D2D"/>
          <rect x="71" y="5" width="6" height="20" rx="2" fill="#FF4444"/>
          <rect x="37" y="6" width="6" height="18" rx="2" fill="#666"/>
        </svg>
      </div>
    </>
  );
};

export default CustomCursor;
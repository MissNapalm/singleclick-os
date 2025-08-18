import React, { useState, useEffect } from "react";
import { Howl } from "howler";

const Dock = ({ apps, onAppClick, shine = 0 }) => {
  const [hoveredIndex, setHoveredIndex] = useState(null);
  const [isShining, setIsShining] = useState(false);

  useEffect(() => {
    console.log("Shine prop changed:", shine);
    if (shine > 0) {
      console.log("Setting isShining to true");
      setIsShining(true);
      const timer = setTimeout(() => {
        console.log("Setting isShining to false");
        setIsShining(false);
      }, 2000); // Extended to 2 seconds to see the effect better
      return () => clearTimeout(timer);
    }
  }, [shine]);

  const clickSound = new Howl({
    src: ["/click.mp3"],
    volume: 0.5,
    html5: true,
  });

  const hoverSound = new Howl({
    src: ["/whoosh.wav"],
    volume: 0.3,
    html5: true,
  });

  const handleAppClick = (app) => {
    clickSound.play();
    if (app.name !== "My Resume") {
      onAppClick(app.name);
    }
  };

  const handleAppDoubleClick = (app) => {
    if (app.name === "My Resume") {
      window.open("https://flowcv.com/resume/u2ckr5r2ktsk", "_blank");
    } else {
      onAppClick(app.name);
    }
  };

  const handleMouseEnter = (index) => {
    setHoveredIndex(index);
    hoverSound.play();
  };

  const handleMouseLeave = () => {
    setHoveredIndex(null);
  };

  console.log("isShining:", isShining);

  // 20% shrink = scale(0.8)
  return (
    <div
      style={{
        width: "fit-content",
        margin: "0 auto",
        marginTop: "3.5px",
        transform: "scale(0.92)",
        transformOrigin: "top center",
      }}
    >
      <div
        className="dock"
        style={{
          height: "101px",
          display: "flex",
          justifyContent: "center",
          alignItems: "center",
          background:
            "linear-gradient(90deg, rgba(16,0,24,0.72) 0%, rgba(28,0,40,0.72) 100%)",
          backdropFilter: "blur(16px) saturate(180%)",
          WebkitBackdropFilter: "blur(16px) saturate(180%)",
          border: "1.5px solid rgba(255,255,255,0.22)",
          boxShadow: "0 2px 5px rgba(0, 0, 0, 0.2)",
          borderRadius: "18px",
          padding: "0 32px",
          margin: "0 auto",
          width: "fit-content",
          minWidth: 0,
          position: "relative",
          overflow: "hidden",
        }}
      >
        {/* Shine overlay */}
        {isShining && (
          <div
            style={{
              position: "absolute",
              top: 0,
              left: "-100%",
              width: "100%",
              height: "100%",
              background: "linear-gradient(120deg, transparent 0%, rgba(255,255,255,0.8) 50%, transparent 100%)",
              zIndex: 10,
              pointerEvents: "none",
              animation: "shineMove 1.5s ease-out forwards",
            }}
          />
        )}
        
        {apps.map((app, index) => (
          <div
            key={index}
            className="dock-icon-container"
            onClick={() => handleAppClick(app)}
            onDoubleClick={() => handleAppDoubleClick(app)}
            onMouseEnter={() => handleMouseEnter(index)}
            onMouseLeave={handleMouseLeave}
            style={{
              display: "flex",
              flexDirection: "column",
              alignItems: "center",
              justifyContent: "center",
              margin: "0 15px",
              cursor: "pointer",
              height: "100%",
              position: "relative",
              transition: "none",
              transform: "none",
            }}
          >
            <div
              className="dock-icon"
              style={{
                margin: "0",
                marginTop: "-6px",
                transition: "transform 0.25s cubic-bezier(0.4,0,0.2,1)",
                transform: hoveredIndex === index ? "scale(1.16)" : "scale(1)",
                position: "relative",
                zIndex: 2,
                WebkitFontSmoothing: "antialiased",
                MozOsxFontSmoothing: "grayscale",
              }}
            >
              {/* Smooth growing/fading glow effect */}
              <div
                className="dock-glow-anim"
                style={{
                  position: "absolute",
                  top: "50%",
                  left: "50%",
                  transform: "translate(-50%, -50%)",
                  width: "80px",
                  height: "80px",
                  background: "radial-gradient(circle, rgba(255,255,255,0.18) 0%, rgba(255,255,255,0.12) 35%, rgba(255,255,255,0.06) 65%, transparent 100%)",
                  borderRadius: "50%",
                  filter: "blur(6px)",
                  pointerEvents: "none",
                  zIndex: -1,
                  opacity: hoveredIndex === index ? 1 : 0,
                  transform: hoveredIndex === index 
                    ? "translate(-50%, -50%) scale(1.2)" 
                    : "translate(-50%, -50%) scale(0.6)",
                  transition: "opacity 0.5s ease-in-out, transform 0.5s ease-in-out",
                }}
              />
              {typeof app.icon === "string" ? (
                <span style={{ 
                  fontSize: "35px",
                  filter: hoveredIndex === index
              ? `drop-shadow(0 0 4px rgba(255,255,255,0.4)) 
                drop-shadow(0 0 8px rgba(255,255,255,0.15))
                brightness(1.07)`
                    : "none",
                  position: "relative",
                  zIndex: 1,
                  transition: "filter 0.3s ease-in-out",
                }}>{app.icon}</span>
              ) : (
                <div style={{
                  filter: hoveredIndex === index 
              ? `drop-shadow(0 0 4px rgba(255,255,255,0.4))
                drop-shadow(0 0 8px rgba(255,255,255,0.15))
                brightness(1.07)`
                    : "none",
                  position: "relative",
                  zIndex: 1,
                  transition: "filter 0.3s ease-in-out",
                }}>
                  {app.icon}
                </div>
              )}
            </div>
            <span
              style={{
                color: "white",
                fontSize: "19px",
                marginTop: "-6px",
                opacity: hoveredIndex === index ? 1 : 0.7,
                transition: "all 0.3s ease",
                textShadow: hoveredIndex === index 
                  ? "0 0 4px rgba(255,255,255,0.25), 0 2px 4px rgba(0,0,0,0.5)"
                  : "0 2px 4px rgba(0, 0, 0, 0.5)",
                fontFamily:
                  "'Inter', 'Montserrat', 'Poppins', -apple-system, BlinkMacSystemFont, 'Segoe UI', sans-serif",
                fontWeight: "300",
                letterSpacing: "0.4px",
                zIndex: 2,
              }}
            >
              {app.name}
            </span>
          </div>
        ))}
        
        <style jsx>{`
          @keyframes shineMove {
            0% {
              left: -100%;
            }
            100% {
              left: 200%;
            }
          }
        `}</style>
      </div>
    </div>
  );
};

export default Dock;
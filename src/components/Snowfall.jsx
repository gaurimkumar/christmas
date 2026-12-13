
import { useState } from "react";
import { Lightbulb, Sparkles } from "lucide-react";

const Snowfall = () => {
  const [lightsOn, setLightsOn] = useState(true);

  const snowflakes = Array.from({ length: 65 });
  const lights = Array.from({ length: 28 });
  const sparkles = Array.from({ length: 12 });

  return (
    <>
      {/* Falling Snow */}
      <div className="snow-container">
        {snowflakes.map((_, index) => (
          <span
            key={index}
            className="snowflake"
            style={{
              left: `${(index * 17) % 100}%`,
              animationDuration: `${7 + (index % 8)}s`,
              animationDelay: `${-(index % 12)}s`,
              fontSize: `${10 + (index % 4) * 4}px`,
            }}
          >
            ❄
          </span>
        ))}
      </div>

      {/* Christmas Lights */}
      <div className={`christmas-lights ${lightsOn ? "lights-on" : "lights-off"}`}>
        {lights.map((_, index) => (
          <span className="light-wire" key={index}>
            <i className="light-bulb"></i>
          </span>
        ))}
      </div>

      {/* Flying Santa */}
      <div className="flying-santa">
        🎅🏻🛷
      </div>

      {/* Floating Sparkles */}
      <div className="sparkle-container">
        {sparkles.map((_, index) => (
          <span
            key={index}
            className="floating-sparkle"
            style={{
              left: `${(index * 29) % 100}%`,
              top: `${(index * 37) % 85}%`,
              animationDelay: `${index * 0.4}s`,
            }}
          >
            ✨
          </span>
        ))}
      </div>

      {/* Christmas Tree */}
      <div className="floating-tree">
        <div className="tree-star">⭐</div>
        <div className="tree-emoji">🎄</div>
        <div className="tree-gifts">🎁 🎁</div>
      </div>

      {/* Lights Toggle */}
      <button
        className="lights-toggle"
        onClick={() => setLightsOn(!lightsOn)}
        title="Toggle Christmas lights"
      >
        {lightsOn ? <Lightbulb size={18} /> : <Sparkles size={18} />}
        {lightsOn ? "Lights On" : "Lights Off"}
      </button>
    </>
  );
};

export default Snowfall;

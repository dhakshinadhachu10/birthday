import React from "react";

function Balloons() {
  return (
    <div className="balloon-container">
      {Array.from({ length: 15 }).map((_, i) => (
        <div
          className="balloon"
          key={i}
          style={{
            left: `${Math.random() * 100}%`,
            animationDelay: `${Math.random() * 5}s`,
          }}
        >
          🎈
        </div>
      ))}
    </div>
  );
}

export default Balloons;
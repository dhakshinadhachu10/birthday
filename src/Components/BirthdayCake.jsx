import React, { useState } from "react";

function BirthdayCake() {
  const [blown, setBlown] = useState(false);

  return (
    <section className="cake-section">
      <h2>Make A Wish, Monisha! 🎂</h2>

      <div className="cake">
        <div className="candle">
          <div className={`flame ${blown ? "hidden" : ""}`}></div>
        </div>

        <div className="cake-top"></div>
        <div className="cake-middle"></div>
        <div className="cake-bottom"></div>
      </div>

      <button onClick={() => setBlown(!blown)}>
        {blown ? "Light Again 🕯️" : "Blow The Candle 💨"}
      </button>

      {blown && <h3>May all your dreams come true! ❤️</h3>}
    </section>
  );
}

export default BirthdayCake;
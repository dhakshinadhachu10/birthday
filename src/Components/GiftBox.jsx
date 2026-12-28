import React, { useState } from "react";

function GiftBox() {
  const [opened, setOpened] = useState(false);

  return (
    <section className="gift-section">
      <h2>A Special Surprise For You 🎁</h2>

      <div
        className={`gift ${opened ? "opened" : ""}`}
        onClick={() => setOpened(!opened)}
      >
        <div className="gift-lid"></div>
        <div className="gift-body">
          <div className="gift-ribbon"></div>
        </div>
      </div>

      {opened && (
        <h3 className="surprise">
          You are not just special, you are someone who makes my world beautiful.
May your smile never fade, and may happiness follow you everywhere.
No matter where life takes us, a part of my heart will always wish the best for you.
Keep shining, keep smiling, and always be happy. ❤️✨ 
        </h3>
      )}

      <p>Click the gift box to open your surprise!</p>
    </section>
  );
}

export default GiftBox;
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
        <h2 className="surprise">
          You Are Special To Me, Monisha! ❤️And I always be with you 
        </h2>
      )}

      <p>Click the gift box to open your surprise!</p>
    </section>
  );
}

export default GiftBox;
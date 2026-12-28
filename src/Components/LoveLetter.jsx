import React, { useState } from "react";

function LoveLetter() {
  const [opened, setOpened] = useState(false);

  return (
    <section className="letter-section">
      <h2>A Little Message For You 💌</h2>

      <div
        className={`letter ${opened ? "letter-open" : ""}`}
        onClick={() => setOpened(!opened)}
      >
        {opened ? (
          <div className="letter-content">
            <h2>Dear Monisha ❤️</h2>

            <p>
              On your special day, I wish you endless
              happiness, beautiful memories and
              countless reasons to smile.
            </p>

            <p>
              Keep smiling and keep shining.
              You deserve all the happiness in the world!
            </p>

            <h3>Happy Birthday Dear! 🎂❤️</h3>
          </div>
        ) : (
          <h2>💌 Open Your Letter</h2>
        )}
      </div>
    </section>
  );
}

export default LoveLetter;
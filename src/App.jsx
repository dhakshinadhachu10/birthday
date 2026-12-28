
import React, { useRef, useState } from "react";

import Balloons from "./Components/Balloons";
import GiftBox from "./Components/GiftBox";
import BirthdayCake from "./Components/BirthdayCake";
import LoveLetter from "./Components/LoveLetter";
import Gallery from "./Components/Gallery";

function App() {
  const audioRef = useRef(null);
  const [playing, setPlaying] = useState(false);

  // Play / Pause Music
  const toggleMusic = async () => {
    const audio = audioRef.current;

    if (!audio) return;

    if (audio.paused) {
      try {
        await audio.play();
        setPlaying(true);
      } catch (error) {
        console.error("Music playback failed:", error);
        setPlaying(false);
      }
    } else {
      audio.pause();
      setPlaying(false);
    }
  };

  return (
    <div className="app">

      {/* Background Music */}
      <audio
        ref={audioRef}
        loop
        preload="auto"
        onPlay={() => setPlaying(true)}
        onPause={() => setPlaying(false)}
      >
        <source
          src="/music/Hey%20Minnale.mp3"
          type="audio/mpeg"
        />
        Your browser does not support audio.
      </audio>

      {/* Music Button */}
      <button
        className="music-btn"
        onClick={toggleMusic}
      >
        {playing ? "⏸ Pause Music" : "🎵 Play Music"}
      </button>

      {/* Floating Balloons */}
      <Balloons />

      {/* Hero Section */}
      <header className="hero">
        <h1>Happy Birthday</h1>
        <h2>Monisha ❤️</h2>

        <p>
          Today is all about you!
          May your life be filled with love and happiness.
        </p>

        <div className="heart">💖</div>

        <a href="#gift" className="surprise-btn">
          Explore Your Surprise ✨
        </a>
      </header>

      {/* Gift Section */}
      <div id="gift">
        <GiftBox />
      </div>

      {/* Birthday Cake */}
      <BirthdayCake />

      {/* Love Letter */}
      <LoveLetter />

      {/* Photo Gallery */}
      <Gallery />

      {/* Footer */}
      <footer>
        <h2>Happy Birthday Monisha! ❤️</h2>

        <p>Made with lots of love 💕</p>

        <p>
          BY : <span><em>Dhakshina......</em></span>
        </p>
      </footer>

    </div>
  );
}

export default App;

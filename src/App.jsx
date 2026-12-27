import React from "react";

import Balloons from "./Components/Balloons";
import GiftBox from "./Components/GiftBox";
import BirthdayCake from "./Components/BirthdayCake";
import LoveLetter from "./Components/LoveLetter";
import Gallery from "./Components/Gallery";

function App() {
  return (
    <div className="app">
      <Balloons />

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

      <div id="gift">
        <GiftBox />
      </div>

      <BirthdayCake />
      <LoveLetter />
      <Gallery />

      <footer>
        <h2>Happy Birthday Monisha! ❤️</h2>
        <p>Made with lots of love 💕</p>
        <p>BY : <span><em>Dhakshina......</em></span></p>
      </footer>
    </div>
  );
}

export default App;
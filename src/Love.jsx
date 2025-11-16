import React, { useRef } from "react";
import "./love.css";
import { birthday, img1, img2, img3, img4, img5 } from "./assets/index";
import { useNavigate } from "react-router-dom";

const LoveSurprise = ({ name = "Tithi", from = "Surjo" }) => {
  const audioRef = useRef(null);
  const navigate=useNavigate()
  const playMusic = () => {
    audioRef.current.play();
  };

  const stopMusic = () => {
    audioRef.current.pause();
  };

  const createAnimation = (type, symbol) => {
    const elem = document.createElement("div");
    elem.className = type;
    elem.innerText = symbol;
    elem.style.left = Math.random() * 90 + "vw";
    document.body.appendChild(elem);

    setTimeout(() => elem.remove(), 3500);
  };

  const kissRain = () => {
    for (let i = 0; i < 15; i++) {
      setTimeout(() => createAnimation("kiss-drop", "💋"), i * 200);
    }
  };

  const heartRain = () => {
    for (let i = 0; i < 20; i++) {
      setTimeout(() => createAnimation("heart-rain", "❤️"), i * 150);
    }
  };

  const paperFall = () => {
    for (let i = 0; i < 25; i++) {
      setTimeout(() => createAnimation("paper-fall", "🎉"), i * 120);
    }
  };

  const bigSurprise = () => {
    const elem = document.createElement("div");
    elem.className = "big-love";
    elem.innerText = "💖";
    document.body.appendChild(elem);
    setTimeout(() => elem.remove(), 2000);
  };

  return (
    <>
      <audio ref={audioRef} loop src={birthday}></audio>

      <div className="love-container">
        <h1 className="love-title">Happy Birthday, {name} ❤️</h1>
        <p className="love-subtitle">You are my everything, my love, my forever.</p>

        <div className="love-gallery">
          <div className="love-photo ripple"><img src={img1} alt="p1" /></div>
          <div className="love-photo ripple"><img src={img2} alt="p2" /></div>
          <div className="love-photo ripple"><img src={img3} alt="p3" /></div>
          <div className="love-photo ripple"><img src={img4} alt="p4" /></div>
          <div className="love-photo ripple"><img src={img5} alt="p5" /></div>
        </div>

        <div className="music-buttons">
          <button onClick={playMusic}>▶ Start Music</button>
          <button onClick={stopMusic}>⛔ Stop Music</button>
        </div>

        <div className="love-buttons">
          <button onClick={kissRain}>💋 Kiss Rain</button>
          <button onClick={heartRain}>❤️ Heart Rain</button>
          <button onClick={paperFall}>🎉 Birthday Paper</button>
          <button onClick={bigSurprise}>💖 Big Surprise</button>
        </div>

        <p className="love-message">I love you endlessly, from my soul to yours. ❤️</p>
        <p className="love-footer">From: {from}</p>

        <div className="bottom-buttons">
          <button onClick={() => navigate("/surprise")}>🎁 Surprise Box</button>
          <button onClick={() => navigate("/gallery")}>📸 View Gallery</button>
        </div>
      </div>
    </>
  );
};

export default LoveSurprise;

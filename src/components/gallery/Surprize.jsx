import React, { useRef } from "react";
import "./Surprize.css";
import { birthday } from "../../assets/index"; // <-- adjust path if needed

function Gallery() {
  const audioRef = useRef(null);

  const playMusic = () => {
    audioRef.current.play();
  };

  const stopMusic = () => {
    audioRef.current.pause();
  };

  const loveMessages = [
    "Tithi, you’re the kind of person who makes even ordinary days feel special.",
    "Every time I see you, I fall in love again—without even trying.",
    "You don’t just look beautiful… you feel beautiful, you speak beautiful, you love beautiful.",
    "I swear, your smile is the most peaceful place in the whole world.",
    "You make me proud, you make me calm, you make me better—just by being you.",
    "You’re not just my girlfriend; you’re my happiest decision ever.",
    "There are millions of people in the world, but still… my heart chose you, only you.",
    "When I talk to you, every stress disappears. You’re my comfort zone.",
    "You’re so naturally beautiful, it feels like God took extra time while creating you.",
    "I don’t know how you do it… but you make everything around you feel lighter, happier, and warmer."
  ];

  const randomMessage = loveMessages[Math.floor(Math.random() * loveMessages.length)];

  return (
    <div className="gallery-container">

      {/* Background Music */}
      <audio ref={audioRef} loop src={birthday}></audio>

      {/* MUSIC BUTTONS */}
      <div className="music-controls">
        <button className="music-btn play" onClick={playMusic}>🎶 Play Music</button>
        <button className="music-btn stop" onClick={stopMusic}>⛔ Stop Music</button>
      </div>

      {/* Surprise Box */}
      <div className="surprise-box">
        <h2>💖 For My Tithi 💖</h2>
        <p>{randomMessage}</p>
      </div>

      {/* List of All Messages */}
      <div className="all-messages">
        {loveMessages.map((message, index) => (
          <p key={index}>{message}</p>
        ))}
      </div>
    </div>
  );
}

export default Gallery;

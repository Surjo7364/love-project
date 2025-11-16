import React from "react";
import { imagesArray } from "../../assets";
import "./gallery.css";

function Gallery() {
  return (
    <div className="gallery-wrapper">

      {/* Floating Hearts */}
      <div className="heart-container">
        {[...Array(18)].map((_, i) => (
          <div key={i} className="heart"></div>
        ))}
      </div>

      <h1 className="gallery-heading">Beautiful Memories ❤️</h1>
      <p className="gallery-subtitle">Every moment with you feels magical ✨</p>

      {/* 💗 IMAGE GALLERY GRID AREA */}
      <div className="gallery-grid">
        {imagesArray.map((item, index) => (
          <div key={index} className="gallery-card">
            <img src={item.img} className="gallery-img" alt={`img-${index}`} />
            <div className="gallery-info">
              <h3>{item.title || "Special Moment"}</h3>
              <p>{item.desc || "Captured with love ❤️"}</p>
            </div>
          </div>
        ))}
      </div>

    </div>
  );
}

export default Gallery;

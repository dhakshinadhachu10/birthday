
import React from "react";

function Gallery() {
  const photos = [
    "/images/moni1.jpeg",
    "/images/moni2.jpeg",
    "/images/moni3.jpeg",
  ];

  return (
    <section className="gallery-section">
      <h2>
        Nee enkuda innum oru picture kuda edukkala.
        Still unnodaiya picture enakku eppovum oru
        special memory 📸❤️
      </h2>

      <div className="gallery">
        {photos.map((photo, index) => (
          <div className="photo-card" key={index}>
            <img
              src={photo}
              alt={`Memory ${index + 1}`}
            />
            <p>Beautiful Memory ❤️</p>
          </div>
        ))}
      </div>
    </section>
  );
}

export default Gallery;

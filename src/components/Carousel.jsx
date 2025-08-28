import React from "react";
export default function Carousel({ slides = [] }) {
  return (
    <div className="carousel">
      {slides.map((s) => (
        <div className="item" key={s.id}>
          <img src={s.image} alt={s.caption} />
          <p>{s.caption}</p>
        </div>
      ))}
    </div>
  );
}

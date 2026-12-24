"use client";

import { useEffect, useState } from "react";

export type HomeCarouselSlide = {
  image: string;
  alt: string;
  label: string;
  caption: string;
};

export function HomeCarousel({ slides }: { slides: HomeCarouselSlide[] }) {
  const [active, setActive] = useState(0);
  const [paused, setPaused] = useState(false);
  const current = slides[active] || slides[0];

  useEffect(() => {
    if (paused || slides.length < 2) return;
    const timer = window.setInterval(
      () => setActive((index) => (index + 1) % slides.length),
      5200,
    );
    return () => window.clearInterval(timer);
  }, [paused, slides.length]);

  if (!current) return null;

  return (
    <div
      className="hero-art home-carousel"
      aria-label="Oasis Care Services highlights"
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
    >
      <div className="art-backdrop" />
      <div className="carousel-image-frame">
        {slides.map((slide, index) => (
          <div
            className={`carousel-image${index === active ? " is-active" : ""}`}
            key={`${slide.image}-${index}`}
            style={{ backgroundImage: `url("${slide.image}")` }}
            role="img"
            aria-label={slide.alt}
          />
        ))}
      </div>
      <div className="art-sticker">
        <span>Care that</span>
        <strong>
          feels like
          <br />
          you.
        </strong>
        <i>✳</i>
      </div>
      <div className="art-caption">
        <span>
          {String(active + 1).padStart(2, "0")} / {current.label}
        </span>
        <span>{current.caption}</span>
      </div>
      <div className="carousel-controls">
        <button
          type="button"
          aria-label="Previous image"
          onClick={() =>
            setActive((index) => (index - 1 + slides.length) % slides.length)
          }
        >
          ←
        </button>
        <div className="carousel-dots">
          {slides.map((slide, index) => (
            <button
              type="button"
              key={`${slide.label}-${index}`}
              className={index === active ? "is-active" : ""}
              aria-label={`Show image ${index + 1}`}
              aria-current={index === active ? "true" : undefined}
              onClick={() => setActive(index)}
            />
          ))}
        </div>
        <button
          type="button"
          aria-label="Next image"
          onClick={() => setActive((index) => (index + 1) % slides.length)}
        >
          →
        </button>
      </div>
    </div>
  );
}

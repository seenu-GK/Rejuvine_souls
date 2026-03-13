import React, { useState, useEffect } from "react";
import "./Hero.css";
import indonesia from '../assets/InternationalTour/indonesia.jpg';

const Hero = () => {
   const slides = [
    {
      image:
        "https://images.unsplash.com/photo-1501785888041-af3ef285b470?q=80&w=2070&auto=format&fit=crop",
      label: "Swiss Alps",
      word: "life-changing",
    },
    {
      image:
        "https://images.unsplash.com/photo-1526772662000-3f88f10405ff?q=80&w=2070&auto=format&fit=crop",
      label: "Santorini",
      word: "extraordinary",
    },
    {
      image:
        "https://images.unsplash.com/photo-1500530855697-b586d89ba3ee?q=80&w=2070&auto=format&fit=crop",
      label: "Iceland",
      word: "adventurous",
    },
    {
      image:indonesia,
      label: "Bali",
      word: "unforgettable",
    },
  ];

  const [current, setCurrent] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrent((prev) => (prev + 1) % slides.length);
    }, 4500);
    return () => clearInterval(interval);
  }, []);
  return (
  <>
    <div className="rs-hero">
      {/* SLIDES */}
      {slides.map((slide, index) => (
        <div
          key={index}
          className={`rs-hero-slide ${index === current ? "rs-hero-active" : ""}`}
          style={{ backgroundImage: `url(${slide.image})` }}
        />
      ))}

      <div className="rs-hero-overlay" />

      {/* BADGE */}
      <div className="rs-hero-badge">
        No.1 Travel Brand
        <br />
        South India
      </div>

      {/* CONTENT */}
      <div className="rs-hero-content">
        <h1>
          Make your journey{" "}
          <span key={current} className="rs-hero-dynamic">
            {slides[current].word}
          </span>
        </h1>
        <div className="rs-hero-stats">
          <div>
            <h3>50K+</h3>
            <p>Abroad Trips</p>
          </div>
          <div>
            <h3>460+</h3>
            <p>Destinations</p>
          </div>
          <div>
            <h3>25+</h3>
            <p>Years Est.</p>
          </div>
        </div>
      </div>

      {/* INDICATORS */}
      <div className="rs-hero-indicators">
        {slides.map((_, i) => (
          <span
            key={i}
            className={i === current ? "rs-hero-indicator-active" : ""}
            onClick={() => setCurrent(i)}
          />
        ))}
      </div>

      {/* SCROLL */}
      <div className="rs-hero-scroll">
        <span>Scroll</span>
      </div>
    </div>
  
  </>
)};

export default Hero;
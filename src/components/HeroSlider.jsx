import React, { useState, useEffect, useRef } from "react";
import "./HeroSlider.css";

const slides = [
  {
    image: "/img1.webp",
    text: "Beyond customer obsession: Engineering data mastery for what comes next.",
  },
  {
    image: "/img2.webp",
    text: "Virtusa Named a 2025 Market Leader in Generative Enterprise Services.",
  },
  {
    image: "/img3.webp",
    text: "Big Name: GenAI services. Virtusa Helio: Illuminating next generation of enterprise innovation with generative AI services.",
  },
];

const buttons = [
  { label: "Customer obsession", slideIndex: 0 },
  { label: "HFS Research", slideIndex: 1 },
  { label: "GenAI services", slideIndex: 2 },
];

const HeroSlider = () => {
  const [current, setCurrent] = useState(0);
  const [progress, setProgress] = useState(0);
  const intervalRef = useRef(null);
  const progressRef = useRef(null);

  useEffect(() => {
    startSlideInterval();
    return () => {
      clearInterval(intervalRef.current);
      clearInterval(progressRef.current);
    };
  }, [current]);

  const startSlideInterval = () => {
    clearInterval(intervalRef.current);
    clearInterval(progressRef.current);
    setProgress(0);

    const duration = 5000;
    const stepTime = 50;
    let elapsed = 0;

    progressRef.current = setInterval(() => {
      elapsed += stepTime;
      setProgress((elapsed / duration) * 100);
    }, stepTime);

    intervalRef.current = setInterval(() => {
      setCurrent((prev) => (prev + 1) % slides.length);
    }, duration);
  };

  const handleButtonClick = (index) => {
    setCurrent(index);
  };

  return (
    <div className="hero-slider">
      <img key={current} src={slides[current].image} alt="slide" className="slide-image" />
      <div className="slide-text">{slides[current].text}</div>

      <div className="bottom-controls">
        <div className="nav-buttons">
          {buttons.map((btn, index) => (
            <div key={index} className="nav-btn-wrapper">
              <button
                onClick={() => handleButtonClick(btn.slideIndex)}
                className={`nav-btn ${current === btn.slideIndex ? "active" : ""}`}
              >
                {btn.label}
              </button>
              <div className="btn-progress-bar">
                <div
                  className="btn-progress-fill"
                  style={{ width: current === index ? `${progress}%` : "0%" }}
                ></div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default HeroSlider;
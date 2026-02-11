import React, { useState, useEffect } from 'react';
import { Link } from 'react-scroll';
import { slides } from '../data/mockData';

const Hero: React.FC = () => {
  const [currentSlide, setCurrentSlide] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentSlide((prev) => (prev + 1) % slides.length);
    }, 5000);

    return () => clearInterval(interval);
  }, []);

  const changeSlide = (direction: number) => {
    setCurrentSlide((prev) => {
      const newIndex = prev + direction;
      if (newIndex < 0) return slides.length - 1;
      if (newIndex >= slides.length) return 0;
      return newIndex;
    });
  };

  return (
    <section id="home" className="hero">
      <div className="hero-slider">
        {slides.map((slide, index) => (
          <div
            key={slide.id}
            className={`slide ${index === currentSlide ? 'active' : ''}`}
            style={{
              backgroundImage: slide.image ? `url(${slide.image})` : 'none',
            }}
          >
            <div className="slide-content">
              <div className="container">
                <h1 className="slide-title">{slide.title}</h1>
                <h2 className="slide-subtitle">{slide.subtitle}</h2>
                <Link
                  to="contact"
                  smooth={true}
                  duration={500}
                  offset={-80}
                  className="btn btn-primary"
                >
                  Get A Quote
                </Link>
              </div>
            </div>
          </div>
        ))}
      </div>
      <button className="slider-btn prev" onClick={() => changeSlide(-1)}>
        &#10094;
      </button>
      <button className="slider-btn next" onClick={() => changeSlide(1)}>
        &#10095;
      </button>
    </section>
  );
};

export default Hero;

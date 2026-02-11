import React, { useEffect, useRef, useState } from 'react';
import { Link } from 'react-scroll';
import { stats } from '../data/mockData';

const About: React.FC = () => {
  const [animatedStats, setAnimatedStats] = useState<number[]>(stats.map(() => 0));
  const [hasAnimated, setHasAnimated] = useState(false);
  const statsRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        if (entries[0].isIntersecting && !hasAnimated) {
          setHasAnimated(true);
          stats.forEach((stat, index) => {
            animateCounter(stat.number, index);
          });
        }
      },
      { threshold: 0.5 }
    );

    const currentRef = statsRef.current;
    if (currentRef) {
      observer.observe(currentRef);
    }

    return () => {
      if (currentRef) {
        observer.unobserve(currentRef);
      }
    };
  }, [hasAnimated]);

  const animateCounter = (target: number, index: number) => {
    const duration = 2000;
    const steps = 60;
    const increment = target / steps;
    let current = 0;

    const timer = setInterval(() => {
      current += increment;
      if (current >= target) {
        setAnimatedStats((prev) => {
          const newStats = [...prev];
          newStats[index] = target;
          return newStats;
        });
        clearInterval(timer);
      } else {
        setAnimatedStats((prev) => {
          const newStats = [...prev];
          newStats[index] = Math.floor(current);
          return newStats;
        });
      }
    }, duration / steps);
  };

  return (
    <section id="about" className="about">
      <div className="container">
        <div className="section-header" data-aos="fade-down">
          <span className="breadcrumb">Home / About Us</span>
          <h2>About Us</h2>
          <p className="section-subtitle">Welcome to Sahoo Engineering</p>
          <h3 className="section-title">Your Trusted Civil Engineering Partner</h3>
        </div>
        <div className="about-content">
          <div className="about-image" data-aos="fade-right">
            <img
              src="/img/main.png"
              alt="About Sahoo Engineering - Construction Site"
              onError={(e) => {
                e.currentTarget.src =
                  'https://via.placeholder.com/600x400?text=About+Us';
              }}
            />
          </div>
          <div className="about-text" data-aos="fade-left">
            <h3>18 Years Experience</h3>
            <p>
              Sahoo Engineering is a leading civil construction company specializing in
              excavation, concreting, formwork, and reinforcement work. With 18 years of
              industry experience, we deliver quality engineering solutions at competitive
              rates for infrastructure and construction projects.
            </p>
            <p>
              Our expert team utilizes modern equipment and follows strict quality standards
              to ensure timely project completion. From ordinary soil excavation to hard rock
              blasting, PCC to high-grade RCC work, we provide comprehensive civil engineering
              services for residential, commercial, and industrial projects.
            </p>
            <Link
              to="contact"
              smooth={true}
              duration={500}
              offset={-80}
              className="btn btn-primary"
            >
              Learn More
            </Link>
          </div>
        </div>
        <div className="stats" ref={statsRef}>
          {stats.map((stat, index) => (
            <div
              key={stat.id}
              className="stat-card"
              data-aos="zoom-in"
              data-aos-delay={index * 100}
            >
              <div className="stat-icon">
                <i className={`fas ${stat.icon}`}></i>
              </div>
              <h3 className="stat-number">{animatedStats[index]}</h3>
              <p>{stat.label}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default About;

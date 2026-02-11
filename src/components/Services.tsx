import React from 'react';
import { services } from '../data/mockData';

const Services: React.FC = () => {
  return (
    <section id="services" className="services">
      <div className="container">
        <div className="section-header" data-aos="fade-down">
          <span className="breadcrumb">Home / Our Services</span>
          <h2>Our Services</h2>
          <h3 className="section-title">Civil Engineering Rates</h3>
          <p className="section-subtitle">Competitive Pricing for Quality Work</p>
        </div>
        <div className="services-grid">
          {services.map((service, index) => (
            <div
              key={service.id}
              className="service-card"
              data-aos="fade-up"
              data-aos-delay={index * 50}
            >
              <div className="service-image">
                <img
                  src={service.image}
                  alt={service.title}
                  onError={(e) => {
                    e.currentTarget.src = `https://via.placeholder.com/400x300?text=${service.title}`;
                  }}
                />
                <div className="service-overlay">
                  <button className="expand-btn">
                    <i className="fas fa-plus"></i>
                  </button>
                </div>
                {service.category && (
                  <span className="service-category">{service.category}</span>
                )}
              </div>
              <div className="service-content">
                <h3>{service.title}</h3>
                {service.rate && service.unit && (
                  <div className="service-rate">
                    <span className="rate-amount">₹{service.rate}</span>
                    <span className="rate-unit">per {service.unit}</span>
                  </div>
                )}
                <p>{service.description}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Services;

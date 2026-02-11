import React from 'react';
import { clients } from '../data/mockData';

const Clients: React.FC = () => {
  return (
    <section id="clients" className="clients">
      <div className="container">
        <div className="section-header" data-aos="fade-down">
          <span className="breadcrumb">Home / Our Clients</span>
          <h2>Our Clients</h2>
          <h3 className="section-title">Trusted by Industry Leaders</h3>
          <p className="section-subtitle">Our Valued Partners</p>
        </div>
        <div className="clients-grid">
          {clients.map((client, index) => (
            <div
              key={client.id}
              className="client-card"
              data-aos="zoom-in"
              data-aos-delay={index * 100}
            >
              <div className="client-image">
                <img
                  src={client.image}
                  alt={client.name}
                  onError={(e) => {
                    e.currentTarget.src = `https://via.placeholder.com/300x200?text=${client.name}`;
                  }}
                />
                <div className="client-overlay">
                  <button className="expand-btn">
                    <i className="fas fa-plus"></i>
                  </button>
                </div>
              </div>
              <div className="client-content">
                <h3>{client.name}</h3>
                <p>{client.description}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Clients;

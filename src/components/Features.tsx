import React from 'react';

const Features: React.FC = () => {
  const features = [
    {
      id: 1,
      icon: 'fa-users',
      title: 'Expert Workers',
      description: 'Skilled workforce with years of experience in excavation, concreting, and civil construction.',
    },
    {
      id: 2,
      icon: 'fa-award',
      title: 'Quality Work',
      description: 'Premium quality materials and workmanship with adherence to industry standards and specifications.',
    },
    {
      id: 3,
      icon: 'fa-headset',
      title: '24/7 Support',
      description: 'Round-the-clock project support and consultation for all your civil engineering needs.',
    },
  ];

  return (
    <section className="features">
      <div className="container">
        <div className="features-grid">
          {features.map((feature, index) => (
            <div
              key={feature.id}
              className="feature-card"
              data-aos="fade-up"
              data-aos-delay={index * 100}
              data-aos-duration="800"
            >
              <div className="feature-icon">
                <i className={`fas ${feature.icon}`}></i>
              </div>
              <h3>{feature.title}</h3>
              <p>{feature.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Features;

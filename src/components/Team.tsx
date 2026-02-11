import React from 'react';
import { teamMembers } from '../data/mockData';

const Team: React.FC = () => {
  return (
    <section id="team" className="team">
      <div className="container">
        <div className="section-header" data-aos="fade-down">
          <span className="breadcrumb">Home / Our Team</span>
          <h2>Our Team</h2>
          <h3 className="section-title">For Your Dream Project</h3>
          <p className="section-subtitle">Meet Our Professionals</p>
        </div>
        <div className="team-grid">
          {teamMembers.map((member, index) => (
            <div
              key={member.id}
              className="team-card"
              data-aos="flip-left"
              data-aos-delay={index * 100}
            >
              <div className="team-image">
                <img
                  src={member.image}
                  alt={member.name}
                  onError={(e) => {
                    e.currentTarget.src =
                      'https://via.placeholder.com/300x300?text=Team+Member';
                  }}
                />
                <div className="team-social">
                  {member.social.facebook && (
                    <a href={member.social.facebook} target="_blank" rel="noopener noreferrer">
                      <i className="fab fa-facebook-f"></i>
                    </a>
                  )}
                  {member.social.twitter && (
                    <a href={member.social.twitter} target="_blank" rel="noopener noreferrer">
                      <i className="fab fa-twitter"></i>
                    </a>
                  )}
                  {member.social.linkedin && (
                    <a href={member.social.linkedin} target="_blank" rel="noopener noreferrer">
                      <i className="fab fa-linkedin-in"></i>
                    </a>
                  )}
                  {member.social.instagram && (
                    <a href={member.social.instagram} target="_blank" rel="noopener noreferrer">
                      <i className="fab fa-instagram"></i>
                    </a>
                  )}
                </div>
              </div>
              <div className="team-info">
                <h3>{member.name}</h3>
                <p>{member.position}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Team;

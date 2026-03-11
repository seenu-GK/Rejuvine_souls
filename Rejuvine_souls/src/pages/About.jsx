import React from 'react';
import { FiUsers, FiAward, FiGlobe, FiHeart, FiTarget, FiClock, FiMap, FiShield, FiStar } from 'react-icons/fi';
import { FaHandshake, FaLeaf, FaUsers } from 'react-icons/fa';
import './About.css';

const About = () => {
  const stats = [
    { icon: <FiUsers />, number: '25,000+', label: 'Happy Travelers', color: '#3B82F6' },
    { icon: <FiGlobe />, number: '75+', label: 'Countries Covered', color: '#10B981' },
    { icon: <FiAward />, number: '18', label: 'Years Excellence', color: '#F59E0B' },
    // { icon: <FiHeart />, number: '99.2%', label: 'Satisfaction Rate', color: '#EF4444' },
    { icon: <FaUsers />, number: '150+', label: 'Expert Guides', color: '#8B5CF6' },
    { icon: <FiStar />, number: '4.9/5', label: 'Customer Rating', color: '#EC4899' },
  ];

  const teamMembers = [
    { 
      name: 'Praveen John Wesley', 
      role: 'Founder & CEO', 
      exp: '22 years in travel industry',
      specialty: 'Luxury & Adventure Travel',
      color: '#3B82F6'
    },
    { 
      name: 'Priya Sharma', 
      role: 'Operations Director', 
      exp: '16 years experience',
      specialty: 'Destination Management',
      color: '#10B981'
    },
    { 
      name: 'Amit Patel', 
      role: 'Tour Experience Architect', 
      exp: '14 years expertise',
      specialty: 'Cultural & Heritage Tours',
      color: '#F59E0B'
    },
    { 
      name: 'Sneha Reddy', 
      role: 'Customer Relations Head', 
      exp: '10 years in service',
      specialty: 'Personalized Itineraries',
      color: '#EC4899'
    },
    { 
      name: 'Vikram Singh', 
      role: 'Adventure Specialist', 
      exp: '12 years expertise',
      specialty: 'Extreme Sports & Trekking',
      color: '#8B5CF6'
    },
    { 
      name: 'Meera Nair', 
      role: 'Luxury Travel Consultant', 
      exp: '15 years experience',
      specialty: 'VIP & Executive Travel',
      color: '#06B6D4'
    },
  ];

  const values = [
    { 
      icon: <FiTarget />, 
      title: 'Our Mission', 
      desc: 'To craft extraordinary journeys that transform perspectives and create lifelong memories through authentic travel experiences.',
      color: '#3B82F6'
    },
    { 
      icon: <FaLeaf />, 
      title: 'Sustainability', 
      desc: 'Committed to eco-friendly tourism that respects local cultures and preserves natural environments for future generations.',
      color: '#10B981'
    },
    { 
      icon: <FiShield />, 
      title: 'Trust & Safety', 
      desc: 'Your safety is our priority. We maintain the highest standards of security and reliability in all our operations.',
      color: '#F59E0B'
    },
    { 
      icon: <FaHandshake />, 
      title: 'Personalized Service', 
      desc: 'Every journey is unique. We create custom itineraries that perfectly match your dreams and preferences.',
      color: '#EC4899'
    },
    { 
      icon: <FiMap />, 
      title: 'Local Expertise', 
      desc: 'Our team includes local experts who provide authentic insights and exclusive access to hidden gems.',
      color: '#8B5CF6'
    },
    { 
      icon: <FiClock />, 
      title: '24/7 Support', 
      desc: 'Round-the-clock assistance ensuring seamless experiences from planning to return and beyond.',
      color: '#06B6D4'
    },
  ];

  const milestones = [
    { year: '2016', title: 'Company Founded', desc: 'Started with local tours in India' },
    { year: '2018', title: 'Global Expansion', desc: 'Expanded to Southeast Asia' },
    { year: '2021', title: 'Award Recognition', desc: 'Won Best Travel Company Award' },
    { year: '2023', title: 'Digital Transformation', desc: 'Launched virtual tour platform' },
    { year: '2026', title: 'Sustainable Focus', desc: 'Achieved carbon-neutral status' },
  ];

  return (
    <div className="about-global-page">
      {/* Hero Section */}
      <section className="about-global-hero">
        <div className="about-container">
          <div className="about-hero-content">
            <h1 className="about-hero-title about-slide-in-left">
              Crafting Extraordinary Journeys Since 2016
              <span className="about-hero-subtitle about-fade-in-up">
                Where Dreams Meet Destinations
              </span>
            </h1>
            <p className="about-hero-description about-fade-in-up">
              For nearly two decades, we've been turning travel dreams into unforgettable realities. 
              From Himalayan peaks to tropical beaches, we create experiences that stay with you forever.
            </p>
          </div>
        </div>
      </section>

      {/* Story Section */}
      <section className="about-story-section">
        <div className="about-container">
          <div className="about-story-grid">
            <div className="about-story-content about-slide-in-left">
              <div className="about-section-tag">OUR JOURNEY</div>
              <h2 className="about-section-title">The Story Behind Your Perfect Journey</h2>
              <div className="about-story-text">
                <p>
                  Founded in 2016 by visionary traveler Praveen John Wesley, Global Travels began as a passion project 
                  in a small Delhi office. What started with organizing weekend getaways has blossomed into a 
                  global enterprise serving discerning travelers across continents.
                </p>
                <p>
                  Our philosophy is simple: travel should transform. Each journey we design is more than just 
                  a trip—it's an opportunity for personal growth, cultural exchange, and creating stories worth 
                  telling for generations.
                </p>
              </div>
            </div>
            <div className="about-story-visuals about-fade-in-up">
              <div className="about-story-image-frame">
                <div className="about-floating-elements">
                  <span className="about-float-1">✈️</span>
                  <span className="about-float-2">🗺️</span>
                  <span className="about-float-3">🏔️</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="about-stats-section">
        <div className="about-container">
          <div className="about-section-header">
            <div className="about-section-tag">BY THE NUMBERS</div>
            <h2 className="about-section-title">Our Impact in Numbers</h2>
            <p className="about-section-subtitle">Statistics that define our journey of excellence</p>
          </div>
          <div className="about-stats-grid">
            {stats.map((stat, index) => (
              <div 
                key={index} 
                className="about-stat-card about-fade-in-up" 
                style={{ 
                  animationDelay: `${index * 0.1}s`,
                  borderTop: `4px solid ${stat.color}`
                }}
              >
                <div className="about-stat-icon" style={{ color: stat.color }}>
                  {stat.icon}
                </div>
                <h3 className="about-stat-number">{stat.number}</h3>
                <p className="about-stat-label">{stat.label}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Values Section */}
      <section className="about-values-section">
        <div className="about-container">
          <div className="about-section-header">
            <div className="about-section-tag">OUR PHILOSOPHY</div>
            <h2 className="about-section-title">The Pillars of Our Excellence</h2>
            <p className="about-section-subtitle">Core values that guide every journey we create</p>
          </div>
          <div className="about-values-grid">
            {values.map((value, index) => (
              <div 
                key={index} 
                className="about-value-card about-slide-in-left" 
                style={{ 
                  animationDelay: `${index * 0.1}s`,
                  backgroundColor: `${value.color}10`
                }}
              >
                <div className="about-value-icon-wrapper" style={{ backgroundColor: value.color }}>
                  {value.icon}
                </div>
                <h3 className="about-value-title" style={{ color: value.color }}>{value.title}</h3>
                <p className="about-value-description">{value.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Milestones */}
      <section className="about-milestones-section">
        <div className="about-container">
          <div className="about-section-header">
            <div className="about-section-tag">OUR JOURNEY</div>
            <h2 className="about-section-title">Milestones of Growth</h2>
          </div>
          <div className="about-timeline">
            {milestones.map((milestone, index) => (
              <div key={index} className="about-timeline-item about-fade-in-up" style={{ animationDelay: `${index * 0.2}s` }}>
                <div className="about-timeline-year">{milestone.year}</div>
                <div className="about-timeline-content">
                  <h3>{milestone.title}</h3>
                  <p>{milestone.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Team Section */}
      <section className="about-team-section">
        <div className="about-container">
          <div className="about-section-header">
            <div className="about-section-tag">MEET OUR TEAM</div>
            <h2 className="about-section-title">The Architects of Your Dreams</h2>
            <p className="about-section-subtitle">Passionate experts dedicated to crafting your perfect journey</p>
          </div>
          <div className="about-team-grid">
            {teamMembers.map((member, index) => (
              <div 
                key={index} 
                className="about-team-card about-fade-in-up" 
                style={{ 
                  animationDelay: `${index * 0.1}s`,
                  borderTop: `4px solid ${member.color}`
                }}
              >
                <div className="about-team-avatar" style={{ backgroundColor: member.color }}>
                  {member.name.split(' ').map(n => n[0]).join('')}
                </div>
                <h3 className="about-team-name">{member.name}</h3>
                <p className="about-team-role">{member.role}</p>
                <div className="about-team-details">
                  <span className="about-team-exp">📅 {member.exp}</span>
                  <span className="about-team-specialty">🎯 {member.specialty}</span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

 
    </div>
  );
};

export default About;
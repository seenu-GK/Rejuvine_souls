import React, { useState } from 'react';
import { FiMapPin, FiCalendar, FiClock, FiUsers, FiCheckCircle ,FiChevronRight} from 'react-icons/fi';
import { FiWatch, FiNavigation, FiUser, FiBarChart2, FiCreditCard, FiBookmark, FiStar, FiEye } from 'react-icons/fi';
import './mycode.css';

const features = [
  { icon: <FiWatch />, text: '24/7 Service' },
  { icon: <FiNavigation />, text: 'GPS Enabled' },
  { icon: <FiUser />, text: 'Verified Drivers' },
  { icon: <FiBarChart2 />, text: 'Live Tracking' },
  { icon: <FiCreditCard />, text: 'Multiple Payments' },
  { icon: <FiBookmark />, text: 'Instant Booking' },
  { icon: <FiStar />, text: 'Corporate Rates' },
  { icon: <FiEye />, text: 'No Hidden Charges' },
];

const Mycode = () => {
      
        const popularRoutes = [
    { from: 'Chennai', to: 'Bangalore', distance: '505.5 kms', type: 'One Way' },
    { from: 'Coimbatore', to: 'Chennai', distance: '345 kms', type: 'One Way' },
    { from: 'Madurai', to: 'Chennai', distance: '331.8 kms', type: 'One Way' },
    { from: 'Chennai', to: 'Pondicherry', distance: '165 kms', type: 'One Way' },
    { from: 'Hyderabad', to: 'Bangalore', distance: '347.4 kms', type: 'One Way' },
    { from: 'Bangalore', to: 'Coimbatore', distance: '462.3 kms', type: 'One Way' },
    { from: 'Trichy', to: 'Chennai', distance: '194 kms', type: 'One Way' },
    { from: 'Salem', to: 'Chennai', distance: '133 kms', type: 'One Way' },
    { from: 'Vellore', to: 'Chennai', distance: '158 kms', type: 'One Way' },
  ];
  // Duplicate features for seamless infinite scroll
  const duplicatedFeatures = [...features, ...features, ...features];

  return (
    <>
         <div className="taxi-hero-container">
   
      {/* Popular Routes Section (Below Hero) */}
      <div className="popular-routes-section">
        <div className="section-header">
          <h2>Explore Our Popular Routes</h2>
          <p>Premium intercity taxi services available across South India</p>
        </div>
        
        <div className="routes-grid">
          {popularRoutes.map((route, index) => (
            <div key={index} className="route-card">
              <div className="route-info">
                <div className="route-cities">
                  <span className="from-city">{route.from}</span>
                  <FiChevronRight className="route-arrow" />
                  <span className="to-city">{route.to}</span>
                </div>
                <div className="route-details">
                  <span className="route-distance">{route.distance}</span>
                  <span className="route-type">{route.type}</span>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
    <div className="auto-features-container">
      <div className="auto-features-wrapper">
        <div className="features-auto-slider">
          {duplicatedFeatures.map((feature, index) => (
            <div key={index} className="feature-slide-card">
              <div className="slide-card-icon">{feature.icon}</div>
              <div className="slide-card-content">
                <h4>{feature.text}</h4>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>


     <section className="tx-hero">
      <div className="tx-hero__container">
        
        {/* LEFT CONTENT */}
        <div className="tx-hero__content">
          <p className="tx-hero__badge">
            More Than <span>5,000+</span> Happy Travelers
          </p>
          <h1 className="tx-hero__title">
            Premium Cab Services <br />
            <span> Across India</span> <br />
           
          </h1>

          <div className="tx-hero__features">
            <div className="tx-feature">
              ✔ All South India Coverage
            </div>
            <div className="tx-feature">
              ✔ 24/7 Support
            </div>
          </div>
        </div>

        {/* RIGHT FORM */}
        <div className="tx-form">
          <form>
            <div className="tx-form__row">
              <input type="text" placeholder="Full Name" />
              <input type="tel" placeholder="Mobile Number" />
            </div>

            <input type="text" placeholder="Pickup City / Airport" />
            <input type="text" placeholder="Drop City / Airport" />

            <div className="tx-form__row">
              <input type="date" />
              <input type="time" />
            </div>
            <button type="submit" className="tx-btn">
              Get Estimation
            </button>
          </form>
        </div>

      </div>
    </section>
      </>
  );
};

export default Mycode;
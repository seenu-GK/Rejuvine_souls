import React, { useState, useEffect } from 'react';
import {
  FiUsers, FiEye, FiNavigation, FiBarChart2, FiBookmark, FiStar, FiChevronRight,
  FiCreditCard, FiWatch, FiUser
} from 'react-icons/fi';
import './CabService.css';
import suv from '../assets/Vehile/Suv.png';
import sedan from '../assets/Vehile/sedan.avif';
import muv from '../assets/Vehile/muv.png'
import tempo from '../assets/Vehile/tempo.jpg';
import urbania from '../assets/Vehile/Urbania.webp';
import acbus from '../assets/Vehile/acbus.jpg';

const CabService = () => {

  const vehicles = [
    {
      id: 1,
      name: 'muv',
      icon: 'MUV',
      image: muv,
      features: ['Ertiga', ' Xylo'],

    },
    {
      id: 2,
      name: 'Sedan',
      icon: 'Sedan',
      image: sedan,
      features: ['Dezire','   Etios'],

    },
    {
      id: 3,
      name: 'SUV',
      icon: 'SUV',
      image: suv,
      features: ['Innova', 'Innova Crysta'],
    },
    {
      id: 4,
      name: 'Tempo Traveller',
      icon: 'Tempo',
      image: tempo,
      features: ['Force traveller', , 'Tata Winger'],
    },
    {
      id: 5,
      name: 'Force Urbania',
      icon: 'Urbania',
      image: urbania,
      features: ['Premium', '12 Seater'],
    },
    {
      id: 6,
      name: 'AC Coach',
      icon: 'Ac Coach',
      image: acbus,
      features: ['AC', '21, 35, 45 & 55 Seater'],

    },
  ];



  const features = [
    { icon: <  FiWatch />, text: '24/7 Service Availability' },
    { icon: <FiNavigation />, text: 'GPS Enabled Vehicles' },
    { icon: <FiUser />, text: 'Verified Drivers with ID' },
    { icon: < FiBarChart2 />, text: 'Live Trip Tracking' },
    { icon: < FiCreditCard />, text: 'Multiple Payment Options' },
    { icon: <FiBookmark />, text: 'Instant Booking Confirmation' },
    { icon: <FiStar />, text: 'Corporate Rates Available' },
    { icon: <  FiEye />, text: 'No Hidden Charges' },
  ];

  const duplicatedFeatures = [...features, ...features, ...features];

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

  return (
    <>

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









      {/* <div className="cab-service-page"> */}
      {/* Hero Section */}
      {/* <section className="cab-hero-section">
        <div className="cab-container">
          <div className="cab-hero-content">
            <h1 className="cab-hero-title slide-in-left">
              Premium Cab Services Across India
              <span className="cab-hero-subtitle fade-in-up">Safe | Comfortable | Reliable</span>
            </h1>
            <p className="cab-hero-description fade-in-up">
              Book your ride across India with our fleet of well-maintained vehicles and professional drivers
            </p>
          </div>
        </div>
      </section>  
    </div>*/}

      <section className="cab-vehicle-fleet">
        <div className="cab-container">
          <div className="cab-section-title">
            <h2>Our Vehicle Fleet</h2>
            <p>Choose the perfect vehicle for your journey</p>
          </div>

          <div className="cab-vehicles-grid">
            {vehicles.map((vehicle, index) => (
              <div
                key={vehicle.id}
                className="cab-vehicle-card"
              >
                {/* Vehicle Image Container */}
                <div className="cab-vehicle-image-container">
                  <div className="cab-vehicle-image">
                    <img
                      src={vehicle.image}
                      alt={`${vehicle.name} taxi service`}
                      loading="lazy"
                    />
                    <div className="cab-vehicle-overlay">
                      <span className="cab-vehicle-emoji">{vehicle.icon}</span>
                    </div>
                  </div>
                </div>

                {/* Vehicle Content */}
                <div className="cab-vehicle-content">
                  <div className="cab-vehicle-features">
                    <h4 className="cab-features-title">Type:</h4>
                    <div className="cab-features-list">
                      {vehicle.features
                        .filter(feature => feature && feature.trim() !== '')
                        .map((feature, idx) => (
                          <span key={idx} className="cab-feature-tag">
                            {feature}
                          </span>
                        ))}
                    </div>
                  </div>
                  <button
                    className="cab-book-btn"
                  >
                    <FiUsers /> Book Now
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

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


    </>
  );
};

export default CabService;
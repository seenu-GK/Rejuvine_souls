import React from "react";
import "./About.css";
import { FaGlobeAsia, FaPlaneDeparture, FaHotel, FaPassport } from "react-icons/fa";

const About = () => {
  return (
    <section className="about-section">

      <div className="about-container">

        {/* LEFT IMAGE */}
        <div className="about-image">
          <img
            src="https://images.unsplash.com/photo-1507525428034-b723cf961d3e"
            alt="travel"
          />
        </div>


        {/* RIGHT CONTENT */}
        <div className="about-content">

          <h4 className="about-subtitle">About Our Company</h4>

          <h2 className="about-title">
            Explore The World With Trusted Travel Experts
          </h2>

          <p className="about-text">
            We provide unforgettable international and domestic tour packages
            designed for travelers who want comfort, adventure, and memorable
            experiences. Our travel experts carefully plan every journey to
            ensure you enjoy the best destinations around the world.
          </p>


          {/* FEATURES */}
          <div className="about-features">

            <div className="feature">
              <FaGlobeAsia className="feature-icon"/>
              <p>Worldwide Destinations</p>
            </div>

            <div className="feature">
              <FaPlaneDeparture className="feature-icon"/>
              <p>Flight Booking</p>
            </div>

            <div className="feature">
              <FaHotel className="feature-icon"/>
              <p>Hotel Reservations</p>
            </div>

            <div className="feature">
              <FaPassport className="feature-icon"/>
              <p>Passport & Visa Services</p>
            </div>

          </div>


          {/* STATS */}
          <div className="about-stats">

            <div className="stat">
              <h3>10+</h3>
              <p>Years Experience</p>
            </div>

            <div className="stat">
              <h3>5000+</h3>
              <p>Happy Travelers</p>
            </div>

            <div className="stat">
              <h3>50+</h3>
              <p>Destinations</p>
            </div>

          </div>

        </div>

      </div>

    </section>
  );
};

export default About;
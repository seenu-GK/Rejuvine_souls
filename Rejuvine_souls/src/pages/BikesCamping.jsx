import React from "react";
import "./BikesCamping.css";
import { FaMountain, FaBiking, FaRoute } from "react-icons/fa";
import { GiCampingTent, GiBackpack, GiForestCamp, GiMountaintop } from "react-icons/gi";
import { MdLocationOn } from "react-icons/md";

const BikesCamping = () => {
  return (
    <div className="bc-page">

      {/* HERO */}
      <section className="bc-hero">
        <div className="bc-hero-overlay">
          <h1>Bikes & Camping</h1>
          <p>Ride through breathtaking trails and sleep under the stars.</p>
        </div>
      </section>

      {/* BIKE RENTALS */}
      <section className="bc-section">
        <div className="bc-container">
          <h2 className="bc-title">Bike Rentals</h2>

          <div className="bc-bike-grid">

            <div className="bc-bike-card">
              <FaBiking className="bc-bike-icon"/>
              <h3>Mountain Bike</h3>
              <p>Perfect for rugged terrain and forest trails.</p>
              <span className="bc-price">₹1200 / day</span>
            </div>

            <div className="bc-bike-card">
              <FaBiking className="bc-bike-icon"/>
              <h3>Adventure Bike</h3>
              <p>Built for long-distance travel and off-road rides.</p>
              <span className="bc-price">₹1800 / day</span>
            </div>

            <div className="bc-bike-card">
              <FaBiking className="bc-bike-icon"/>
              <h3>Electric Bike</h3>
              <p>Explore longer routes with electric assistance.</p>
              <span className="bc-price">₹2000 / day</span>
            </div>

            <div className="bc-bike-card">
              <FaBiking className="bc-bike-icon"/>
              <h3>Touring Bike</h3>
              <p>Comfortable rides for long scenic journeys.</p>
              <span className="bc-price">₹1500 / day</span>
            </div>

          </div>
        </div>
      </section>

      {/* CAMPING PACKAGES */}
      <section className="bc-section">
        <div className="bc-container">
          <h2 className="bc-title">Camping Packages</h2>

          <div className="bc-camp-grid">

            <div className="bc-camp-card">
              <GiCampingTent className="bc-camp-icon"/>
              <h3>Solo Explorer</h3>
              <p>Single tent, campfire dinner, trail map</p>
              <span className="bc-price">₹2500 / night</span>
            </div>

            <div className="bc-camp-card">
              <GiCampingTent className="bc-camp-icon"/>
              <h3>Couple Retreat</h3>
              <p>Luxury tent, dinner for two, private campfire</p>
              <span className="bc-price">₹4500 / night</span>
            </div>

            <div className="bc-camp-card">
              <GiForestCamp className="bc-camp-icon"/>
              <h3>Group Adventure</h3>
              <p>Shared tents, bonfire night, guided trek</p>
              <span className="bc-price">₹7000 / night</span>
            </div>

            <div className="bc-camp-card">
              <GiMountaintop className="bc-camp-icon"/>
              <h3>Glamping</h3>
              <p>Premium tent, luxury bedding, gourmet meals</p>
              <span className="bc-price">₹9000 / night</span>
            </div>

          </div>
        </div>
      </section>

      {/* GEAR */}
      <section className="bc-gear-section">
        <div className="bc-container">
          <h2 className="bc-title">Gear Included</h2>

          <div className="bc-gear-grid">

            <div className="bc-gear-item">
              <p>Helmets</p>
            </div>

            <div className="bc-gear-item">
              <GiBackpack/>
              <p>Travel Bags</p>
            </div>

            <div className="bc-gear-item">
              <FaRoute/>
              <p>Trail Maps</p>
            </div>

            <div className="bc-gear-item">
              <FaMountain/>
              <p>Camping Kit</p>
            </div>

            <div className="bc-gear-item">
              <FaBiking/>
              <p>Bike Repair Kit</p>
            </div>

          </div>
        </div>
      </section>

      {/* ROUTES */}
      <section className="bc-section">
        <div className="bc-container">
          <h2 className="bc-title">Popular Trail Routes</h2>

          <div className="bc-route-card">
            <h3>Western Ghats Trail</h3>
            <p><MdLocationOn/> Kerala</p>
            <span>Distance: 45km | Duration: 2 Days</span>
            <span className="bc-difficulty bc-medium">Medium</span>
          </div>

          <div className="bc-route-card">
            <h3>Himalayan Explorer</h3>
            <p><MdLocationOn/> Ladakh</p>
            <span>Distance: 120km | Duration: 5 Days</span>
            <span className="bc-difficulty bc-hard">Hard</span>
          </div>

          <div className="bc-route-card">
            <h3>Coastal Ride</h3>
            <p><MdLocationOn/> Goa</p>
            <span>Distance: 30km | Duration: 1 Day</span>
            <span className="bc-difficulty bc-easy">Easy</span>
          </div>

        </div>
      </section>

      {/* CTA */}
      <section className="bc-cta">
        <div className="bc-cta-content">
          <h2>Ready for Your Next Adventure?</h2>
          <p>Book your bike and camping experience today.</p>
          <button className="bc-btn">Book Now</button>
        </div>
      </section>

    </div>
  );
};

export default BikesCamping;
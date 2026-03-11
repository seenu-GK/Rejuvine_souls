import React, { useState, useEffect } from 'react';
import './Home.css';
import Reviews from './Reviews';
import honeymoon from '../assets/IndiaTour/honeymoon.jpg'

const Home = () => {
  const [currentSlide, setCurrentSlide] = useState(0);
  const [showBookingForm, setShowBookingForm] = useState(false);
  const [selectedTour, setSelectedTour] = useState(null);


  // Background images for slider
  const bannerImages = [
    'https://images.unsplash.com/photo-1488646953014-85cb44e25828?ixlib=rb-1.2.1&auto=format&fit=crop&w=1920&q=80',
    'https://images.unsplash.com/photo-1469474968028-56623f02e42e?ixlib=rb-1.2.1&auto=format&fit=crop&w=1920&q=80',
    'https://images.unsplash.com/photo-1507525428034-b723cf961d3e?ixlib=rb-1.2.1&auto=format&fit=crop&w=1920&q=80',
    'https://images.unsplash.com/photo-1516496636080-14fb876e029d?ixlib=rb-1.2.1&auto=format&fit=crop&w=1920&q=80'
  ];

  // Auto slide every 5 seconds
  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentSlide((prevSlide) => (prevSlide + 1) % bannerImages.length);
    }, 5000);

    return () => clearInterval(interval);
  }, [bannerImages.length]);

  const tourPackages = [
    {
      id: 1,
      name: 'Domestic Tours',
      image: 'https://images.unsplash.com/photo-1583417319070-4a69db38a482?ixlib=rb-1.2.1&auto=format&fit=crop&w=800&q=80',
      duration: '6 Days',
      price: '₹24,999',
      description: 'Serene houseboat experience in Alleppey'
    },
    {
      id: 2,
      name: 'International Tours',
      image: 'https://images.unsplash.com/photo-1544551763-46a013bb70d5?ixlib=rb-1.2.1&auto=format&fit=crop&w=800&q=80',
      duration: '8 Days',
      price: '₹32,999',
      description: 'Spiritual journey in Rishikesh and Dharamshala'
    },
    {
      id: 3,
      name: 'Group Tours',
      image: 'https://images.unsplash.com/photo-1512343879784-a960bf40e7f2?ixlib=rb-1.2.1&auto=format&fit=crop&w=800&q=80',
      duration: '5 Days',
      price: '₹18,999',
      description: 'Sun, sand, and soulful relaxation'
    },
    {
      id: 4,
      name: 'Honeymoon Trips',
      image: honeymoon,
      duration: '10 Days',
      price: '₹45,999',
      description: 'Mountain meditation and Buddhist monasteries'
    },
    {
      id: 5,
      name: 'Family Tours',
      image: 'https://images.unsplash.com/photo-1579033462043-0f11a7862f7d?ixlib=rb-1.2.1&auto=format&fit=crop&w=800&q=80',
      duration: '7 Days',
      price: '₹28,999',
      description: 'Tropical paradise for complete rejuvenation'
    },
    {
      id: 6,
      name: 'Weekend Trips',
      image: 'https://images.unsplash.com/photo-1544367567-0f2fcb009e0b?ixlib=rb-1.2.1&auto=format&fit=crop&w=800&q=80',
      duration: '9 Days',
      price: '₹35,999',
      description: 'Ayurveda and yoga retreat in the mountains'
    }
  ];

  const handleBookNow = (tour) => {
    setSelectedTour(tour);
    setShowBookingForm(true);
  };

  const handleCloseForm = () => {
    setShowBookingForm(false);
    setSelectedTour(null);
  };

  const handleSubmitForm = (e) => {
    e.preventDefault();
    const formData = new FormData(e.target);
    const data = Object.fromEntries(formData);
    console.log('Booking data:', { ...data, tour: selectedTour?.name });
    alert(`Booking request submitted for ${selectedTour?.name}! We will contact you soon.`);
    handleCloseForm();
  };


  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    destination: '',
    travelDate: '',
    groupSize: '',
    message: ''
  });

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    console.log('Form submitted:', formData);
    alert('Thank you for your inquiry! We will contact you soon.');
    // Reset form
    setFormData({
      name: '',
      email: '',
      phone: '',
      destination: '',
      travelDate: '',
      groupSize: '',
      message: ''
    });
  };

  const benefits = [
    'Personalized itinerary planning',
    '24/7 customer support during travel',
    'Wellness and meditation sessions',
    'Eco-friendly accommodations',
    'Expert local guides',
    'Healthy gourmet meals',
    'Yoga and meditation sessions',
    'Cultural immersion experiences'
  ];

  return (
    <>
      <section className="hero-section">
        {/* Hero Banner with Slider */}
        <div className="hero-banner">
          {bannerImages.map((image, index) => (
            <div
              key={index}
              className={`banner-slide ${index === currentSlide ? 'active' : ''}`}
              style={{
                backgroundImage: ` url(${image})`
              }}
            />
          ))}

          <div className="hero-overlay">
            <div className="hero-content">
              <h1 className="hero-title">
                <span className="hero-highlight">Rejuvine</span>  Souls
              </h1>
              {/* <p className="hero-subtitle">
                Discover inner peace with our curated spiritual and wellness tours
              </p>
              <p className="hero-description">
                Embark on a transformative journey to reconnect with yourself.
                Our specially designed tours combine nature, spirituality, and wellness
                for complete mental and physical rejuvenation.
              </p> */}
              {/* <div className="hero-buttons">
                <button className="btn btn-primary" onClick={() => document.querySelector('.cards-grid').scrollIntoView({ behavior: 'smooth' })}>
                  Explore Tours
                </button>
                <button className="btn btn-secondary">Book Consultation</button>
              </div> */}
            </div>
          </div>

          {/* Slider Dots */}
          <div className="slider-dots">
            {bannerImages.map((_, index) => (
              <button
                key={index}
                className={`dot ${index === currentSlide ? 'active' : ''}`}
                onClick={() => setCurrentSlide(index)}
                aria-label={`Go to slide ${index + 1}`}
              />
            ))}
          </div>
        </div>

        {/* Tour Packages Section */}
        <div className="container">
          <div className="section-header">
            <h2>Popular Rejuvine souls Tours</h2>
            <p>Choose from our curated collection of soul-refreshing experiences</p>
          </div>

          {/* Cards Grid - 3 cards per row on desktop */}
          <div className="cards-grid">
            {tourPackages.map((tour) => (
              <div key={tour.id} className="tour-card">
                <div className="card-image">
                  <img src={tour.image} alt={tour.name} loading="lazy" />
                  <div className="card-badge">
                    <span className="badge-duration">{tour.duration}</span>

                  </div>
                </div>
                <div className="card-content">
                  <h3 className="card-title">{tour.name}</h3>
                  <p className="card-description">{tour.description}</p>
                  <div className="card-footer">
                    <button
                      className="card-btn outline"
                      onClick={() => handleBookNow(tour)}
                    >
                      Book Now
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>

          {/* Stats Section */}
          <div className="stats-section">
            <div className="stats-grid">
              <div className="stat-item">
                <h3>5000+</h3>
                <p>Souls Rejuvenated</p>
              </div>
              <div className="stat-item">
                <h3>50+</h3>
                <p>Destinations</p>
              </div>
              <div className="stat-item">
                <h3>98%</h3>
                <p>Customer Satisfaction</p>
              </div>
              <div className="stat-item">
                <h3>10 Years</h3>
                <p>Of Experience</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Booking Form Modal */}
      {showBookingForm && (
        <div className="booking-modal">
          <div className="modal-overlay" onClick={handleCloseForm}></div>
          <div className="modal-content">
            <div className="modal-header">
              <h3>Book {selectedTour?.name}</h3>
              <button className="close-btn" onClick={handleCloseForm}>×</button>
            </div>

            <form onSubmit={handleSubmitForm} className="booking-form">
              {/* <div className="tour-info">
                <div className="info-item">
                  <span className="label">Duration:</span>
                  <span className="value">{selectedTour?.duration}</span>
                </div>
                <div className="info-item">
                  <span className="label">Price:</span>
                  <span className="value">{selectedTour?.price}</span>
                </div>
              </div> */}

              <div className="form-row">
                <div className="form-group">
                  <label htmlFor="name">Full Name *</label>
                  <input
                    type="text"
                    id="name"
                    name="name"
                    placeholder="Enter your full name"
                    required
                  />
                </div>
                <div className="form-group">
                  <label htmlFor="phone">Phone Number *</label>
                  <input
                    type="tel"
                    id="phone"
                    name="phone"
                    placeholder="+91 9345721012"
                    required
                  />
                </div>
              </div>

              <div className="form-row">
                <div className="form-group">
                  <label htmlFor="startDate">Preferred Start Date</label>
                  <input
                    type="date"
                    id="startDate"
                    name="startDate"
                    required
                  />
                </div>
                <div className="form-group">
                  <label htmlFor="travelers">Number of Travelers</label>
                  <select id="travelers" name="travelers">
                    <option value="1">1 Traveler</option>
                    <option value="2">2 Travelers</option>
                    <option value="3">3 Travelers</option>
                    <option value="4">4 Travelers</option>
                    <option value="5+">5+ Travelers</option>
                  </select>
                </div>
              </div>

              {/* <div className="form-row">
                <div className="form-group">
                  <label htmlFor="startDate">Preferred Start Date</label>
                  <input
                    type="date"
                    id="startDate"
                    name="startDate"
                    required
                  />
                </div>
                <div className="form-group">
                  <label htmlFor="endDate">Preferred End Date</label>
                  <input
                    type="date"
                    id="endDate"
                    name="endDate"
                    required
                  />
                </div>
              </div> */}

              {/* <div className="form-group">
                <label htmlFor="message">Special Requirements</label>
                <textarea
                  id="message"
                  name="message"
                  placeholder="Any dietary restrictions, accessibility needs, or special requests..."
                  rows="4"
                />
              </div> */}

              <div className="form-footer">
                <button type="submit" className="submit-btn">
                  Submit Booking Request
                </button>
                <p className="form-note">
                  We'll contact you within 24 hours to confirm your booking.
                </p>
              </div>
            </form>
          </div>
        </div>
      )}


      <section className="rejuvenate-section">
        <div className="container">
          <div className="rejuvenate-grid">
            {/* Left Side - Content */}
            <div className="content-side">
              <div className="section-tags">
                <span className="tag-texts">Soulful Journeys</span>
              </div>

              <h2 className="section-title">
                <span className="highlight">Rejuvine</span> Soul with Us
              </h2>

              <p className="section-intro">
                At Global Travels, we believe travel should nourish your soul,
                refresh your mind, and renew your spirit. Our rejuvine souls tours
                are carefully crafted to provide holistic wellness experiences.
              </p>

              <div className="benefits-grid">
                {benefits.map((benefit, index) => (
                  <div key={index} className="benefit-item">
                    <div className="benefit-icon">
                      <svg width="24" height="24" viewBox="0 0 24 24" fill="none">
                        <path d="M9 12L11 14L15 10M21 12C21 16.9706 16.9706 21 12 21C7.02944 21 3 16.9706 3 12C3 7.02944 7.02944 3 12 3C16.9706 3 21 7.02944 21 12Z"
                          stroke="#10b981" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
                      </svg>
                    </div>
                    <span>{benefit}</span>
                  </div>
                ))}
              </div>

              <div className="cta-box">
                <h3>Why Choose Our Rejuvine Souls Tours?</h3>
                <ul className="features-list">
                  <li><strong>Personalized Approach:</strong> Every journey is customized to your spiritual needs</li>
                  <li><strong>Expert Guides:</strong> Trained wellness experts accompany each tour</li>
                  <li><strong>Mindful Travel:</strong> Sustainable and conscious travel practices</li>
                  <li><strong>Complete Package:</strong> From accommodation to wellness activities, we handle it all</li>
                </ul>
                <div className="rating">
                  <div className="stars">
                    {[...Array(5)].map((_, i) => (
                      <span key={i} className="star">★</span>
                    ))}
                  </div>
                  <span className="rating-text">4.9/5 from 1200+ reviews</span>
                </div>
              </div>
            </div>

            {/* Right Side - Form */}
            <div className="form-side">
              <div className="form-card">
                <div className="form-header">
                  <h3>Plan Your Rejuvine Journey</h3>
                  <p>Fill this form and our wellness travel expert will contact you within 24 hours</p>
                </div>

                <form onSubmit={handleSubmit} className="travel-form">
                  <div className="form-group">
                    <label htmlFor="name">Full Name *</label>
                    <input
                      type="text"
                      id="name"
                      name="name"
                      value={formData.name}
                      onChange={handleChange}
                      placeholder="Enter your full name"
                      required
                    />
                  </div>

                  <div className="form-row">
                    <div className="form-group">
                      <label htmlFor="email">Email Address *</label>
                      <input
                        type="email"
                        id="email"
                        name="email"
                        value={formData.email}
                        onChange={handleChange}
                        placeholder="your.rejuvinesouls@gmail.com"
                        required
                      />
                    </div>
                    <div className="form-group">
                      <label htmlFor="phone">Phone Number *</label>
                      <input
                        type="tel"
                        id="phone"
                        name="phone"
                        value={formData.phone}
                        onChange={handleChange}
                        placeholder="+91 93457 21012"
                        required
                      />
                    </div>
                  </div>

                  <div className="form-group">
                    <label htmlFor="destination">Preferred Destination</label>
                    <select
                      id="destination"
                      name="destination"
                      value={formData.destination}
                      onChange={handleChange}
                    >
                      <option value="">Select a destination</option>
                      <option value="Kerala Backwaters">Kerala Backwaters</option>
                      <option value="Himalayan Retreat">Himalayan Retreat</option>
                      <option value="Goa Beach Bliss">Goa Beach Bliss</option>
                      <option value="Ladakh Adventure">Ladakh Adventure</option>
                      <option value="Andaman Escape">Andaman Escape</option>
                      <option value="Uttarakhand Yoga">Uttarakhand Yoga Tour</option>
                      <option value="Other">Other</option>
                    </select>
                  </div>

                  <div className="form-row">
                    <div className="form-group">
                      <label htmlFor="travelDate">Travel Date</label>
                      <input
                        type="date"
                        id="travelDate"
                        name="travelDate"
                        value={formData.travelDate}
                        onChange={handleChange}
                      />
                    </div>
                    <div className="form-group">
                      <label htmlFor="groupSize">Group Size</label>
                      <select
                        id="groupSize"
                        name="groupSize"
                        value={formData.groupSize}
                        onChange={handleChange}
                      >
                        <option value="">Select</option>
                        <option value="Solo">Solo</option>
                        <option value="Couple">Couple</option>
                        <option value="Family (3-4)">Family (3-4)</option>
                        <option value="Group (5-10)">Group (5-10)</option>
                        <option value="Large Group (10+)">Large Group (10+)</option>
                      </select>
                    </div>
                  </div>

                  <div className="form-group">
                    <label htmlFor="message">Special Requirements</label>
                    <textarea
                      id="message"
                      name="message"
                      value={formData.message}
                      onChange={handleChange}
                      placeholder="Tell us about any dietary restrictions, wellness preferences, or special needs..."
                      rows="4"
                    />
                  </div>

                  <div className="form-footer">
                    <button type="submit" className="submit-btn">
                      Submit Inquiry
                    </button>
                    <p className="form-note">
                      By submitting, you agree to our Privacy Policy. We'll never share your information.
                    </p>
                  </div>
                </form>
              </div>

              <div className="contact-info-box">
                <h4>Need Immediate Assistance?</h4>
                <div className="contact-details">
                  <div className="contact-item">
                    <svg width="20" height="20" viewBox="0 0 24 24" fill="none">
                      <path d="M3 5C3 3.89543 3.89543 3 5 3H8.27924C8.70967 3 9.09181 3.27543 9.22792 3.68377L10.7257 8.17721C10.8831 8.64932 10.6694 9.16531 10.2243 9.38787L7.96701 10.5165C9.06925 12.9612 11.0388 14.9308 13.4835 16.033L14.6121 13.7757C14.8347 13.3306 15.3507 13.1169 15.8228 13.2743L20.3162 14.7721C20.7246 14.9082 21 15.2903 21 15.7208V19C21 20.1046 20.1046 21 19 21H18C9.71573 21 3 14.2843 3 6V5Z"
                        stroke="#10b981" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
                    </svg>
                    <span>+91 93457 21012</span>
                  </div>
                  <div className="contact-item">
                    <svg width="20" height="20" viewBox="0 0 24 24" fill="none">
                      <path d="M3 8L10.8906 13.2604C11.5624 13.7083 12.4376 13.7083 13.1094 13.2604L21 8M5 19H19C20.1046 19 21 18.1046 21 17V7C21 5.89543 20.1046 5 19 5H5C3.89543 5 3 5.89543 3 7V17C3 18.1046 3.89543 19 5 19Z"
                        stroke="#10b981" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
                    </svg>
                    <span>rejuvinesouls@gmail.com</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
      <Reviews/>
    </>
  )
}

export default Home
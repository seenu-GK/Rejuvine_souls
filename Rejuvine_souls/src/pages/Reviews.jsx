import React, { useState, useEffect, useRef } from 'react';
import { FaQuoteLeft, FaStar, FaMapMarkerAlt, FaCalendarAlt, FaChevronLeft, FaChevronRight, FaPlay, FaPause } from 'react-icons/fa';
import './Reviews.css';

const Reviews = () => {
  const [currentSlide, setCurrentSlide] = useState(0);
  const [isPlaying, setIsPlaying] = useState(true);
  const [touchStart, setTouchStart] = useState(null);
  const [touchEnd, setTouchEnd] = useState(null);
  const sliderRef = useRef(null);
  const slideInterval = useRef(null);

  const reviews = [
    {
      id: 1,
      name: 'Santhakumar R',
      location: 'Mumbai',
      tour: 'Kerala Backwaters',
      date: 'Nov 2023',
      rating: 5,
      category: 'Wellness Retreat',
      image: 'https://images.unsplash.com/photo-1494790108755-2616b612b786?ixlib=rb-1.2.1&auto=format&fit=crop&w=300&q=80',
      review: "I had an absolutely amazing experience with Rejuvine Souls on their 3 nights and 4 days trip to Phuket, Thailand.",
    },
    {
      id: 2,
      name: 'Vicky D',
      location: 'Delhi',
      tour: 'Himalayan Retreat',
      date: 'Jan 2024',
      rating: 4,
      category: 'Wellness Retreat',
      image: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?ixlib=rb-1.2.1&auto=format&fit=crop&w=300&q=80',
      review: "Me and my wife went on vacation to Thailand last week which was arranged by Rejuvine souls. The trip was well planned and neatly organised by Mr. Praveen.",
    },
    {
      id: 3,
      name: 'Murali Meganathan',
      location: 'Bangalore',
      tour: 'Goa Beach Bliss',
      date: 'Dec 2023',
      rating: 5,
      category: 'Beach Relaxation',
      image: 'https://images.unsplash.com/photo-1438761681033-6461ffad8d80?ixlib=rb-1.2.1&auto=format&fit=crop&w=300&q=80',
      review: "Best trip organiser ever!! Been to Singapore recently with rejuvine souls and I had an amazing experience, praveen - organiser and his team was very supportive throughout the journey.",
    },
    {
      id: 4,
      name: 'Deepan R',
      location: 'Chennai',
      tour: 'Ladakh Adventure',
      date: 'Sep 2023',
      rating: 5,
      category: 'Adventure Therapy',
      image: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?ixlib=rb-1.2.1&auto=format&fit=crop&w=300&q=80',
      review: "In preparation for my journey to Munnar, I had contacted Rejuvine Soul. They have offered great assistance by recommending the top resorts and must-see locations in Munnar, among other things.",
    },
    {
      id: 5,
      name: 'Karthick M',
      location: 'Ahmedabad',
      tour: 'Andaman Escape',
      date: 'Feb 2024',
      rating: 4,
      category: 'Beach Relaxation',
      image: 'https://images.unsplash.com/photo-1544005313-94ddf0286df2?ixlib=rb-1.2.1&auto=format&fit=crop&w=300&q=80',
      review: "Our trip to Thailand was truly unforgettable, thanks to the excellent service and planning by Rejuvine Souls.Everything was perfectly arranged — from smooth airport transfers with private car pickups to comfortable hotel stays in prime locations.",
    },
    {
      id: 6,
      name: 'Selvam Dilli',
      location: 'Hyderabad',
      tour: 'Uttarakhand Yoga Tour',
      date: 'Mar 2024',
      rating: 5,
      category: 'Spiritual Journey',
      image: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?ixlib=rb-1.2.1&auto=format&fit=crop&w=300&q=80',
      review: "My first international trip with my friend. It was phenomenal experience and the excitement I had with the team is simply the best. Right from the start , arrangement of hotels, food, places for the visit that was well planned and totally the best at every point of time.",
    },
    {
      id: 7,
      name: 'Ranjith Kumar',
      location: 'Pune',
      tour: 'Rishikesh Yoga Retreat',
      date: 'Apr 2024',
      rating: 5,
      category: 'Spiritual Journey',
      image: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?ixlib=rb-1.2.1&auto=format&fit=crop&w=300&q=80',
      review: "Booking my trip with Rejuvine Souls was one of the best travel decisions I’ve made. From the moment I reached out, their team was incredibly responsive, friendly, and genuinely committed to creating a personalized and memorable journey.",
    },
    {
      id: 8,
      name: 'Rorm Vellore',
      location: 'Kolkata',
      tour: 'Coorg Adventure',
      date: 'May 2024',
      rating: 4,
      category: 'Adventure Therapy',
      image: 'https://images.unsplash.com/photo-1501196354995-cbb51c65aaea?ixlib=rb-1.2.1&auto=format&fit=crop&w=300&q=80',
      review: "I recently booked a trip through Rejuvine Souls which is located in vellore, and everything was handled professionally. The itinerary was well-organized, and the accommodations and transportation were top-notch.",
    },
    {
      id: 9,
      name: 'bhanumathi pandurangan',
      location: 'Kochi',
      tour: 'Kerala Ayurveda',
      date: 'Jun 2024',
      rating: 5,
      category: 'Wellness Retreat',
      image: 'https://images.unsplash.com/photo-1544725176-7c40e5a71c5e?ixlib=rb-1.2.1&auto=format&fit=crop&w=300&q=80',
      review: "I recently returned from a 5-day trip to Thailand, and it was an unforgettable experience. From bustling city life to tranquil beaches and rich cultural heritage, Thailand truly offers something for every kind of traveler",
    }
  ];

  // Calculate number of slides based on showing 3 cards at a time
  const slidesCount = Math.ceil(reviews.length / 3);
  
  const nextSlide = () => {
    setCurrentSlide((prev) => (prev + 1) % slidesCount);
  };

  const prevSlide = () => {
    setCurrentSlide((prev) => (prev - 1 + slidesCount) % slidesCount);
  };

  const goToSlide = (index) => {
    setCurrentSlide(index);
  };

  const toggleAutoPlay = () => {
    setIsPlaying(!isPlaying);
  };

  // Get current set of 3 reviews to display
  const getCurrentReviews = () => {
    const startIndex = currentSlide * 3;
    return reviews.slice(startIndex, startIndex + 3);
  };

  // Touch events for mobile swipe
  const handleTouchStart = (e) => {
    setTouchStart(e.targetTouches[0].clientX);
  };

  const handleTouchMove = (e) => {
    setTouchEnd(e.targetTouches[0].clientX);
  };

  const handleTouchEnd = () => {
    if (!touchStart || !touchEnd) return;
    
    const distance = touchStart - touchEnd;
    const isLeftSwipe = distance > 50;
    const isRightSwipe = distance < -50;

    if (isLeftSwipe) nextSlide();
    if (isRightSwipe) prevSlide();
    
    setTouchStart(null);
    setTouchEnd(null);
  };

  useEffect(() => {
    if (isPlaying && slidesCount > 1) {
      slideInterval.current = setInterval(() => {
        nextSlide();
      }, 5000);
    } else {
      clearInterval(slideInterval.current);
    }

    return () => clearInterval(slideInterval.current);
  }, [isPlaying, currentSlide, slidesCount]);

  const stats = {
    total: 1247,
    average: 4.8,
    destinations: 50,
    repeat: 68
  };

  return (
    <section className="reviews-section">
      <div className="container">
        {/* Header */}
        <div className="reviews-header">
          <div className="header-content">
            <span className="section-tag">Happy Travelers</span>
            <h2>Stories of <span className="highlight">Rejuvine</span> Souls</h2>
            <p>Discover how our travelers found peace, joy, and transformation</p>
          </div>
          
          {/* Stats */}
          <div className="stats-cards">
            <div className="stat-card">
              <div className="stat-icon">⭐</div>
              <div>
                <h3>{stats.average}/5</h3>
                <p>Average Rating</p>
              </div>
            </div>
            <div className="stat-card">
              <div className="stat-icon">👥</div>
              <div>
                <h3>{stats.total}+</h3>
                <p>Rejuvine souls</p>
              </div>
            </div>
          </div>
        </div>

        {/* Reviews Slider - Single Line */}
        <div className="reviews-slider-container">
          <div className="slider-info">
            <span className="slide-count">
              Showing {Math.min(3, reviews.length - currentSlide * 3)} of {reviews.length} reviews
            </span>
            <div className="autoplay-control">
              <button className="autoplay-btn" onClick={toggleAutoPlay}>
                {isPlaying ? <FaPause /> : <FaPlay />}
                <span>{isPlaying ? 'Pause' : 'Play'} Auto Slide</span>
              </button>
            </div>
          </div>
                    {/* Slider Navigation */}
          <div className="slider-controls">
            <button className="slider-nav-btn prev" onClick={prevSlide}>
              <FaChevronLeft />
            </button>
            
        

            <button className="slider-nav-btn next" onClick={nextSlide}>
              <FaChevronRight />
            </button>
          </div>
          <div 
            className="slider-wrapper single-line-slider"
            ref={sliderRef}
            onTouchStart={handleTouchStart}
            onTouchMove={handleTouchMove}
            onTouchEnd={handleTouchEnd}
          >
            <div 
              className="slider-track" 
              style={{ transform: `translateX(-${currentSlide * 100}%)` }}
            >
              {Array.from({ length: slidesCount }).map((_, slideIndex) => (
                <div key={slideIndex} className="slider-slide">
                  <div className="cards-container">
                    {reviews.slice(slideIndex * 3, slideIndex * 3 + 3).map((review) => (
                      <div key={review.id} className="review-card premium">
                        {/* Card Header */}
                        <div className="card-header">
                          <div className="user-info">
                            <div className="avatar">
                              <img src={review.image} alt={review.name} />
                            </div>
                            <div className="user-details">
                              <h3>{review.name}</h3>
                              {/* <div className="user-meta">
                                <span><FaMapMarkerAlt /> {review.location}</span>
                                <span><FaCalendarAlt /> {review.date}</span>
                              </div> */}
                            </div>
                          </div>
                          {/* <div className="tour-category">
                            <span>{review.category}</span>
                          </div> */}
                        </div>

                        {/* Rating */}
                        <div className="rating-display">
                          <div className="stars">
                            {[...Array(5)].map((_, i) => (
                              <FaStar key={i} className={i < review.rating ? 'filled' : 'empty'} />
                            ))}
                          </div>
                          <span className="rating-text">{review.rating}.0/5.0</span>
                        </div>

                        {/* Review Content */}
                        <div className="review-content">
                          <FaQuoteLeft className="quote-icon" />
                          <p>{review.review}</p>
                        </div>

                        {/* Tour Info */}
                    
                      </div>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          </div>


        </div>

        {/* Call to Action */}
        <div className="reviews-cta">
          <div className="cta-content">
            <h3>Ready for Your Transformative Journey?</h3>
            <p>Join thousands of happy travelers who found peace with Global Travels</p>
            <div className="cta-buttons">
              <button className="btn-primary">Book Your Rejuvine Souls Tour</button>
              <button className="btn-secondary">Read More Stories</button>
            </div>
          </div>
          <div className="trust-badges">
            <div className="trust-item">
              <div className="trust-icon">🏆</div>
              <span>Best Wellness Tour Operator 2024</span>
            </div>
            <div className="trust-item">
              <div className="trust-icon">✅</div>
              <span>100% Verified Reviews</span>
            </div>
            <div className="trust-item">
              <div className="trust-icon">🛡️</div>
              <span>Secure Booking Guarantee</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Reviews;
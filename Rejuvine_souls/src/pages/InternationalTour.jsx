import './TourPages.css';
import { FaPlane, FaHotel, FaUtensils, FaCar, FaTimes } from 'react-icons/fa';
import { useState, useCallback, memo } from 'react';

// ✅ FIX 1: All imports stay at top level (unchanged)
import thailand from '../assets/InternationalTour/thailand1.jpg';
import lanka from '../assets/InternationalTour/lanka2.jpg';
import dubai from '../assets/InternationalTour/Dubai.jpg';
import malaysia from '../assets/InternationalTour/malaysia3.jpg';
import singapore from '../assets/InternationalTour/Singapore.jpg';
import indonesia from '../assets/InternationalTour/indonesia.jpg';
import compodiya from '../assets/InternationalTour/Compodiya.jpg';
import maldives from '../assets/InternationalTour/maldives2.jpg';
import nepal from '../assets/InternationalTour/nepal.jpg';
import BHUTAN from '../assets/InternationalTour/BHUTAN.jpg';
import AZERBAIJAN from '../assets/InternationalTour/AZERBAIJAN.jpg';
import VIETNAM from '../assets/InternationalTour/VIETNAM.jpg';

// ✅ FIX 2: Static data moved OUTSIDE component — created once, never recreated on re-render
const TOURS = [
  { id: 1,  title: "THAILAND TOUR",    description: "Explore Thailand: Beaches, Temples, Nightlife, Shopping, Culture, Adventure, Food, Fun!",                          price: "₹32,999", image: thailand   },
  { id: 2,  title: "SRI LANKA TOUR",   description: "Discover Sri Lanka: Golden Beaches, Ancient Temples, Tea Plantations, Wildlife, Culture, Adventure!",               price: "₹24,990", image: lanka      },
  { id: 3,  title: "DUBAI TOUR",       description: "Explore Dubai: Luxury Shopping, Iconic Skyscrapers, Desert Safari, Beaches, Nightlife, Culture, Adventure",        price: "₹34,999", image: dubai      },
  { id: 4,  title: "MALAYSIA TOUR",    description: "Experience Malaysia: Tropical Islands, Modern Cities, Rainforests, Culture, Shopping, Street Food, Relaxation!",   price: "₹24,999", image: malaysia   },
  { id: 5,  title: "SINGAPORE TOUR",   description: "Visit Singapore: Futuristic Cityscapes, Gardens, Shopping, Night Safari, Culture, World-Class Cuisine, Family Fun!", price: "₹30,999", image: singapore  },
  { id: 6,  title: "INDONESIA TOUR",   description: "Explore Indonesia: Bali Beaches, Temples, Volcanoes, Culture, Island Adventures, Nature, Food, Relaxation!",       price: "₹19,999", image: indonesia  },
  { id: 7,  title: "VIETNAM TOUR",     description: "Discover Vietnam: Historic Cities, Halong Bay, Culture, Street Food, Scenic Landscapes, Adventure, Heritage!",     price: "₹22,990", image: VIETNAM    },
  { id: 8,  title: "CAMBODIA TOUR",    description: "Experience Cambodia: Angkor Temples, Rich History, Culture, Local Markets, Scenic Countryside, Food, Traditions!", price: "₹21,999", image: compodiya  },
  { id: 9,  title: "MALDIVES TOUR",    description: "Enjoy Maldives: Crystal Clear Waters, Luxury Resorts, White Sand Beaches, Water Villas, Romance, Relaxation!",    price: "₹14,990", image: maldives   },
  { id: 10, title: "AZERBAIJAN TOUR",  description: "Explore Azerbaijan: Modern Baku, Historic Architecture, Scenic Landscapes, Culture, Shopping, Food, Heritage!",    price: "₹21,990", image: AZERBAIJAN },
  { id: 11, title: "NEPAL TOUR",       description: "Discover Nepal: Himalayan Views, Temples, Adventure Trekking, Spirituality, Nature, Culture, Local Cuisine!",      price: "₹9,999",  image: nepal      },
  { id: 12, title: "BHUTAN TOUR",      description: "Experience Bhutan: Peaceful Monasteries, Himalayan Landscapes, Culture, Spirituality, Nature, Heritage, Serenity!", price: "₹9,999",  image: BHUTAN     },
];

// ✅ FIX 3: Memoized TourCard — won't re-render when modal state changes in parent
const TourCard = memo(({ tour, onExplore }) => {
  return (
    <div className="indian-tour-card">
      <div className="indian-tour-card-image">
        {/* ✅ FIX 4: lazy loading — images load only when near viewport */}
        <img src={tour.image} alt={tour.title} loading="lazy" />
      </div>
      <div className="indian-tour-card-content">
        <h3 className="indian-tour-card-title">{tour.title}</h3>
        <p className="indian-tour-card-description">{tour.description}</p>

        <div className="indian-tour-includes">
          <div className="includes-icons">
            <div className="include-item"><FaPlane className="include-icon" /><span className="include-label">Flights</span></div>
            <div className="include-item"><FaHotel className="include-icon" /><span className="include-label">Hotels</span></div>
            <div className="include-item"><FaUtensils className="include-icon" /><span className="include-label">Food</span></div>
            <div className="include-item"><FaCar className="include-icon" /><span className="include-label">Vehicle</span></div>
          </div>
        </div>

        <div className="tour-card-footer">
          <div className="tour-price-duration">
            <span className="tour-price">Starting from {tour.price}</span>
          </div>
          <button className="indian-tour-button" onClick={() => onExplore(tour)}>
            Explore Tour
            <span className="button-arrow">→</span>
          </button>
        </div>
      </div>
    </div>
  );
});

TourCard.displayName = 'TourCard';

// ✅ FIX 5: Modal isolated in its own component with its own form state
// Typing in the form no longer triggers re-renders of the 12 tour cards
const TourModal = memo(({ selectedTour, onClose }) => {
  const [formData, setFormData] = useState({
    name: '',
    phone: '',
    travelDate: '',
    numberOfPeople: '1'
  });

  // ✅ FIX 6: useCallback + functional state update — stable reference, no stale closure
  const handleInputChange = useCallback((e) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  }, []);

  const handleSubmit = useCallback((e) => {
    e.preventDefault();
    console.log('Form submitted:', { tour: selectedTour.title, ...formData });
    alert(`Thank you ${formData.name}! Your inquiry for ${selectedTour.title} has been submitted. We'll contact you at ${formData.phone} shortly.`);
    onClose();
  }, [selectedTour, formData, onClose]);

  if (!selectedTour) return null;

  return (
    <div className="tour-form-modal-overlay">
      <div className="tour-form-modal">
        <div className="tour-form-header">
          <h3 className="tour-form-title">Inquiry for {selectedTour.title}</h3>
          <button className="tour-form-close" onClick={onClose}>
            <FaTimes />
          </button>
        </div>

        <form className="tour-inquiry-form" onSubmit={handleSubmit}>
          <div className="form-group">
            <label htmlFor="name">Full Name *</label>
            <input
              type="text"
              id="name"
              name="name"
              value={formData.name}
              onChange={handleInputChange}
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
              value={formData.phone}
              onChange={handleInputChange}
              placeholder="Enter your phone number"
              required
            />
          </div>

          <div className="form-row">
            <div className="form-group">
              <label htmlFor="travelDate">Preferred Travel Date *</label>
              <input
                type="date"
                id="travelDate"
                name="travelDate"
                value={formData.travelDate}
                onChange={handleInputChange}
                required
              />
            </div>

            <div className="form-group">
              <label htmlFor="numberOfPeople">Number of People *</label>
              <select
                id="numberOfPeople"
                name="numberOfPeople"
                value={formData.numberOfPeople}
                onChange={handleInputChange}
                required
              >
                <option value="1">1 Person</option>
                <option value="2">2 People</option>
                <option value="3">3 People</option>
                <option value="4">4 People</option>
                <option value="5">5 People</option>
                <option value="6">6 People</option>
                <option value="7">7+ People</option>
              </select>
            </div>
          </div>

          <div className="form-actions">
            <button type="button" className="form-cancel-btn" onClick={onClose}>
              Cancel
            </button>
            <button type="submit" className="form-submit-btn">
              Submit Inquiry
            </button>
          </div>
        </form>
      </div>
    </div>
  );
});

TourModal.displayName = 'TourModal';

// ✅ Main component — lean, only manages selected tour state
const InternationalTour = () => {
  const [selectedTour, setSelectedTour] = useState(null);

  // ✅ FIX 7: useCallback — stable function references passed to memoized TourCard
  const handleExploreTour = useCallback((tour) => {
    setSelectedTour(tour);
  }, []);

  const handleCloseForm = useCallback(() => {
    setSelectedTour(null);
  }, []);

  return (
    <div className="tour-page">
      <div className="ttour-hero">
        <h1 className="tour-title slide-in-left">International Tour</h1>
        <p className="tour-subtitle fade-in-up">
          Discover incredible international destinations - from iconic landmarks to breathtaking natural wonders
        </p>
      </div>

      <div className="indian-tours-container">
        <div className="indian-tours-cards">
          {TOURS.map((tour) => (
            <TourCard
              key={tour.id}
              tour={tour}
              onExplore={handleExploreTour}
            />
          ))}
        </div>
      </div>

      {/* ✅ Modal isolated — form interactions don't touch the card list */}
      <TourModal selectedTour={selectedTour} onClose={handleCloseForm} />
    </div>
  );
};

export default InternationalTour;
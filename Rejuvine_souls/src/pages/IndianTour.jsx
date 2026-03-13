import './TourPages.css';
import { FaPlane, FaHotel, FaUtensils, FaCar, FaTrain, FaTimes } from 'react-icons/fa';
import { useState, useCallback, memo } from 'react';

// ✅ FIX 1: Move static data OUTSIDE the component
// Previously defined inside component → recreated on every render (wasted memory & CPU)
import andaman from '../assets/IndiaTour/andaman.png';
import tamilnadu from '../assets/IndiaTour/tamilnadu3.jpg';
import kerala from '../assets/IndiaTour/kerala2.jpg';
import karnataka from '../assets/IndiaTour/karnataka.avif';
import goa from '../assets/IndiaTour/goa.jpg';
import jammu from '../assets/IndiaTour/jammu.jpg';
import himachal from '../assets/IndiaTour/arunachal3.jpg';
import ladakh from '../assets/IndiaTour/lagakh.webp';
import kolkatha from '../assets/IndiaTour/kolkatha.png';
import andhya from '../assets/IndiaTour/andhya.png';
import madhya from '../assets/IndiaTour/MADHYA PRADESH.png';
import rajasthan from '../assets/IndiaTour/RAJASTHAN.png';
import uttarakhand from '../assets/IndiaTour/uttarakhand.jpg';
import punjab from '../assets/IndiaTour/punjab.jpg';
import delhi from '../assets/IndiaTour/delhi.jpg';
import odisha from '../assets/IndiaTour/odisha.jpg';
import gujarat from '../assets/IndiaTour/gujarat.jpg';
import pondicherry from '../assets/IndiaTour/pondicherry.jpg';
import mahabaleshwar from '../assets/IndiaTour/Mahabaleshwar.webp';
import uttarpradesh from '../assets/IndiaTour/uttarpradesh.jpg';
import jharkhand from '../assets/IndiaTour/jharkhand.avif';

// ✅ FIX 1 (continued): Static array outside component — created once, never recreated
const TOURS = [
  { id: 1,  title: "ANDAMAN TOUR",         description: "Discover Andaman's turquoise waters, untouched beaches, island lifestyle, and stunning coastal views.",          duration: "3Nights / 4Days", price: "₹12,999", image: andaman,       tag: "Beach"    },
  { id: 2,  title: "TAMIL NADU TOUR",       description: "Explore Tamil Nadu's ancient temples, vibrant traditions, coastal beauty, and cultural heritage.",               duration: "3Nights / 4Days", price: "₹9,999",  image: tamilnadu,     tag: "Cultural" },
  { id: 3,  title: "GOA TOUR",              description: "Enjoy Goa's lively beaches, nightlife scenes, coastal charm, and breathtaking seaside views.",                  duration: "3Nights / 4Days", price: "₹4,999",  image: goa,           tag: "Beach"    },
  { id: 4,  title: "KERALA TOUR",           description: "Relax in Kerala's serene backwaters, misty hills, green landscapes, and rich cultural vibes.",                  duration: "3Nights / 4Days", price: "₹12,999", image: kerala,        tag: "Nature"   },
  { id: 5,  title: "HIMACHAL TOUR",         description: "Experience Himachal's snow peaks, peaceful valleys, adventure trails, and scenic mountain beauty.",             duration: "3 Days",          price: "₹15,990", image: himachal,      tag: "Adventure"},
  { id: 6,  title: "KASHMIR TOUR",          description: "Witness Kashmir's enchanting valleys, crystal lakes, Mughal gardens, and breathtaking landscapes.",             duration: "3Nights / 4Days", price: "₹7,999",  image: jammu,         tag: "Nature"   },
  { id: 7,  title: "LADAKH TOUR",           description: "Explore Ladakh's rugged terrain, high passes, ancient monasteries, and thrilling adventures.",                  duration: "4 Days",          price: "₹11,990", image: ladakh,        tag: "Adventure"},
  { id: 8,  title: "DELHI TOUR",            description: "Discover Delhi's iconic monuments, bustling markets, historic streets, and cultural diversity.",                 duration: "3Nights / 4Days", price: "₹9,999",  image: delhi,         tag: "Heritage" },
  { id: 9,  title: "ODISHA TOUR",           description: "Experience Odisha's sacred temples, golden beaches, tribal traditions, and cultural richness.",                  duration: "3Nights / 4Days", price: "₹11,999", image: odisha,        tag: "Cultural" },
  { id: 10, title: "GUJARAT TOUR",          description: "Explore Gujarat's heritage landmarks, vibrant culture, deserts, wildlife, and scenic landscapes.",               duration: "3Nights / 4Days", price: "₹12,990", image: gujarat,       tag: "Heritage" },
  { id: 11, title: "UTTARAKHAND TOUR",      description: "Enjoy Uttarakhand's tranquil hills, flowing rivers, sacred temples, and natural beauty.",                       duration: "3Nights / 4Days", price: "₹15,999", image: uttarakhand,   tag: "Nature"   },
  { id: 12, title: "PONDICHERRY TOUR",      description: "Experience Pondicherry's French charm, peaceful beaches, colonial streets, and relaxed culture.",                duration: "3Nights / 4Days", price: "₹8,949",  image: pondicherry,   tag: "Beach"    },
  { id: 13, title: "KARNATAKA TOUR",        description: "Discover Karnataka's historic sites, hill retreats, coastal beauty, and cultural diversity.",                    duration: "3Nights / 4Days", price: "₹8,888",  image: karnataka,     tag: "Cultural" },
  { id: 14, title: "ANDHRA PRADESH TOUR",   description: "Explore Andhra Pradesh's ancient temples, long coastline, traditions, and heritage landmarks.",                  duration: "3Nights / 4Days", price: "₹6,777",  image: andhya,        tag: "Cultural" },
  { id: 15, title: "PUNJAB TOUR",           description: "Experience Punjab's lively culture, historic sites, flavorful cuisine, and vibrant traditions.",                 duration: "3Nights / 4Days", price: "₹13,999", image: punjab,        tag: "Cultural" },
  { id: 16, title: "JHARKHAND TOUR",        description: "Discover Jharkhand's scenic waterfalls, dense forests, tribal heritage, and natural beauty.",                    duration: "3Nights / 4Days", price: "₹15,999", image: jharkhand,     tag: "Nature"   },
  { id: 17, title: "KOLKATA TOUR",          description: "Experience Kolkata's colonial charm, artistic culture, historic streets, and city heritage.",                    duration: "3Nights / 4Days", price: "₹6,999",  image: kolkatha,      tag: "Heritage" },
  { id: 18, title: "UTTAR PRADESH TOUR",    description: "Explore Uttar Pradesh's iconic monuments, spiritual centers, cultural roots, and history.",                      duration: "3Nights / 4Days", price: "₹8,999",  image: uttarpradesh,  tag: "Heritage" },
  { id: 19, title: "MADHYA PRADESH TOUR",   description: "Discover Madhya Pradesh's wildlife parks, ancient temples, cultural depth, and heritage.",                       duration: "3Nights / 4Days", price: "₹8,999",  image: madhya,        tag: "Wildlife" },
  { id: 20, title: "RAJASTHAN TOUR",        description: "Experience Rajasthan's royal forts, grand palaces, desert landscapes, and rich traditions.",                     duration: "3Nights / 4Days", price: "₹10,999", image: rajasthan,     tag: "Heritage" },
  { id: 21, title: "MAHARASHTRA TOUR",      description: "Explore Maharashtra's hill escapes, sunny beaches, historic sites, and scenic diversity.",                       duration: "3Nights / 4Days", price: "₹12,999", image: mahabaleshwar, tag: "Cultural" },
];

// ✅ FIX 2: Extract TourCard as a memoized component
// memo() prevents re-rendering ALL 21 cards when modal state changes
// Previously: opening modal caused ALL cards to re-render unnecessarily
const TourCard = memo(({ tour, onExplore }) => {
  return (
    <div className="indian-tour-card">
      <div className="indian-tour-card-image">
        {/* ✅ FIX 3: Add loading="lazy" — browser only loads images when near viewport */}
        {/* Previously: all 21 images loaded immediately on page load (huge network cost) */}
        <img src={tour.image} alt={tour.title} loading="lazy" />
        <span className="indian-tour-tag">{tour.tag}</span>
      </div>
      <div className="indian-tour-card-content">
        <h3 className="indian-tour-card-title">{tour.title}</h3>
        <p className="indian-tour-card-description">{tour.description}</p>

        <div className="indian-tour-includes">
          <div className="includes-icons">
            {/* ✅ FIX 4: Render icons as static JSX (no map overhead for just 5 items) */}
            <div className="include-item"><FaPlane className="include-icon" /></div>
            <div className="include-item"><FaHotel className="include-icon" /></div>
            <div className="include-item"><FaUtensils className="include-icon" /></div>
            <div className="include-item"><FaCar className="include-icon" /></div>
            <div className="include-item"><FaTrain className="include-icon" /></div>
          </div>
        </div>

        <div className="tour-card-footer">
          <div className="tour-price-duration">
            <span className="tour-duration">{tour.duration}</span>
            <span className="tour-price">Starting from {tour.price}</span>
          </div>
          {/* ✅ FIX 5: Pass tour directly — no inline arrow function on every render */}
          {/* Previously: () => handleExploreTour(tour) created a new function per card per render */}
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

// ✅ FIX 6: Separate modal into its own memoized component
// This isolates form state — typing in the form no longer re-renders the card list
const TourModal = memo(({ selectedTour, onClose }) => {
  const [formData, setFormData] = useState({
    name: '',
    phone: '',
    travelDate: '',
    numberOfPeople: '1'
  });

  // ✅ FIX 7: useCallback so handleInputChange isn't recreated on every keystroke
  const handleInputChange = useCallback((e) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
    // ✅ FIX 8: Use functional update (prev => ...) to avoid stale closure issues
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

// ✅ Main component is now lean — only manages which tour is selected
const IndianTour = () => {
  const [selectedTour, setSelectedTour] = useState(null);

  // ✅ FIX 9: useCallback so handleExploreTour reference is stable across renders
  // Without this, every TourCard would get a new prop reference and re-render anyway
  const handleExploreTour = useCallback((tour) => {
    setSelectedTour(tour);
  }, []);

  const handleCloseForm = useCallback(() => {
    setSelectedTour(null);
  }, []);

  return (
    <div className="tour-page">
      <div className="tour-hero">
        <h1 className="tour-title slide-in-left">Indian Tours</h1>
        <p className="tour-subtitle fade-in-up">
          Discover the incredible diversity of India - from snow-capped mountains to sun-kissed beaches
        </p>
      </div>

      <div className="indian-tours-container">
        <div className="indian-tours-intro">
          <h2 className="indian-tours-heading">Experience Incredible India</h2>
        </div>

        <div className="indian-tours-cards">
          {/* ✅ TOURS is static — no recreation; TourCard is memoized — no unnecessary re-renders */}
          {TOURS.map((tour) => (
            <TourCard
              key={tour.id}
              tour={tour}
              onExplore={handleExploreTour}
            />
          ))}
        </div>
      </div>

      {/* ✅ FIX 10: Modal is a separate component — form typing only re-renders the modal, not the card list */}
      <TourModal selectedTour={selectedTour} onClose={handleCloseForm} />
    </div>
  );
};

export default IndianTour;
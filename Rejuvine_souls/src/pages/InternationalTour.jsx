import './TourPages.css';
import { FaPlane, FaHotel, FaUtensils, FaCar,FaTimes  } from 'react-icons/fa';
import { useState } from 'react';
import thailand from '../assets/InternationalTour/thailand1.jpg'
import lanka from '../assets/InternationalTour/lanka2.jpg'
import dubai  from '../assets/InternationalTour/Dubai.jpg'
import malaysia  from '../assets/InternationalTour/malaysia3.jpg'
import singapore  from '../assets/InternationalTour/Singapore.jpg'
import indonesia from '../assets/InternationalTour/indonesia.jpg'
import compodiya from '../assets/InternationalTour/Compodiya.jpg'
import maldives from '../assets/InternationalTour/maldives2.jpg'

const InternationalTour = () => {
    const [selectedTour, setSelectedTour] = useState(null);
  const [formData, setFormData] = useState({
    name: '',
    phone: '',
    travelDate: '',
    numberOfPeople: '1'
  });
  
  const tours = [
  {
    id: 1,
    title: "THAILAND TOUR",
    description: "Explore Thailand: Beaches, Temples, Nightlife, Shopping, Culture, Adventure, Food, Fun!",
    price: "₹32,999",
    image: thailand,
  },
  {
    id: 2,
    title: "SRI LANKA TOUR",
    description: "Discover Sri Lanka: Golden Beaches, Ancient Temples, Tea Plantations, Wildlife, Culture,  Adventure!",
    price: "₹24,990",
    image: lanka,
  },
  {
    id: 3,
    title: "DUBAI TOUR",
    description: "Explore Dubai: Luxury Shopping, Iconic Skyscrapers, Desert Safari, Beaches, Nightlife, Culture, Adventure",
    price: "₹34,999",
    image: dubai,
  },
  {
    id: 4,
    title: "MALAYSIA TOUR",
    description: "Experience Malaysia: Tropical Islands, Modern Cities, Rainforests, Culture, Shopping, Street Food, Relaxation!",
    duration: "6 Days",
    price: "₹24,999",
    image: malaysia,
  },
  {
    id: 5,
    title: "SINGAPORE TOUR",
    description: "Visit Singapore: Futuristic Cityscapes, Gardens, Shopping, Night Safari, Culture, World-Class Cuisine, Family Fun!",
    duration: "5 Days",
    price: "₹30,999",
    image: singapore,
  },
  {
    id: 6,
    title: "INDONESIA TOUR",
    description: "Explore Indonesia: Bali Beaches, Temples, Volcanoes, Culture, Island Adventures, Nature, Food, Relaxation!",
    duration: "4 Days",
    price: "₹19,999",
    image: indonesia,
  },
  {
    id: 7,
    title: "VIETNAM TOUR",
    description: "Discover Vietnam: Historic Cities, Halong Bay, Culture, Street Food, Scenic Landscapes, Adventure, Heritage!",
    duration: "5 Days",
    price: "₹22,990",
    image: "https://images.unsplash.com/photo-1586500036706-41963de24d8b",
  },
  {
    id: 8,
    title: "CAMBODIA TOUR",
    description: "Experience Cambodia: Angkor Temples, Rich History, Culture, Local Markets, Scenic Countryside, Food, Traditions!",
    duration: "7 Days",
    price: "₹21,999",
    image: compodiya,
  },
  {
    id: 9,
    title: "MALDIVES TOUR",
    description: "Enjoy Maldives: Crystal Clear Waters, Luxury Resorts, White Sand Beaches, Water Villas, Romance, Relaxation!",
    duration: "5 Days",
    price: "₹14,990",
    image: maldives,
  },
  {
    id: 10,
    title: "AZERBAIJAN TOUR",
    description: "Explore Azerbaijan: Modern Baku, Historic Architecture, Scenic Landscapes, Culture, Shopping, Food, Heritage!",
    duration: "7 Days",
    price: "₹21,990",
    image: "https://images.unsplash.com/photo-1586500036706-41963de24d8b",
  },
  {
    id: 11,
    title: "NEPAL TOUR",
    description: "Discover Nepal: Himalayan Views, Temples, Adventure Trekking, Spirituality, Nature, Culture, Local Cuisine!",
    duration: "5 Days",
    price: "₹9,999",
    image: "https://images.unsplash.com/photo-1586500036706-41963de24d8b",
  },
  {
    id: 12,
    title: "BHUTAN TOUR",
    description: "Experience Bhutan: Peaceful Monasteries, Himalayan Landscapes, Culture, Spirituality, Nature, Heritage, Serenity!",
    duration: "5 Days",
    price: "₹9,999",
    image: "https://images.unsplash.com/photo-1586500036706-41963de24d8b",
  }
]

  const handleExploreTour = (tour) => {
    setSelectedTour(tour);
    setFormData({
      name: '',
      phone: '',
      travelDate: '',
      numberOfPeople: '1'
    });
  };

  const handleCloseForm = () => {
    setSelectedTour(null);
  };

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData({
      ...formData,
      [name]: value
    });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    // Here you would typically send the form data to your backend
    console.log('Form submitted:', {
      tour: selectedTour.title,
      ...formData
    });
    
    // Show success message or redirect
    alert(`Thank you ${formData.name}! Your inquiry for ${selectedTour.title} has been submitted. We'll contact you at ${formData.phone} shortly.`);
    
    // Close the form
    handleCloseForm();
  };


  return (
    <div className="tour-page">
      <div className="tour-hero">
        <h1 className="tour-title slide-in-left">International Tour</h1>
        <p className="tour-subtitle fade-in-up">
          Discover incredible international destinations - from iconic landmarks to breathtaking natural wonders
        </p>
      </div>

      <div className="indian-tours-container">
        {/* <div className="indian-tours-intro">
          <h2 className="indian-tours-heading">Experience Incredible International Destinations</h2>
          <p className="indian-tours-description">
            Discover a world of unforgettable experiences, from iconic landmarks and historic
             cities to breathtaking natural wonders and vibrant modern metropolises. Each country
              offers a unique blend of culture, cuisine, traditions, and landscapes—making every 
              journey truly extraordinary.
          </p>
        </div> */}

        <div className="indian-tours-cards">
          {tours.map((tour) => (
            <div key={tour.id} className="indian-tour-card">
              <div className="indian-tour-card-image">
                <img src={tour.image} alt={tour.title} />
              </div>
              <div className="indian-tour-card-content">
                <h3 className="indian-tour-card-title">{tour.title}</h3>
                <p className="indian-tour-card-description">{tour.description}</p>
                
                <div className="indian-tour-includes">
                  <div className="includes-icons">
                    <div className="include-item">
                      <FaPlane className="include-icon"/>
                      <span className="include-label">Flights</span>
                    </div>
                    <div className="include-item">
                      <FaHotel className="include-icon"/>
                      <span className="include-label">Hotels</span>
                    </div>
                    <div className="include-item">
                      <FaUtensils className="include-icon" />
                      <span className="include-label">Food</span>
                    </div>
                    <div className="include-item">
                      <FaCar className="include-icon" />
                      <span className="include-label">Vehicle</span>
                    </div>
                  </div>
                </div>
                
                <div className="tour-card-footer">
                  <div className="tour-price-duration">
                    <span className="tour-price">Starting from {tour.price}</span>
                  </div>
                  <button 
                    className="indian-tour-button"
                    onClick={() => handleExploreTour(tour)}
                  >
                    Explore Tour
                    <span className="button-arrow">→</span>
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Tour Inquiry Form Modal */}
      {selectedTour && (
        <div className="tour-form-modal-overlay">
          <div className="tour-form-modal">
            <div className="tour-form-header">
              <h3 className="tour-form-title">Inquiry for {selectedTour.title}</h3>
              <button className="tour-form-close" onClick={handleCloseForm}>
                <FaTimes />
              </button>
            </div>
            
            {/* <div className="tour-form-tour-info">
              <div className="form-tour-image">
                <img src={selectedTour.image} alt={selectedTour.title} />
              </div>
              <div className="form-tour-details">
                <h4>{selectedTour.title}</h4>
                <p>{selectedTour.description}</p>
                <div className="form-tour-meta">
                  <span className="form-tour-duration">{selectedTour.duration}</span>
                  <span className="form-tour-price">{selectedTour.price}</span>
                </div>
              </div>
            </div> */}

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
                <button type="button" className="form-cancel-btn" onClick={handleCloseForm}>
                  Cancel
                </button>
                <button type="submit" className="form-submit-btn">
                  Submit Inquiry
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};

export default InternationalTour;
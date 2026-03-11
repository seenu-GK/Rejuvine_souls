import './TourPages.css';
import { FaPlane, FaHotel, FaUtensils, FaCar, FaTrain,FaTimes } from 'react-icons/fa';
import { useState } from 'react';
import andaman from '../assets/IndiaTour/andaman.png'
import tamilnadu from '../assets/IndiaTour/tamilnadu3.jpg';
import kerala from '../assets/IndiaTour/kerala2.jpg';
import karnataka from '../assets/IndiaTour/karnataka.avif';
import goa from '../assets/IndiaTour/goa.jpg';
import jammu from '../assets/IndiaTour/jammu.jpg';
import himachal from '../assets/IndiaTour/arunachal3.jpg';
import ladakh from '../assets/IndiaTour/lagakh.webp';
import kolkatha from '../assets/IndiaTour/kolkatha.png'
import andhya from '../assets/IndiaTour/andhya.png'
import madhya from '../assets/IndiaTour/MADHYA PRADESH.png';
import rajasthan from '../assets/IndiaTour/RAJASTHAN.png'
import uttarakhand from '../assets/IndiaTour/uttarakhand.jpg';
import punjab from '../assets/IndiaTour/punjab.jpg'
import delhi from '../assets/IndiaTour/delhi.jpg';
import odisha from '../assets/IndiaTour/odisha.jpg';
import gujarat from '../assets/IndiaTour/gujarat.jpg';
import pondicherry from '../assets/IndiaTour/pondicherry.jpg';
import mahabaleshwar from '../assets/IndiaTour/Mahabaleshwar.webp';
import uttarpradesh from '../assets/IndiaTour/uttarpradesh.jpg';
import jharkhand from '../assets/IndiaTour/jharkhand.avif'

const IndianTour = () => {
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
    title: "ANDAMAN TOUR",
    description: "Discover Andaman’s turquoise waters, untouched beaches, island lifestyle, and stunning coastal views.",
    duration: "3Nights / 4Days",
    price: "₹12,999",
    image: andaman,
    tag: "Beach",
  },
  {
    id: 2,
    title: "TAMIL NADU TOUR",
    description: "Explore Tamil Nadu’s ancient temples, vibrant traditions, coastal beauty, and cultural heritage.",
    duration: "3Nights / 4Days",
    price: "₹9,999",
    image: tamilnadu,
    tag: "Cultural",
  },
  {
    id: 3,
    title: "GOA TOUR",
    description: "Enjoy Goa’s lively beaches, nightlife scenes, coastal charm, and breathtaking seaside views.",
    duration: "3Nights / 4Days",
    price: "₹4,999",
    image: goa,
    tag: "Beach",
  },
  {
    id: 4,
    title: "KERALA TOUR",
    description: "Relax in Kerala’s serene backwaters, misty hills, green landscapes, and rich cultural vibes.",
    duration: "3Nights / 4Days",
    price: "₹12,999",
    image: kerala,
    tag: "Nature",
  },
  {
    id: 5,
    title: "HIMACHAL TOUR",
    description: "Experience Himachal’s snow peaks, peaceful valleys, adventure trails, and scenic mountain beauty.",
    duration: "3 Days",
    price: "₹15,990",
    image: himachal,
    tag: "Adventure",
  },
  {
    id: 6,
    title: "KASHMIR TOUR",
    description: "Witness Kashmir’s enchanting valleys, crystal lakes, Mughal gardens, and breathtaking landscapes.",
    duration: "3Nights / 4Days",
    price: "₹7,999",
    image: jammu,
    tag: "Nature",
  },
  {
    id: 7,
    title: "LADAKH TOUR",
    description: "Explore Ladakh’s rugged terrain, high passes, ancient monasteries, and thrilling adventures.",
    duration: "4 Days",
    price: "₹11,990",
    image: ladakh,
    tag: "Adventure",
  },
  {
    id: 8,
    title: "DELHI TOUR",
    description: "Discover Delhi’s iconic monuments, bustling markets, historic streets, and cultural diversity.",
    duration: "3Nights / 4Days",
    price: "₹9,999",
    image: delhi,
    tag: "Heritage",
  },
  {
    id: 9,
    title: "ODISHA TOUR",
    description: "Experience Odisha’s sacred temples, golden beaches, tribal traditions, and cultural richness.",
    duration: "3Nights / 4Days",
    price: "₹11,999",
    image: odisha,
    tag: "Cultural",
  },
  {
    id: 10,
    title: "GUJARAT TOUR",
    description: "Explore Gujarat’s heritage landmarks, vibrant culture, deserts, wildlife, and scenic landscapes.",
    duration: "3Nights / 4Days",
    price: "₹12,990",
    image: gujarat,
    tag: "Heritage",
  },
  {
    id: 11,
    title: "UTTARAKHAND TOUR",
    description: "Enjoy Uttarakhand’s tranquil hills, flowing rivers, sacred temples, and natural beauty.",
    duration: "3Nights / 4Days",
    price: "₹15,999",
    image: uttarakhand,
    tag: "Nature",
  },
  {
    id: 12,
    title: "PONDICHERRY TOUR",
    description: "Experience Pondicherry’s French charm, peaceful beaches, colonial streets, and relaxed culture.",
    duration: "3Nights / 4Days",
    price: "8,949",
    image: pondicherry,
    tag: "Beach",
  },
  {
    id: 13,
    title: "KARNATAKA TOUR",
    description: "Discover Karnataka’s historic sites, hill retreats, coastal beauty, and cultural diversity.",
    duration: "3Nights / 4Days",
    price: "₹8,888",
    image: karnataka,
    tag: "Cultural",
  },
  {
    id: 14,
    title: "ANDHRA PRADESH TOUR",
    description: "Explore Andhra Pradesh’s ancient temples, long coastline, traditions, and heritage landmarks.",
    duration: "3Nights / 4Days",
    price: "₹6,777",
    image: andhya,
    tag: "Cultural",
  },
  {
    id: 15,
    title: "PUNJAB TOUR",
    description: "Experience Punjab’s lively culture, historic sites, flavorful cuisine, and vibrant traditions.",
    duration: "3Nights / 4Days",
    price: "₹13,999",
    image: punjab,
    tag: "Cultural",
    includes: { flights: true, hotels: true, food: true, vehicle: true, train: true }
  },
  {
    id: 16,
    title: "JHARKHAND TOUR",
    description: "Discover Jharkhand’s scenic waterfalls, dense forests, tribal heritage, and natural beauty.",
    duration: "3Nights / 4Days",
    price: "₹15,999",
    image: jharkhand,
    tag: "Nature",
  },
  {
    id: 17,
    title: "KOLKATA TOUR",
    description: "Experience Kolkata’s colonial charm, artistic culture, historic streets, and city heritage.",
    duration: "3Nights / 4Days",
    price: "₹6,999",
    image: kolkatha,
    tag: "Heritage",
  },
  {
    id: 18,
    title: "UTTAR PRADESH TOUR",
    description: "Explore Uttar Pradesh’s iconic monuments, spiritual centers, cultural roots, and history.",
    duration: "3Nights / 4Days",
    price: "₹8,999",
    image: uttarpradesh,
    tag: "Heritage",
  },
  {
    id: 19,
    title: "MADHYA PRADESH TOUR",
    description: "Discover Madhya Pradesh’s wildlife parks, ancient temples, cultural depth, and heritage.",
    duration: "3Nights / 4Days",
    price: "₹8,999",
    image: madhya,
    tag: "Wildlife",
  },
  {
    id: 20,
    title: "RAJASTHAN TOUR",
    description: "Experience Rajasthan’s royal forts, grand palaces, desert landscapes, and rich traditions.",
    duration: "3Nights / 4Days",
    price: "₹10,999",
    image: rajasthan,
    tag: "Heritage",
  },
  {
    id: 21,
    title: "MAHARASHTRA TOUR",
    description: "Explore Maharashtra’s hill escapes, sunny beaches, historic sites, and scenic diversity.",
    duration: "3Nights / 4Days",
    price: "₹12,999",
    image: mahabaleshwar,
    tag: "Cultural",
  }
];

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
        <h1 className="tour-title slide-in-left">Indian Tours</h1>
        <p className="tour-subtitle fade-in-up">
          Discover the incredible diversity of India - from snow-capped mountains to sun-kissed beaches
        </p>
      </div>

      <div className="indian-tours-container">
        <div className="indian-tours-intro">
          <h2 className="indian-tours-heading">Experience Incredible India</h2>
          {/* <p className="indian-tours-description">
            India offers a kaleidoscope of experiences, from ancient temples to modern cities. 
            Each region presents a unique blend of culture, cuisine, and landscapes.
          </p> */}
        </div>

        <div className="indian-tours-cards">
          {tours.map((tour) => (
            <div key={tour.id} className="indian-tour-card">
              <div className="indian-tour-card-image">
                <img src={tour.image} alt={tour.title} />
                <span className="indian-tour-tag">{tour.tag}</span>
              </div>
              <div className="indian-tour-card-content">
                <h3 className="indian-tour-card-title">{tour.title}</h3>
                <p className="indian-tour-card-description">{tour.description}</p>

                <div className="indian-tour-includes">
                  <div className="includes-icons">
                    <div className="include-item">
                      <FaPlane className="include-icon" />
                      {/* <span className="include-label">Flights</span> */}
                    </div>
                    <div className="include-item">
                      <FaHotel className="include-icon" />
                      {/* <span className="include-label">Hotels</span> */}
                    </div>
                    <div className="include-item">
                      <FaUtensils className="include-icon" />
                      {/* <span className="include-label">Food</span> */}
                    </div>
                    <div className="include-item">
                      <FaCar className="include-icon" />
                      {/* <span className="include-label">Vehicle</span> */}
                    </div>
                    <div className="include-item">
                      <FaTrain className="include-icon" />
                      {/* <span className="include-label">Train</span> */}
                    </div>
                  </div>
                </div>

                <div className="tour-card-footer">
                  <div className="tour-price-duration">
                    <span className="tour-duration">{tour.duration}</span>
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

export default IndianTour;
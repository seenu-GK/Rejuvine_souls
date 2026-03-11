import React, { useState } from 'react';
import { FiMail, FiPhone, FiMapPin, FiSend, FiUser, FiMessageSquare, FiClock, FiGlobe, FiCheckCircle } from 'react-icons/fi';
import { FaWhatsapp, FaInstagram, FaFacebook, FaTwitter } from 'react-icons/fa';
import './Contact.css';
import Mycode from './Tour/Mycode';

const Contact = () => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    subject: '',
    message: '',
    travelType: ''
  });

  const [submitted, setSubmitted] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);

  const travelTypes = [
    'Family Vacation',
    'Honeymoon',
    'Business Travel',
    'Adventure Trip',
    'Group Tour',
    'Luxury Travel',
    'Budget Travel',
    'Custom Package'
  ];

  const contactInfo = [
    {
      icon: <FiMapPin />,
      title: 'Visit Our Office',
      details: ['Taj complex', 'Dharapadavedu,katpadi, Vellore, Tamil Nadu 632007', 'Landmark: Kayes Pharamacy'],
      color: '#059669'
    },
    {
      icon: <FiPhone />,
      title: 'Call Us Anytime',
      details: ['+91 9345721012', '+91 98765 43211', 'Toll-Free: 1800-123-4567'],
      color: '#10B981'
    },
    {
      icon: <FiMail />,
      title: 'Email Support',
      details: ['rejuvinesouls@gmail.com', 'support@globaltravels.com', 'sales@globaltravels.com'],
      color: '#34D399'
    },
    {
      icon: <FiClock />,
      title: 'Business Hours',
      details: ['Mon-Fri: 9:00 AM - 8:00 PM', 'Saturday: 9:00 AM - 6:00 PM', 'Emergency: 24/7 Available'],
      color: '#065F46'
    }
  ];

  const socialLinks = [
    { icon: <FaWhatsapp />, name: 'WhatsApp', color: '#25D366' },
    { icon: <FaInstagram />, name: 'Instagram', color: '#E4405F' },
    { icon: <FaFacebook />, name: 'Facebook', color: '#1877F2' },
    { icon: <FaTwitter />, name: 'Twitter', color: '#1DA1F2' }
  ];

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setIsSubmitting(true);
    
    // Simulate API call
    await new Promise(resolve => setTimeout(resolve, 1500));
    
    console.log('Form submitted:', formData);
    setSubmitted(true);
    setIsSubmitting(false);
    
    // Reset form after 3 seconds
    setTimeout(() => {
      setFormData({
        name: '',
        email: '',
        phone: '',
        subject: '',
        message: '',
        travelType: ''
      });
      setSubmitted(false);
    }, 3000);
  };

  return (
    <div className="contact-global-page">
      {/* Hero Section */}
      <section className="contact-global-hero">
        <div className="contact-container">
          <div className="contact-hero-content">
            <div className="contact-hero-tag">GET IN TOUCH</div>
            <h1 className="contact-hero-title contact-slide-in-left">
              Let's Plan Your Dream Journey Together
              <span className="contact-hero-subtitle contact-fade-in-up">
                We're Here to Make It Perfect
              </span>
            </h1>
            {/* <p className="contact-hero-description contact-fade-in-up">
              Have questions about your travel plans? Need assistance with bookings? 
              Our expert team is ready to provide personalized solutions for your perfect getaway.
            </p> */}
          </div>
        </div>
      </section>

      {/* Contact Grid */}
      <section className="contact-main-section">
        <div className="contact-container">
          <div className="contact-grid">
            {/* Contact Form */}
            <div className="contact-form-section contact-fade-in-up">
              <div className="contact-form-header">
                <div className="contact-section-tag">SEND MESSAGE</div>
                <h2 className="contact-form-title">Share Your Travel Dreams</h2>
                <p className="contact-form-subtitle">
                  Fill out the form below and our travel experts will get back to you within 24 hours
                </p>
              </div>
              
              {submitted ? (
                <div className="contact-success-message">
                  <div className="contact-success-icon">
                    <FiCheckCircle />
                  </div>
                  <h3>Message Sent Successfully!</h3>
                  <p>Thank you for contacting us. Our travel expert will get back to you within 24 hours.</p>
                  <p className="contact-success-note">
                    Meanwhile, you can explore our <a href="/indian-tour">popular tour packages</a> or 
                    check out our <a href="/services">travel services</a>.
                  </p>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="contact-form">
                  <div className="contact-form-row">
                    <div className="contact-form-group">
                      <label className="contact-form-label">
                        <FiUser className="contact-form-icon" /> Full Name *
                      </label>
                      <input
                        type="text"
                        name="name"
                        value={formData.name}
                        onChange={handleChange}
                        placeholder="Enter your full name"
                        className="contact-form-input"
                        required
                      />
                    </div>

                    <div className="contact-form-group">
                      <label className="contact-form-label">
                        <FiMail className="contact-form-icon" /> Email Address *
                      </label>
                      <input
                        type="email"
                        name="email"
                        value={formData.email}
                        onChange={handleChange}
                        placeholder="Enter your email address"
                        className="contact-form-input"
                        required
                      />
                    </div>
                  </div>

                  <div className="contact-form-row">
                    <div className="contact-form-group">
                      <label className="contact-form-label">
                        <FiPhone className="contact-form-icon" /> Phone Number *
                      </label>
                      <input
                        type="tel"
                        name="phone"
                        value={formData.phone}
                        onChange={handleChange}
                        placeholder="Enter your phone number"
                        className="contact-form-input"
                        required
                      />
                    </div>

                    <div className="contact-form-group">
                      <label className="contact-form-label">
                        <FiGlobe className="contact-form-icon" /> Type of Travel
                      </label>
                      <select
                        name="travelType"
                        value={formData.travelType}
                        onChange={handleChange}
                        className="contact-form-select"
                      >
                        <option value="">Select travel type</option>
                        {travelTypes.map((type, index) => (
                          <option key={index} value={type}>{type}</option>
                        ))}
                      </select>
                    </div>
                  </div>

                  <div className="contact-form-group">
                    <label className="contact-form-label">
                      <FiMessageSquare className="contact-form-icon" /> Subject *
                    </label>
                    <input
                      type="text"
                      name="subject"
                      value={formData.subject}
                      onChange={handleChange}
                      placeholder="What is this regarding?"
                      className="contact-form-input"
                      required
                    />
                  </div>

                  <div className="contact-form-group">
                    <label className="contact-form-label">Your Message *</label>
                    <textarea
                      name="message"
                      value={formData.message}
                      onChange={handleChange}
                      placeholder="Tell us about your travel plans, preferences, questions, or any special requirements..."
                      className="contact-form-textarea"
                      rows="6"
                      required
                    ></textarea>
                  </div>

                  <button 
                    type="submit" 
                    className="contact-submit-btn"
                    disabled={isSubmitting}
                  >
                    {isSubmitting ? (
                      <>
                        <span className="contact-btn-spinner"></span>
                        Sending...
                      </>
                    ) : (
                      <>
                        <FiSend /> Send Message
                      </>
                    )}
                  </button>
                </form>
              )}
            </div>

            {/* Contact Info & Details */}
            <div className="contact-info-section contact-slide-in-right">
              {/* Quick Contact Cards */}
              <div className="contact-info-grid">
                {contactInfo.map((info, index) => (
                  <div 
                    key={index} 
                    className="contact-info-card contact-fade-in-up"
                    style={{ animationDelay: `${index * 0.1}s` }}
                  >
                    <div className="contact-info-icon" style={{ backgroundColor: info.color }}>
                      {info.icon}
                    </div>
                    <h3 className="contact-info-title">{info.title}</h3>
                    <div className="contact-info-details">
                      {info.details.map((detail, idx) => (
                        <p key={idx} className="contact-info-detail">{detail}</p>
                      ))}
                    </div>
                  </div>
                ))}
              </div>

              {/* Social Media */}
              <div className="contact-social-section">
                <h3 className="contact-social-title">Connect With Us</h3>
                <p className="contact-social-subtitle">
                  Follow us on social media for travel inspiration, offers, and updates
                </p>
                <div className="contact-social-links">
                  {socialLinks.map((social, index) => (
                    <a
                      key={index}
                      href="#"
                      className="contact-social-link"
                      style={{ backgroundColor: social.color }}
                      aria-label={social.name}
                    >
                      {social.icon}
                      <span className="contact-social-name">{social.name}</span>
                    </a>
                  ))}
                </div>
              </div>

              {/* Emergency Contact */}
              <div className="contact-emergency-card">
                <div className="contact-emergency-icon">🚨</div>
                <div className="contact-emergency-content">
                  <h3>Emergency Support</h3>
                  <p>24/7 Emergency helpline for travelers in need</p>
                  <div className="contact-emergency-number">
                    <FiPhone /> +91 98765 43212
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Map Section */}
      <section className="contact-map-section">
        <div className="contact-container">
          <div className="contact-section-header">
            <div className="contact-section-tag">VISIT US</div>
            <h2 className="contact-section-title">Find Our Office</h2>
            <p className="contact-section-subtitle">Located in the heart of Mumbai with easy accessibility</p>
          </div>
          <div className="contact-map-container">
            <iframe 
              src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3888.0584776054875!2d79.13462817320959!3d12.968109914958573!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3bad479a36fbd5e5%3A0x25ad299c160ac36e!2sRejuvine%20Souls!5e0!3m2!1sen!2sin!4v1769442921135!5m2!1sen!2sin" 
              width="100%" 
              height="450" 
              style={{ border: 0, borderRadius: '20px' }} 
              allowFullScreen="" 
              loading="lazy" 
              referrerPolicy="no-referrer-when-downgrade"
              title="Global Travels Office Location"
              className="contact-google-map"
            ></iframe>
            <div className="contact-map-overlay">
              <h3>Global Travels Headquarters</h3>
              <p>Taj complex, Dharapadavedu, katpadi, Vellore, Tamil Nadu 632007</p>
              <div className="contact-map-details">
                <div className="contact-map-detail">
                  <FiClock /> Open Today: 9:00 AM - 8:00 PM
                </div>
                <div className="contact-map-detail">
                  <FiPhone /> +91 98765 43210
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* FAQ Section */}
      {/* <section className="contact-faq-section">
        <div className="contact-container">
          <div className="contact-section-header">
            <div className="contact-section-tag">FAQ</div>
            <h2 className="contact-section-title">Frequently Asked Questions</h2>
          </div>
          <div className="contact-faq-grid">
            <div className="contact-faq-item contact-fade-in-up">
              <h3>How quickly will I get a response?</h3>
              <p>We typically respond within 2-4 hours during business hours and within 24 hours maximum. For urgent inquiries, please call our helpline.</p>
            </div>
            <div className="contact-faq-item contact-fade-in-up">
              <h3>Can I schedule a meeting in person?</h3>
              <p>Yes! We welcome in-person consultations. Please call ahead to schedule an appointment with our travel experts.</p>
            </div>
            <div className="contact-faq-item contact-fade-in-up">
              <h3>Do you provide 24/7 customer support?</h3>
              <p>Yes, we have 24/7 emergency support for existing customers. For new inquiries, our team is available as per business hours.</p>
            </div>
            <div className="contact-faq-item contact-fade-in-up">
              <h3>What information should I include in my message?</h3>
              <p>Please include your travel dates, number of travelers, budget range, preferred destinations, and any special requirements.</p>
            </div>
          </div>
        </div>
      </section> */}
    
    </div>
  );
};

export default Contact;
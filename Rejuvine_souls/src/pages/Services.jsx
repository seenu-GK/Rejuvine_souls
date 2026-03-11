import React from 'react';
import { FiBriefcase, FiMap, FiUsers, FiHome, FiDollarSign, FiHeadphones, FiShield, FiCalendar, FiNavigation, FiGlobe } from 'react-icons/fi';
import { Link } from 'react-router-dom';
import './Services.css';

const Services = () => {
  const services = [
    {
      icon: <FiBriefcase />,
      title: 'Custom Tour Packages',
      description: 'Tailor-made itineraries designed specifically for your preferences and budget.',
      features: ['Personalized planning', 'Flexible dates', 'Budget customization', 'Exclusive experiences'],
      link: '/contact',
      color: '#059669'
    },
    {
      icon: <FiMap />,
      title: 'Destination Planning',
      description: 'Expert guidance on choosing and planning your perfect destination.',
      features: ['Destination research', 'Seasonal advice', 'Local insights', 'Hidden gems'],
      link: '/contact',
      color: '#10B981'
    },
    {
      icon: <FiUsers />,
      title: 'Group Travel',
      description: 'Specialized services for family reunions, corporate trips, and friend groups.',
      features: ['Group discounts', 'Custom activities', 'Dedicated guide', 'Team building'],
      link: '/group-tour-india',
      color: '#34D399'
    },
    {
      icon: <FiNavigation />,
      title: 'Transportation Services',
      description: 'Complete transportation solutions from airport transfers to inter-city travel.',
      features: ['24/7 availability', 'Multiple vehicle options', 'Professional drivers', 'GPS tracking'],
      link: '/cab-service',
      color: '#059669'
    },
    {
      icon: <FiHome />,
      title: 'Accommodation Booking',
      description: 'Best deals on hotels, resorts, villas, and homestays worldwide.',
      features: ['Verified properties', 'Best price guarantee', 'Flexible cancellations', 'Luxury options'],
      link: '/contact',
      color: '#10B981'
    },
    {
      icon: <FiDollarSign />,
      title: 'Travel Insurance',
      description: 'Comprehensive travel insurance for worry-free journeys.',
      features: ['Medical coverage', 'Trip cancellation', 'Lost baggage', '24/7 support'],
      link: '/contact',
      color: '#34D399'
    },
    {
      icon: <FiHeadphones />,
      title: '24/7 Support',
      description: 'Round-the-clock assistance throughout your journey.',
      features: ['Multi-lingual support', 'Emergency handling', 'Real-time updates', 'Instant response'],
      link: '/contact',
      color: '#059669'
    },
    {
      icon: <FiShield />,
      title: 'Safety & Security',
      description: 'Ensuring your safety with verified partners and emergency protocols.',
      features: ['Verified vendors', 'Safety guidelines', 'Emergency contacts', 'Health protocols'],
      link: '/contact',
      color: '#10B981'
    },
    {
      icon: <FiCalendar />,
      title: 'Event Management',
      description: 'Planning and executing destination weddings and corporate events.',
      features: ['Venue selection', 'Vendor management', 'Guest coordination', 'Theme design'],
      link: '/contact',
      color: '#34D399'
    },
    {
      icon: <FiGlobe />,
      title: 'Multi-Country Tours',
      description: 'Seamless planning for multi-destination international tours.',
      features: ['Visa assistance', 'Currency guidance', 'Cultural briefing', 'Logistics planning'],
      link: '/contact',
      color: '#059669'
    },
  ];

  const processes = [
    { 
      step: 1, 
      title: 'Consultation', 
      desc: 'Discuss your travel dreams and requirements',
      icon: '💬'
    },
    { 
      step: 2, 
      title: 'Planning', 
      desc: 'Create customized itinerary with expert suggestions',
      icon: '📋'
    },
    { 
      step: 3, 
      title: 'Booking', 
      desc: 'Handle all reservations and documentation',
      icon: '📅'
    },
    { 
      step: 4, 
      title: 'Travel', 
      desc: 'Support throughout your journey with 24/7 assistance',
      icon: '✈️'
    },
  ];

  const faqs = [
    {
      question: 'Can I completely customize my tour package?',
      answer: 'Absolutely! We specialize in creating fully customized tour packages tailored to your specific preferences, interests, budget, and timeline. Our experts work closely with you to design the perfect itinerary.'
    },
    {
      question: 'Do you provide comprehensive visa assistance?',
      answer: 'Yes, we offer complete visa documentation support, application guidance, and expert advice for all major destinations. Our team stays updated on visa requirements and procedures.'
    },
    {
      question: 'What is your cancellation and refund policy?',
      answer: 'We offer flexible cancellation policies. Refunds depend on service providers\' terms and the timing of cancellation. We always strive for the most favorable terms for our clients.'
    },
    {
      question: 'Do you offer group discounts for large bookings?',
      answer: 'Yes, we provide attractive group discounts for family reunions, corporate trips, and friend groups. Discounts increase with group size and duration of travel.'
    },
    {
      question: 'How do you ensure safety during travel?',
      answer: 'We partner with verified and certified vendors, provide 24/7 emergency support, offer comprehensive travel insurance, and maintain strict safety protocols throughout your journey.'
    },
    {
      question: 'Can you help with last-minute travel plans?',
      answer: 'Yes, we specialize in last-minute travel arrangements with quick turnarounds. While some options may be limited, we ensure you get the best available services.'
    }
  ];

  return (
    <div className="services-global-page">
      {/* Hero Section */}
      <section className="services-global-hero">
        <div className="services-container">
          <div className="services-hero-content">
            <div className="services-hero-tag">PREMIUM SERVICES</div>
            <h1 className="services-hero-title services-slide-in-left">
              Comprehensive Travel Solutions
              <span className="services-hero-subtitle services-fade-in-up">
                Excellence in Every Journey
              </span>
            </h1>
            <p className="services-hero-description services-fade-in-up">
              From meticulous planning to flawless execution, we provide end-to-end travel services 
              that transform your travel dreams into extraordinary experiences.
            </p>
            <div className="services-hero-stats services-fade-in-up">
              <div className="services-stat">
                <span className="services-stat-number">99.5%</span>
                <span className="services-stat-label">Client Satisfaction</span>
              </div>
              <div className="services-stat">
                <span className="services-stat-number">150+</span>
                <span className="services-stat-label">Destinations</span>
              </div>
              <div className="services-stat">
                <span className="services-stat-number">24/7</span>
                <span className="services-stat-label">Support</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Introduction */}
      <section className="services-intro-section">
        <div className="services-container">
          <div className="services-intro-content">
            <div className="services-section-tag">WHY CHOOSE US</div>
            <h2 className="services-section-title">Your Complete Travel Partner</h2>
            <p className="services-intro-text services-fade-in-up">
              At Global Travels, we go beyond booking tickets and hotels. We curate experiences that 
              resonate with your soul, handle every detail with precision, and ensure your journey is 
              as memorable as the destination itself.
            </p>
            <div className="services-intro-features">
              <div className="services-feature">
                <div className="services-feature-icon">✓</div>
                <span>Personalized Service</span>
              </div>
              <div className="services-feature">
                <div className="services-feature-icon">✓</div>
                <span>Expert Guidance</span>
              </div>
              <div className="services-feature">
                <div className="services-feature-icon">✓</div>
                <span>Value for Money</span>
              </div>
              <div className="services-feature">
                <div className="services-feature-icon">✓</div>
                <span>Stress-Free Planning</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Services Grid */}
      <section className="services-grid-section">
        <div className="services-container">
          <div className="services-section-header">
            <div className="services-section-tag">OUR SERVICES</div>
            <h2 className="services-section-title">Comprehensive Travel Solutions</h2>
            <p className="services-section-subtitle">
              Everything you need for a perfect journey, all in one place
            </p>
          </div>
          <div className="services-grid">
            {services.map((service, index) => (
              <div 
                key={index} 
                className="services-card services-fade-in-up"
                style={{ 
                  animationDelay: `${index * 0.1}s`,
                  borderTop: `4px solid ${service.color}`
                }}
              >
                <div 
                  className="services-card-icon" 
                  style={{ 
                    backgroundColor: `${service.color}20`,
                    color: service.color
                  }}
                >
                  {service.icon}
                </div>
                <h3 className="services-card-title">{service.title}</h3>
                <p className="services-card-description">{service.description}</p>
                
                <div className="services-card-features">
                  <h4 className="services-features-title">Key Features:</h4>
                  <ul className="services-features-list">
                    {service.features.map((feature, idx) => (
                      <li key={idx} className="services-feature-item">
                        <span className="services-feature-marker">•</span>
                        {feature}
                      </li>
                    ))}
                  </ul>
                </div>
                
                <Link 
                  to={service.link} 
                  className="services-card-btn"
                  style={{ backgroundColor: service.color }}
                >
                  Explore Service
                  <span className="services-btn-arrow">→</span>
                </Link>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Process Section */}
      <section className="services-process-section">
        <div className="services-container">
          <div className="services-section-header">
            <div className="services-section-tag">OUR PROCESS</div>
            <h2 className="services-section-title">How We Create Magic</h2>
            <p className="services-section-subtitle">
              A seamless journey from dream to reality
            </p>
          </div>
          <div className="services-process-steps">
            {processes.map((process, index) => (
              <div 
                key={index} 
                className="services-process-step services-fade-in-up" 
                style={{ animationDelay: `${index * 0.2}s` }}
              >
                <div className="services-step-visual">
                  <div className="services-step-number">{process.step}</div>
                  <div className="services-step-connector"></div>
                </div>
                <div className="services-step-content">
                  <div className="services-step-icon">{process.icon}</div>
                  <h3 className="services-step-title">{process.title}</h3>
                  <p className="services-step-desc">{process.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="services-cta-section">
        <div className="services-container">
          <div className="services-cta-content services-slide-in-left">
            <div className="services-cta-tag">GET STARTED</div>
            <h2 className="services-cta-title">Ready for Your Dream Journey?</h2>
            <p className="services-cta-description">
              Contact our travel experts today for personalized service and competitive quotes. 
              Let's create your perfect travel experience together.
            </p>
            <div className="services-cta-buttons">
              <Link to="/contact" className="services-primary-btn">
                <FiHeadphones /> Get Free Consultation
              </Link>
              <Link to="/indian-tour" className="services-secondary-btn">
                <FiMap /> Explore Packages
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* FAQ Section */}
      <section className="services-faq-section">
        <div className="services-container">
          <div className="services-section-header">
            <div className="services-section-tag">FAQ</div>
            <h2 className="services-section-title">Common Questions</h2>
            <p className="services-section-subtitle">
              Everything you need to know about our services
            </p>
          </div>
          <div className="services-faq-grid">
            {faqs.map((faq, index) => (
              <div 
                key={index} 
                className="services-faq-item services-fade-in-up"
                style={{ animationDelay: `${index * 0.1}s` }}
              >
                <div className="services-faq-question">
                  <h3>{faq.question}</h3>
                  <span className="services-faq-toggle">+</span>
                </div>
                <div className="services-faq-answer">
                  <p>{faq.answer}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Testimonials */}
      <section className="services-testimonials">
        <div className="services-container">
          <div className="services-section-header">
            <div className="services-section-tag">TESTIMONIALS</div>
            <h2 className="services-section-title">What Our Clients Say</h2>
          </div>
          <div className="services-testimonials-grid">
            <div className="services-testimonial services-fade-in-up">
              <div className="services-testimonial-content">
                "Global Travels transformed our family vacation into a magical experience. Every detail was perfect!"
              </div>
              <div className="services-testimonial-author">
                <div className="services-author-avatar">RK</div>
                <div className="services-author-info">
                  <h4>Rajesh Kumar</h4>
                  <p>Family Vacation to Europe</p>
                </div>
              </div>
            </div>
            <div className="services-testimonial services-fade-in-up">
              <div className="services-testimonial-content">
                "Their 24/7 support during our corporate retreat was exceptional. Professional and reliable!"
              </div>
              <div className="services-testimonial-author">
                <div className="services-author-avatar">PS</div>
                <div className="services-author-info">
                  <h4>Priya Sharma</h4>
                  <p>Corporate Team Building</p>
                </div>
              </div>
            </div>
            <div className="services-testimonial services-fade-in-up">
              <div className="services-testimonial-content">
                "Customized our honeymoon perfectly. Every moment was special thanks to their meticulous planning."
              </div>
              <div className="services-testimonial-author">
                <div className="services-author-avatar">AN</div>
                <div className="services-author-info">
                  <h4>Arun & Nisha</h4>
                  <p>Maldives Honeymoon</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Services;
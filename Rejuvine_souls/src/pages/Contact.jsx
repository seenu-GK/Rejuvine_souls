import React from "react";
import BookingForm from '../subpage/BookingForm'

import {
FaMapMarkerAlt,
FaPhone,
FaEnvelope,
FaClock,
FaFacebook,
FaInstagram,
FaTwitter,
FaYoutube,
FaWhatsapp
} from "react-icons/fa";

import "./Contact.css";

const ContactUs = () => {

return (
<div className="contact-page">

{/* HERO */}

<section className="contact-hero">
<div className="contact-hero-overlay">
<h1>Get In Touch</h1>
<p>We’d love to help you plan your next unforgettable journey.</p>
</div>
</section>


{/* CONTACT INFO */}

<section className="contact-info">

<div className="info-grid">

<div className="info-card">
<FaMapMarkerAlt className="info-icon"/>
<h3>Office Address</h3>
<p>Taj complex, Dharapadavedu, katpadi, Vellore, Tamil Nadu 632007</p>
</div>

<div className="info-card">
<FaPhone className="info-icon"/>
<h3>Phone Number</h3>
<p>+91 9345721012</p>
</div>

<div className="info-card">
<FaEnvelope className="info-icon"/>
<h3>Email Address</h3>
<p>rejuvinesouls@gmail.com</p>
</div>

<div className="info-card">
<FaClock className="info-icon"/>
<h3>Working Hours</h3>
<p>Mon - Sat : 9 AM - 7 PM</p>
</div>

</div>

</section>


{/* CONTACT FORM */}

<BookingForm/>


{/* BRANCHES */}

{/* <section className="branches">

<h2>Our Branches</h2>

<div className="branches-grid">

<div className="branch-card">
<h3>Chennai Office</h3>
<p>12 Marina Road, Chennai</p>
<p>📞 +91 98765 11111</p>
<p>📧 chennai@travel.com</p>
</div>

<div className="branch-card">
<h3>Bangalore Office</h3>
<p>MG Road, Bangalore</p>
<p>📞 +91 98765 22222</p>
<p>📧 bangalore@travel.com</p>
</div>

<div className="branch-card">
<h3>Mumbai Office</h3>
<p>Andheri East, Mumbai</p>
<p>📞 +91 98765 33333</p>
<p>📧 mumbai@travel.com</p>
</div>

</div>

</section> */}


{/* MAP */}

<section className="contact-map">

<h2>Find Us On Map</h2>

<div className="map-container">

<iframe
title="Rejuvine Souls Location"
 src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3888.0584776054966!2d79.13462817320959!3d12.968109914958573!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3bad479a36fbd5e5%3A0x25ad299c160ac36e!2sRejuvine%20Souls!5e0!3m2!1sen!2sin!4v1773310587930!5m2!1sen!2sin" 
loading="lazy"
allowFullScreen
></iframe>

</div>

</section>


{/* SOCIAL MEDIA */}

<section className="contact-social">

<h2>Connect With Us</h2>

<div className="social-icons">

<a href="#"><FaFacebook/></a>
<a href="#"><FaInstagram/></a>
<a href="#"><FaTwitter/></a>
<a href="#"><FaYoutube/></a>
<a href="#"><FaWhatsapp/></a>

</div>

</section>


{/* FAQ QUICK */}

<section className="contact-faq">

<h2>Quick Help</h2>

<div className="faq-grid">

<div className="faq-card">
<h4>How do I book a tour?</h4>
<p>You can book through our website or contact our travel advisors.</p>
</div>

<div className="faq-card">
<h4>Do you provide visa assistance?</h4>
<p>Yes we help with complete passport and visa processing.</p>
</div>

<div className="faq-card">
<h4>Can I customize my tour package?</h4>
<p>Absolutely! We design trips based on your preferences.</p>
</div>

<div className="faq-card">
<h4>How can I contact support?</h4>
<p>You can call us or send a message through this page.</p>
</div>

</div>

</section>

</div>
);
};

export default ContactUs;
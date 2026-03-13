import React from "react";
import "./BookingForm.css";
import { FiPhone, FiMail } from "react-icons/fi";



const FormSection = () => {
  
  return (
    <>
    <section className="form-section">

      <div className="form-container">

        {/* LEFT SIDE */}
        <div className="contact-info">
          <h2>Stay Connected</h2>

          <div className="info-box">
            <FiPhone className="icon"/>
            <p>+91 9345721012</p>
          </div>

          <div className="info-box">
            <FiMail className="icon"/>
            <p>rejuvinesouls@gmail.com</p>
          </div>
        </div>


        {/* RIGHT SIDE FORM */}
        <div className="booking-form">

          <h2>Book Your Dream Vacay Today!</h2>

          <form>

            <input type="text" placeholder="Name *" required/>

            <input type="text" placeholder="City of Residence *" required/>

            <input type="email" placeholder="Email *" required/>

            <input type="tel" placeholder="Phone Number *" required/>

            <input type="text" placeholder="WhatsApp"/>

            <input type="text" placeholder="Travel Destination *" required/>

            <input type="date" placeholder="Date of Travel *" required/>

            <input type="number" placeholder="No. of People *" required/>

            <input type="text" placeholder="Vacation Type *"/>
{/* 
            <label className="captcha">Captcha *</label>
            <p className="captcha-question">4 + 7 =</p>

            <input type="text" placeholder="Enter Answer"/> */}

            <button type="submit">SUBMIT</button>

          </form>

        </div>

      </div>

    </section>
    
      
    </>
  );
};

export default FormSection;
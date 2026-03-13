import React, { useState } from "react";
import {
  FaPlaneDeparture,
  FaBriefcase,
  FaUserGraduate,
  FaExchangeAlt,
  FaSuitcaseRolling,
  FaCheckCircle,
  FaPassport,
  FaFileAlt,
  FaMoneyBillWave,
  FaCalendarCheck
} from "react-icons/fa";
import "./PassportVisa.css";

const PassportVisa = () => {

const visaTypes = [
  {icon:<FaPlaneDeparture/>, title:"Tourist Visa", desc:"For leisure travel and vacations."},
  {icon:<FaBriefcase/>, title:"Business Visa", desc:"For meetings, conferences and trade."},
  {icon:<FaUserGraduate/>, title:"Student Visa", desc:"For international education programs."},
  {icon:<FaExchangeAlt/>, title:"Transit Visa", desc:"For short stay during connecting flights."},
];

const steps = [
  {icon:<FaPassport/>, title:"Apply Online"},
  {icon:<FaFileAlt/>, title:"Submit Documents"},
  {icon:<FaMoneyBillWave/>, title:"Pay Fees"},
  {icon:<FaCalendarCheck/>, title:"Appointment"},
  {icon:<FaCheckCircle/>, title:"Get Visa"}
];

const documents = [
  "Passport Copy",
  "Passport Size Photos",
  "Bank Statement",
  "Travel Insurance",
  "Flight Itinerary",
  "Hotel Booking",
  "Visa Application Form",
  "ID Proof"
];

const countryData = [
  {country:"Thailand", type:"Visa Free", time:"1-2 Days"},
  {country:"Dubai (UAE)", type:"e-Visa", time:"3-5 Days"},
  {country:"Singapore", type:"Sticker Visa", time:"4-6 Days"},
  {country:"Maldives", type:"Visa on Arrival", time:"Instant"},
  {country:"USA", type:"Sticker Visa", time:"2-4 Weeks"}
];

const [active, setActive] = useState(null);

return (
<div className="visa-page">

{/* HERO */}
<section className="visa-hero">
<div className="visa-hero-overlay">
<h1>Passport & Visa Process</h1>
<p>Simple, Fast & Reliable Visa Assistance for Your International Travel</p>
</div>
</section>


{/* VISA TYPES */}
<section className="visa-types">
<h2>Visa Categories</h2>
<div className="visa-grid">
{visaTypes.map((v,i)=>(
<div key={i} className="visa-card">
<div className="visa-icon">{v.icon}</div>
<h3>{v.title}</h3>
<p>{v.desc}</p>
</div>
))}
</div>
</section>


{/* STEP PROCESS */}
<section className="visa-steps">
<h2>Step-by-Step Application Process</h2>

<div className="steps-container">
{steps.map((s,i)=>(
<div key={i} className="step-item">
<div className="step-number">{i+1}</div>
<div className="step-icon">{s.icon}</div>
<h4>{s.title}</h4>
</div>
))}
</div>
</section>


{/* DOCUMENTS */}
<section className="visa-documents">
<h2>Required Documents</h2>

<div className="docs-grid">
{documents.map((doc,i)=>(
<div key={i} className="doc-item">
<FaCheckCircle className="doc-icon"/>
<span>{doc}</span>
</div>
))}
</div>
</section>


{/* COUNTRY GUIDE */}
<section className="visa-country">
<h2>Country Visa Guide</h2>

<table>
<thead>
<tr>
<th>Country</th>
<th>Visa Type</th>
<th>Processing Time</th>
</tr>
</thead>

<tbody>
{countryData.map((c,i)=>(
<tr key={i}>
<td>{c.country}</td>
<td><span className="badge">{c.type}</span></td>
<td>{c.time}</td>
</tr>
))}
</tbody>
</table>

</section>


{/* FAQ */}
<section className="visa-faq">
<h2>Visa FAQ</h2>

{[
{q:"How long does visa processing take?",a:"Processing time varies from 2 days to several weeks depending on country."},
{q:"Do I need travel insurance?",a:"Yes many countries require travel insurance for visa approval."},
{q:"Can you help with documentation?",a:"Yes our team assists you in preparing all documents correctly."},
{q:"Do you provide appointment booking?",a:"Yes we help schedule embassy and biometric appointments."}
].map((item,i)=>(
<div key={i} className="faq-item">

<div
className="faq-question"
onClick={()=>setActive(active===i?null:i)}
>
{item.q}
</div>

{active===i && (
<div className="faq-answer">
{item.a}
</div>
)}

</div>
))}

</section>


{/* CTA */}
<section className="visa-cta">
<h2>Start Your Visa Application Today</h2>
<p>Our experts will guide you through every step.</p>
<button>Start Your Application</button>
</section>

</div>
);
};

export default PassportVisa;
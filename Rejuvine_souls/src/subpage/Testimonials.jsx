import React, { useState, useEffect } from "react";
import "./Testimonials.css";

const blogs = [
  {
    id: 1,
    title: "Top 10 Beaches To Visit In Maldives",
    desc: "Discover the most beautiful beaches in Maldives for your next vacation with crystal clear water and luxury resorts.",
    img: "https://images.unsplash.com/photo-1507525428034-b723cf961d3e",
    date: "10 Mar 2026"
  },
  {
    id: 2,
    title: "Best Time To Visit Switzerland",
    desc: "Planning a Switzerland trip? Learn the best seasons to explore mountains, lakes, and scenic train rides.",
    img: "https://images.unsplash.com/photo-1501785888041-af3ef285b470",
    date: "05 Mar 2026"
  },
  {
    id: 3,
    title: "5 Amazing Places In Bali",
    desc: "Bali is known for beaches, temples, and vibrant culture. Here are the must-visit places in Bali.",
    img: "https://images.unsplash.com/photo-1500530855697-b586d89ba3ee",
    date: "28 Feb 2026"
  }
];

const testimonials = [
  {
    name: "Poornesh Jaganathan",
    destination: "Maldives – Sheraton Full Moon Resort",
    review:
      "Our Maldives trip was perfectly planned. Mr. Romario ensured everything from transfers to resort arrangements went smoothly. Truly an unforgettable luxury experience.",
    avatar: "PJ"
  },
  {
    name: "Kalky Rajan K",
    destination: "Kandima Maldives",
    review:
      "Thanks to our associate Priya for planning such a beautiful luxury escape. The resort, service, and experience exceeded all expectations.",
    avatar: "KR"
  },
  {
    name: "Venkatesan T",
    destination: "Goa Customized Trip",
    review:
      "Kalpana helped us book a perfect Goa trip even during the busy season. Everything was seamless and completely hassle-free.",
    avatar: "VT"
  },
  {
    name: "Kirtana Velavan",
    destination: "Andaman Trip",
    review:
      "Mr. Kumar organized our Andaman trip wonderfully. The drivers were excellent and every part of the journey felt comfortable and well planned.",
    avatar: "KV"
  },
  {
    name: "Sreesha Subramanian",
    destination: "Sri Lanka 5N / 6D",
    review:
      "Kalpana was extremely professional and responsive throughout our Sri Lanka journey. The itinerary and coordination were outstanding.",
    avatar: "SS"
  },
  {
    name: "Aravind Raj",
    destination: "Maldives Honeymoon",
    review:
      "Mr. Hariharan took care of everything from start to finish. Our honeymoon in Maldives was magical and completely stress-free.",
    avatar: "AR"
  }
];

const Testimonials = () => {
  const [index, setIndex] = useState(0);
  const [paused, setPaused] = useState(false);

  const visibleCards = () => {
    if (window.innerWidth < 768) return 1;
    if (window.innerWidth < 1024) return 2;
    return 3;
  };

  const [cards, setCards] = useState(visibleCards());

  useEffect(() => {
    const handleResize = () => setCards(visibleCards());
    window.addEventListener("resize", handleResize);
    return () => window.removeEventListener("resize", handleResize);
  }, []);

  useEffect(() => {
    if (paused) return;

    const interval = setInterval(() => {
      setIndex((prev) => (prev + 1) % testimonials.length);
    }, 5000);

    return () => clearInterval(interval);
  }, [paused]);

  const next = () =>
    setIndex((prev) => (prev + 1) % testimonials.length);

  const prev = () =>
    setIndex((prev) =>
      prev === 0 ? testimonials.length - 1 : prev - 1
    );

  return (
    <>
   
    <section
      className="rs-testimonials"
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
    >
      <div className="rs-testimonials-container">

        <h2 className="rs-testimonials-title">What Our Travellers Say</h2>
        <div className="rs-divider"></div>

        <div className="rs-carousel">

          <button className="rs-nav left" onClick={prev}>‹</button>

          <div className="rs-cards">
            {testimonials
              .slice(index, index + cards)
              .map((item, i) => (
                <div key={i} className="rs-card">

                  <div className="rs-quote">“</div>

                  <div className="rs-stars">
                    ★★★★★
                  </div>

                  <p className="rs-review">{item.review}</p>

                  <div className="rs-user">

                    <div className="rs-avatar">
                      {item.avatar}
                    </div>

                    <div>
                      <h4>{item.name}</h4>
                      <span>{item.destination}</span>
                    </div>

                  </div>

                </div>
              ))}
          </div>

          <button className="rs-nav right" onClick={next}>›</button>

        </div>

        <div className="rs-dots">
          {testimonials.map((_, i) => (
            <span
              key={i}
              className={i === index ? "active" : ""}
              onClick={() => setIndex(i)}
            />
          ))}
        </div>

      </div>
    </section>

      <section className="blog-section">

      <div className="blog-header">
        <h4>Travel Stories</h4>
        <h2>Latest Blog & Articles</h2>
      </div>

      <div className="blog-container">

        {blogs.map((blog) => (
          <div className="blog-card" key={blog.id}>

            <div className="blog-image">
              <img src={blog.img} alt={blog.title} />
            </div>

            <div className="blog-content">
              <p className="blog-date">{blog.date}</p>
              <h3>{blog.title}</h3>
              <p className="blog-desc">{blog.desc}</p>

              <button className="read-btn">
                Read More →
              </button>
            </div>

          </div>
        ))}

      </div>

    </section>
     </>
  );
};

export default Testimonials;
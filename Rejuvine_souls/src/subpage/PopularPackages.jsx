import React, { useRef, useState, useEffect } from "react";
import './PopularPackages.css'

const PackageCard = ({ pkg, index, count }) => {

  const number = (index + 1).toString().padStart(2, "0");

  return (
    <div
      className="lux-card"
      style={{ borderLeft: `4px solid ${pkg.edge}` }}
    >
      <div
        className="lux-bg"
        style={{ backgroundImage: `url(${pkg.img})` }}
      />

      <div className="lux-number">{number}</div>

      <div className="lux-tag">{pkg.tag}</div>

      {pkg.badge && <div className="lux-badge">{pkg.badge}</div>}

      <div className="lux-content">
        <h3 style={{ borderLeft: `2px solid ${pkg.edge}` }}>
          {pkg.title}
        </h3>

        <div className="lux-count">{count} Tours</div>

        <div className="lux-explore">Explore →</div>
      </div>
    </div>
  );
};



const PopularPackages = () => {

  const scrollRef = useRef(null);
  const sectionRef = useRef(null);

  const [counts, setCounts] = useState([0,0,0,0,0]);
  const [dragging, setDragging] = useState(false);
  const [startX, setStartX] = useState(0);
  const [scrollLeft, setScrollLeft] = useState(0);
  const [progress, setProgress] = useState(0);


  const packages = [
    {
      title:"India Tour Packages",
      tours:98,
      tag:"Domestic",
      edge:"#f4a34d",
      img:"https://images.unsplash.com/photo-1524492412937-b28074a5d7da?w=600&q=80"
    },
    {
      title:"International Tour Packages",
      tours:362,
      tag:"Worldwide",
      edge:"#4db8c9",
      badge:"Most Popular 🔥",
      img:"https://images.unsplash.com/photo-1476514525535-07fb3b4ae5f1?w=600&q=80"
    },
    {
      title:"Honeymoon Packages",
      tours:17,
      tag:"Romance",
      edge:"#c97a9a",
      img:"https://images.unsplash.com/photo-1439066615861-d1af74d74000?w=600&q=80"
    },
//     {
// title:"Europe Tour Packages",
// tours:144,
// tag:"Europe",
// edge:"#4d7ec9",
// img:"https://images.unsplash.com/photo-1471874708471-16834f2dd92e?auto=format&fit=crop&w=600&q=80"
// },

{
title:"Bike & Camping",
tours:12,
tag:"Adventure",
edge:"#00a86b",
img:"https://images.unsplash.com/photo-1500530855697-b586d89ba3ee?auto=format&fit=crop&w=600&q=80"
}
  ];


  useEffect(()=>{

    const observer = new IntersectionObserver(entries=>{

      entries.forEach(entry=>{

        if(entry.isIntersecting){

          packages.forEach((pkg,i)=>{

            let start = 0;

            const timer = setInterval(()=>{

              start += Math.ceil(pkg.tours / 30);

              if(start >= pkg.tours){
                start = pkg.tours;
                clearInterval(timer);
              }

              setCounts(prev=>{
                const arr = [...prev];
                arr[i] = start;
                return arr;
              });

            },40);

          });

          observer.disconnect();
        }

      });

    },{threshold:0.5});

    observer.observe(sectionRef.current);

  },[]);



  const handleMouseDown = (e)=>{
    setDragging(true);
    setStartX(e.pageX - scrollRef.current.offsetLeft);
    setScrollLeft(scrollRef.current.scrollLeft);
  };

  const handleMouseUp = ()=> setDragging(false);
  const handleMouseLeave = ()=> setDragging(false);

  const handleMouseMove = (e)=>{

    if(!dragging) return;

    e.preventDefault();

    const x = e.pageX - scrollRef.current.offsetLeft;

    const walk = (x - startX) * 2;

    scrollRef.current.scrollLeft = scrollLeft - walk;

  };


  const handleScroll = ()=>{

    const el = scrollRef.current;

    const percent = (el.scrollLeft / (el.scrollWidth - el.clientWidth)) * 100;

    setProgress(percent);

  };


  return (

    <section className="lux-packages" ref={sectionRef}>

      <div className="lux-wrapper">

        {/* LEFT PANEL */}

        <div className="lux-left">

          <div className="lux-vertical">PACKAGES</div>

          <h2>Where do you want to go?</h2>

          <p>Curated journeys for every soul</p>

          <button className="lux-btn">View All →</button>

        </div>


        {/* SCROLL RUNWAY */}

        <div
          className="lux-scroll"
          ref={scrollRef}
          onMouseDown={handleMouseDown}
          onMouseUp={handleMouseUp}
          onMouseLeave={handleMouseLeave}
          onMouseMove={handleMouseMove}
          onScroll={handleScroll}
        >

          {packages.map((pkg,i)=>(
            <PackageCard
              key={i}
              pkg={pkg}
              index={i}
              count={counts[i]}
            />
          ))}

        </div>

      </div>


      <div className="lux-progress">
        <div
          className="lux-bar"
          style={{width:`${progress}%`}}
        />
      </div>

    </section>

  );

};

export default PopularPackages;
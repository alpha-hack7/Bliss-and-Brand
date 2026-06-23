import { Fragment, useEffect, useState } from "react";
import Navbar from "../../components/general/Navbar";
import Categories from "../../components/home/categories";
import HowItWorks from "../../components/home/HowitWorks";
import Image from "./../../assets/home/categories/Home.png";
import proc from "./../../assets/home/herosection/proc.jpg";
import "./css/home.css";
import { useNavigate } from "react-router";
import { FiArrowLeft, FiArrowRight } from "react-icons/fi";

const Slideshow = () => {
  const [current, setCurrent] = useState(0);
  const navigate = useNavigate();
  const prevSlide = () => {
    if (current > 0) {
      setCurrent(current - 1);
    }
  };
  const nextSlide = () => {
    if (current < slides.length - 1) {
      setCurrent(current + 1);
    }
  };
  const sectors = [
    {
      id: 1,
      name: "Education",
    },
    {
      id: 2,
      name: "HealthCare",
    },
    {
      id: 3,
      name: "SMEs & Enterprises",
    },
    {
      id: 4,
      name: "Retail & WholeSale",
    },
    {
      id: 5,
      name: "Construction",
    },
    {
      id: 6,
      name: "Financial Institutions",
    },
  ];
  const services = [
    {
      id: 1,
      title: "Request Quotes Easily",
      content:
        "Submit your requirements in minutes and reach multiple suppliers at once",
      support: "Get competitive quotes from multiple suppliers",
    },
    {
      id: 2,
      title: "Compare Offers Side-by-Side",
      content: "Evaluate pricing, timelines and terms in one place",
      support: "Save time with a streamlined sourcing process",
    },
    {
      id: 3,
      title: "Verified Suppliers",
      content: "Work only with trusted and vetted vendors",
      support: "",
    },
    {
      id: 4,
      title: "Faster Procurement",
      content: "Reduce delays and eliminate back-and-forth emails.",
      support: "Make confident decisions with transparent pricing",
    },
  ];
  const slides = [
    {
      id: 1,
      content: (
        <div className="slide  slide-flex" id="slide1">
          <div>
            <img src={proc} alt="Image" />
          </div>
          <div className="slide-info">
            <h2>
              <em>
                Your Trusted Procurement Partner for Smart Business Operations
              </em>
            </h2>
            <p>
              We help businesses, organizations, and institutions streamline
              procurement from start to finish. From sourcing quality products
              to managing suppliers and tracking orders, everything is handled
              in one transparent and efficient system.{" "}
            </p>
            <p>
              Reduce delays, eliminate manual chaos, and make smarter purchasing
              decisions with a platform built for speed, accountability, and
              control
            </p>
          </div>
        </div>
      ),
    },
    {
      id: 2,
      content: (
        <div className="slide">
          <h2>Services we offer</h2>
          <div className="slide-info">
            <div className="all-slide-services">
              {services.map((service, index) => (
                <div key={index} className="slide-service">
                  <h3>{service.title}</h3>
                  <p>{service.content}</p>
                  <p>{service.support}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      ),
    },
    {
      id: 3,
      content: (
        <div className="slide" id="slide3">
          <h2>Industries / Sectors</h2>
          <div className="slide-sectors">
            {sectors.map((sector) => (
              <div className="slide-sector" key={sector.id}>
                {sector.name}
              </div>
            ))}
          </div>
        </div>
      ),
    },
    {
      id: 4,
      content: (
        <div className="slide" id="slide4">
          <h2>What makes us operationally strong</h2>
          <section className="slide-flex">
            <div className="slide4-content">
              <p>
                At Bliss and Brand Ltd, we simplify procurement so you can focus
                on growing your business.
              </p>
              <p>
                From supplier sourcing to final delivery, we handle every step
                with precision, accountability and speed.
              </p>
            </div>
            <div className="slide4-image">
              <img src={Image} alt="Image" />
            </div>
          </section>
        </div>
      ),
    },
    {
      id: 5,
      content: (
        <div className="slide" id="slide5">
          <h2>What are you waiting for?</h2>
          <section className="slide-flex">
            <div className="slide5-image ">
              <img src={Image} alt="Image" />
            </div>
            <div className="slide5-content">
              <p>
                Start requesting quotes, compare suppliers, and make better
                purchasing decisions today.
              </p>
              <div className="slide5-buttons">
                <button onClick={() => navigate("/about")}>
                  Learn more about us
                </button>
                <button onClick={() => navigate("/signup")}>Get Started</button>
              </div>
            </div>
          </section>
        </div>
      ),
    },
  ];
  useEffect(()=>{
    setInterval(()=>{
      
    },3000)
  },[])
  return (
    <div className="slideshow-container">
      <div
        className="slideshow"
        style={{ transform: `translateX(-${current * 100}vw)` }}
      >
        {slides.map((slide) => (
          <Fragment key={slide.id}>
            <>{slide.content}</>
          </Fragment>
        ))}
      </div>
      {current <= 0 ? (
        <></>
      ) : (
        <button className="nav-btn" id="prev" onClick={prevSlide}>
          <FiArrowLeft size={20} color="white" />
        </button>
      )}
      {current == slides.length - 1 ? (
        <></>
      ) : (
        <button className="nav-btn" id="next" onClick={nextSlide}>
          <FiArrowRight size={20} color="white" />
        </button>
      )}
    </div>
  );
};

const CTA = () => {
  const navigate = useNavigate();
  return (
    <section className="CTA">
      <h2>Smart Procurement Made Simple</h2>
      <p>
        Smart procurement for organizations of all sizes &mdash; cost-effective,
        efficient and uncompromising on quality.
      </p>
      <p>
        <i>Reliable Procurement. Seamless Supply. Trusted Delivery</i>
      </p>
      <button onClick={() => navigate("/signup")}>Get Started</button>
    </section>
  );
};

const Home = () => {
  return (
    <>
      <Navbar />
      <Slideshow />
      <Categories />
      <HowItWorks />
      <CTA />
    </>
  );
};

export default Home;

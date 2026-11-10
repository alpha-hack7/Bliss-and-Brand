import Navbar from "../../components/general/Navbar";
import { whatwedo } from "../../data/about";
import { about_assets } from "../../data/media";
import "./css/about.css";

const About = () => {
  return (
    <div className="about">
      <Navbar />
      <h1>About Us</h1>
      <section>
        <p>
          Bliss & Brand Ltd is a general procurement and supply company helping
          businesses source quality products efficiently, reliably and
          cost-effectively.
        </p>
      </section>
      <Missions_Container />
      <section>
        <h2>What We Do</h2>
        <WhatWeDo />
      </section>
      <section>
        <h2>Why Choose Bliss & Brand Ltd</h2>
        <p>
          At Bliss & Brand, we prioritize quality assurance, supplier
          reliability and efficient delivery processes to ensure our clients
          experience smooth, dependable procurement.
        </p>
      </section>
      <section className="what-our-company-offers">
        <h2>What Our Company Offers</h2>
        <p>
          We simplify procurement so businesses can focus on growth instead of
          supplier management.
        </p>
        <ul>
          <li>Saves time</li>
          <li>Saves cost</li>
          <li>Reduces sourcing risks</li>
          <li>Access to reliable suppliers</li>
          <li>Quality assurance</li>
        </ul>
      </section>
    </div>
  );
};
const Missions_Container = () => {
  return (
    <section className="missions-container">
      <div
        className="mission"
        style={{
          backgroundImage: `linear-gradient(rgba(0,0,0, 0.6), rgba(0,0,0, 0.6)),url(${about_assets.MissionImage})`,
        }}
      >
        <h3>Mission</h3>
        <p>
          To provide dependable procurement solutions that help businesses
          operate smoothly.
        </p>
      </div>
      <div
        className="vision"
        style={{
          backgroundImage: `linear-gradient(rgba(0,0,0, 0.6), rgba(0,0,0, 0.6)),url(${about_assets.VisionImage})`,
        }}
      >
        <h3>Vision</h3>
        <p>
          Promoting transparency and accountability in procurement through
          digital transformation
        </p>
      </div>
      <div
        className="core-values"
        style={{
          backgroundImage: `linear-gradient(rgba(0,0,0, 0.6), rgba(0,0,0, 0.6)),url(${about_assets.CoreValuesImage})`,
        }}
      >
        <h3>Values</h3>
        <ul>
          <li>Transparency</li>
          <li>Efficiency</li>
          <li>Reliability</li>
          <li>Fairness</li>
        </ul>
      </div>
    </section>
  );
};
const WhatWeDo = () => {
  return (
    <section className="what-we-do-container">
      {whatwedo.map((whatWeDo) => (
        <div className="what-we-do" key={whatWeDo.id}>
          <h3>{whatWeDo.title}</h3>
          <p>{whatWeDo.description}</p>
        </div>
      ))}
    </section>
  );
};

export default About;

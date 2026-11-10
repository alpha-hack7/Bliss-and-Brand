import { how_it_works } from "../../data/media";
import "./css/how.css";

const HowItWorks = () => {
  const steps = [
    {
      id: 1,
      image: how_it_works.File,
      title: "Submit Your Request",
      content:
        "Describe the products you need and publish your request in minutes",
    },
    {
      id: 2,
      image: how_it_works.Right,
      title: "Receive Competitive Quotations",
      content:
        "Qualified suppliers review your RFQ and submit their best offers for your consideration",
    },
    {
      id: 3,
      image: how_it_works.Search,
      title: "Place Your Order",
      content:
        "Compare offers, negotiate through messaging and award the contract",
    },
    {
      id: 4,
      image: how_it_works.Deliver,
      title: "Complete Procurement",
      content:
        "Track orders, invoices and supplier communication from one dashboard.",
    },
  ];
  return (
    <div className="how">
      <h2>How it Works</h2>
      <div className="steps">
        {steps.map((step) => (
          <Step key={step.id} {...step} />
        ))}
      </div>
    </div>
  );
};

const Step = ({ image, title, content }) => {
  return (
    <div className="step">
      <div className="step-image">
        <img src={image} alt={title} />
      </div>
      <h4 style={{ color: "#444" }}>
        <strong>{title}</strong>
      </h4>
      <p style={{ color: "#667" }}>{content}</p>
    </div>
  );
};

export default HowItWorks;

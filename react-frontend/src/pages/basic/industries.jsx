import AgricultureImage from "../../assets/industries/agri.jpg";
import ConstructionImage from "../../assets/industries/construction.jpg";
import RetailImage from "../../assets/industries/ecommerce.jpg";
import EducationImage from "../../assets/industries/education.jpg";
import EnergyImage from "../../assets/industries/energy.jpg";
import GovernmentImage from "../../assets/industries/govt.jpg";
import HealthCareImage from "../../assets/industries/health.jpg";
import HospitalityImage from "../../assets/industries/hospitality.jpg";
import ITImage from "../../assets/industries/it.jpg";
import ManufacturingImage from "../../assets/industries/manufacturing.jpg";
import NGOSImage from "../../assets/industries/ngos.jpg";
import ProfessionalServicesImage from "../../assets/industries/prof_services.jpg";
import TransportImage from "../../assets/industries/van.jpg";
import Navbar from "../../components/general/Navbar";
import "./css/industries.css";
const Sectors = () => {
  const sectors = [
    {
      id: 1,
      title: "Manufacturing",
      description:
        "Whether sourcing raw materials, components, or industrial equipment, Bliss & Brand helps manufacturers streamline procurement, collaborate with trusted suppliers, and maintain smooth production through efficient RFQ, ordering, and supplier management workflows.",
      image: ManufacturingImage,
    },
    {
      id: 2,
      title: "Construction",
      description:
        "From building materials and tools to heavy equipment and subcontractor services, Bliss & Brand simplifies procurement for construction projects, ensuring timely sourcing and improved supplier coordination.",
      image: ConstructionImage,
    },
    {
      id: 3,
      title: "Healthcare",
      description:
        "Support uninterrupted patient care with streamlined procurement of medical supplies, equipment, pharmaceuticals, and essential services through a reliable and efficient sourcing platform.",
      image: HealthCareImage,
    },
    {
      id: 4,
      title: "Retail & E-Commerce",
      description:
        "Optimize inventory replenishment and supplier relationships with a procurement solution designed to help retailers source products efficiently and respond quickly to changing customer demand.",
      image: RetailImage,
    },
    {
      id: 5,
      title: "Hospitality",
      description:
        "Manage procurement of food supplies, furnishings, amenities, and operational essentials with ease, helping hotels, restaurants, and hospitality businesses deliver exceptional experiences.",
      image: HospitalityImage,
    },
    {
      id: 6,
      title: "Education",
      description:
        "Simplify the procurement of educational materials, technology, laboratory equipment, and facility supplies to support productive learning environments and institutional operations.",
      image: EducationImage,
    },
    {
      id: 7,
      title: "Agriculture",
      description:
        "Enable farmers and agribusinesses to efficiently source seeds, fertilizers, machinery, animal feed, and other agricultural inputs through trusted supplier networks.",
      image: AgricultureImage,
    },
    {
      id: 8,
      title: "Government & Public Sector",
      description:
        "Promote transparency and efficiency in public procurement through structured sourcing processes, supplier engagement, and streamlined purchasing workflows.",
      image: GovernmentImage,
    },
    {
      id: 9,
      title: "Logistics & Transportation",
      description:
        "Keep operations moving with efficient procurement of fleet parts, fuel-related supplies, maintenance services, and logistics equipment from dependable suppliers.",
      image: TransportImage,
    },
    {
      id: 10,
      title: "Energy & Utilities",
      description:
        "Support critical infrastructure with streamlined sourcing of equipment, maintenance materials, and specialized services needed to maintain reliable energy and utility operations.",
      image: EnergyImage,
    },
    {
      id: 11,
      title: "Information Technology",
      description:
        "Simplify the acquisition of hardware, software, networking equipment, and IT services while improving supplier collaboration and procurement efficiency.",
      image: ITImage,
    },
    {
      id: 12,
      title: "Professional Services",
      description:
        "From office supplies to outsourced services, Bliss & Brand helps professional firms manage purchasing processes and maintain productive supplier relationships.",
      image: ProfessionalServicesImage,
    },
    {
      id: 13,
      title: "Non-Profit Organizations",
      description:
        "Maximize impact by streamlining procurement processes, reducing administrative overhead, and ensuring cost-effective sourcing of essential goods and services.",
      image: NGOSImage,
    },
  ];
  return (
    <div className="sectors">
      <h2>Some of the Industries</h2>
      <div className="all-sectors">
        {sectors.map((sector) => (
          <Sector key={sector.id} {...sector} />
        ))}
      </div>
    </div>
  );
};

const Sector = ({ id, image, description, title }) => {
  return (
    <div className={`sector ${id % 2 == 0 ? "reverse" : ""}`}>
      <div className="sector-info">
        <div className="sector-image">
          <img src={image} alt={title} />
        </div>
        <div className="sector-content">
          <h3>{title}</h3>
          <p>{description}</p>
        </div>
      </div>
    </div>
  );
};

const Industries = () => {
  return (
    <div className="industries">
      <Navbar />
      <h1>Who We Serve</h1>
      <p>
        Bliss & Brand Ltd partners with organizations across multiple sectors,
        delivering reliable procurement solutions tailored to each industry's
        unique needs.
      </p>
      <Sectors />
    </div>
  );
};

export default Industries;

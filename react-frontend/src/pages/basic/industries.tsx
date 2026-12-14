import Navbar from "../../components/general/Navbar";
import { sectors } from "../../data/industries";
import "./css/industries.css";
const Sectors = () => {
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
interface SectorProps {
  id: number;
  image: string;
  description: string;
  title: string;
}
const Sector = ({ id, image, description, title }: SectorProps) => {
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

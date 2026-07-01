import { useEffect, useRef, useState } from "react";
import { FiChevronLeft, FiChevronRight } from "react-icons/fi";
import BeautyImage from "../../assets/home/categories/Beauty.png";
import ElectronicsImage from "../../assets/home/categories/Electronics.png";
import FashionImage from "../../assets/home/categories/Fashion.png";
import HomeImage from "../../assets/home/categories/Home.png";
import SportsImage from "../../assets/home/categories/Sports.png";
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
import "./css/categories.css";

const AllCategories = () => {
  const categories = [
    {
      id: 1,
      imgSrc: HomeImage,
      title: "Home & Living",
    },
    {
      id: 2,
      imgSrc: FashionImage,
      title: "Fashion",
    },
    {
      id: 3,
      imgSrc: BeautyImage,
      title: "Beauty",
    },
    {
      id: 4,
      imgSrc: ElectronicsImage,
      title: "Electronics",
    },
    {
      id: 5,
      imgSrc: SportsImage,
      title: "Sports",
    },
    {
      id: 6,
      imgSrc: AgricultureImage,
      title: "Agriculture",
    },
    {
      id: 7,
      imgSrc: ConstructionImage,
      title: "Construction",
    },
    {
      id: 8,
      imgSrc: RetailImage,
      title: "Retail & E-Commerce",
    },
    {
      id: 9,
      imgSrc: EducationImage,
      title: "Education",
    },
    {
      id: 10,
      imgSrc: EnergyImage,
      title: "Energy",
    },
    {
      id: 11,
      imgSrc: GovernmentImage,
      title: "Government",
    },
    {
      id: 12,
      imgSrc: HealthCareImage,
      title: "Healthcare",
    },
    {
      id: 13,
      imgSrc: HospitalityImage,
      title: "Hospitality",
    },
    {
      id: 14,
      imgSrc: ITImage,
      title: "IT & Technology",
    },
    {
      id: 15,
      imgSrc: ManufacturingImage,
      title: "Manufacturing",
    },
    {
      id: 16,
      imgSrc: NGOSImage,
      title: "NGOs",
    },
    {
      id: 17,
      imgSrc: ProfessionalServicesImage,
      title: "Professional Services",
    },
    {
      id: 18,
      imgSrc: TransportImage,
      title: "Transport & Logistics",
    },
  ];
  //cats short for categories
  const cats = useRef(null);

  const [canScrollLeft, setCanScrollLeft] = useState(false);
  const [canScrollRight, setCanScrollRight] = useState(true);

  const updateScrollButtons = () => {
    const el = cats.current;

    if (!el) return;

    setCanScrollLeft(el.scrollLeft > 0);

    setCanScrollRight(el.scrollLeft < el.scrollWidth - el.clientWidth - 1);
  };

  useEffect(() => {
    updateScrollButtons();

    const el = cats.current;
    if (!el) return;

    el.addEventListener("scroll", updateScrollButtons);

    window.addEventListener("resize", updateScrollButtons);

    return () => {
      el.removeEventListener("scroll", updateScrollButtons);
      window.removeEventListener("resize", updateScrollButtons);
    };
  }, []);

  const nextCategory = () => {
    cats.current.scrollBy({
      left: cats.current.offsetWidth,
      behavior: "smooth",
    });
  };
  const prevCategory = () => {
    cats.current.scrollBy({
      left: -cats.current.offsetWidth,
      behavior: "smooth",
    });
  };
  // code for not showing the prev button when at the start of the categories and not showing the next button when at the end of the categories

  return (
    <div className="all-cat-contain">
      <div className="categories-container">
        <div className="all-categories" ref={cats}>
          {categories.map((category) => (
            <Category key={category.id} {...category} />
          ))}
        </div>
      </div>
      {canScrollRight && (
        <button className="cat-button" id="next" onClick={nextCategory}>
          <FiChevronRight size={25} color="white" />
        </button>
      )}
      {canScrollLeft && (
        <button className="cat-button" id="prev" onClick={prevCategory}>
          <FiChevronLeft size={25} color="white" />
        </button>
      )}
    </div>
  );
};
const Category = ({ imgSrc, title }) => {
  return (
    <div className="category">
      <div className="cat-image">
        <img src={imgSrc} alt={title} width={200} height={150} />
      </div>
      <p>{title}</p>
    </div>
  );
};
const Categories = () => {
  return (
    <div className="categories">
      <h2>Categories</h2>
      <AllCategories />

      <div className="right-arrow"></div>
    </div>
  );
};

export default Categories;

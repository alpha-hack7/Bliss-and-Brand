import { FiChevronsLeft, FiChevronsRight } from "react-icons/fi";
import "./css/pagination.css";

const Pagination = ({
  col_no,
  page_no,
  total_pages,
  prev,
  onPrev,
  next,
  onNext,
}) => {
  console.log(col_no);
  return (
    <div className="pagination-container">
      <div className="pagination">
        <button type="button" disabled={!prev} onClick={onPrev}>
          <FiChevronsLeft size={20} color="var(--accent-bg)" />
        </button>
        <span>
          {page_no}/{total_pages}
        </span>
        <button type="button" disabled={!next} onClick={onNext}>
          <FiChevronsRight size={20} color="var(--accent-bg)" />
        </button>
      </div>
    </div>
  );
};

export default Pagination;

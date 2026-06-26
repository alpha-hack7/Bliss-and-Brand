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
  return (
    <>
      <tfoot>
        <tr>
          <td colSpan={col_no}>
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
          </td>
        </tr>
      </tfoot>
    </>
  );
};

export default Pagination;

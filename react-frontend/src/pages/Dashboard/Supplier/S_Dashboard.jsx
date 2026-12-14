import { useEffect, useRef, useState } from "react";
import { FiChevronLeft, FiChevronRight } from "react-icons/fi";
import { Link, useNavigate } from "react-router-dom";
import { useSupplierOrders } from "../../../api/procurement/orders";
import { useSupplierQuotations } from "../../../api/procurement/quotations";
import { useRfqs } from "../../../api/procurement/rfqs";
import { Overview_Cards } from "../../../components/Dashboard/Overview_Cards";
import Loader from "../../../components/general/loader.jsx";
import { useAuth } from "../../../context/useAuth";
import { formatDate } from "../../../utils/format.js";

const RFQs = ({ rfqs, count }) => {
  const navigate = useNavigate();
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
  return (
    <div>
      <h3>RFQs</h3>
      {count > 0 ? (
        <>
          <div className="RFQs-container">
            <div className="rfqs-container" ref={cats}>
              <div className="rfqs">
                {rfqs.map((rfq) => (
                  <div className="rfq" key={rfq.id}>
                    <div className="heading">
                      <h3>{rfq.title}</h3>
                      <div>
                        <span>{rfq.category} |</span>
                        <span> {rfq.organization}</span>
                      </div>
                      <p>Location: {rfq.location}</p>
                    </div>
                    <div className="rfq-content">
                      <p className="desc">
                        <em>{rfq.description}</em>
                      </p>
                      <p>
                        Deadline:
                        <span className="deadline">
                          {" "}
                          {formatDate(rfq.deadline)}
                        </span>
                      </p>
                    </div>
                    {rfq.status === "open" && <span id="open">Open</span>}
                    {rfq.status === "closed" && <span id="closed">Closed</span>}
                    {rfq.status === "cancelled" && (
                      <span id="cancelled">Cancelled</span>
                    )}
                    <button
                      className="view-rfq"
                      onClick={() =>
                        navigate(`/dashboard/supplier/rfqs/${rfq.id}`)
                      }
                    >
                      View RFQ
                    </button>
                  </div>
                ))}
              </div>
            </div>
            {canScrollRight && (
              <button className="rfq-button" id="next" onClick={nextCategory}>
                <FiChevronRight size={25} color="white" />
              </button>
            )}
            {canScrollLeft && (
              <button className="rfq-button" id="prev" onClick={prevCategory}>
                <FiChevronLeft size={25} color="white" />
              </button>
            )}
          </div>
        </>
      ) : (
        <p>When Clients request for quotations, you will see them here.</p>
      )}
    </div>
  );
};

const Recent_Orders = ({ orders, count }) => {
  return (
    <div>
      {count > 0 && (
        <>
          <h3>Recent Orders</h3>
          <div>
            <table>
              <thead>
                <tr>
                  <th>Index</th>
                  <th>Date Created</th>
                  <th>Status</th>
                </tr>
              </thead>
              <tbody>
                {orders?.map((order) => (
                  <tr key={order.id}>
                    <td>{order.index}</td>
                    <td>{formatDate(order.date_created)}</td>
                    <td>{order.delivery_status}</td>
                    <td>
                      <Link to={`order/${order.id}`}>View</Link>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
            <Link to={"order/"}>View all Orders</Link>
          </div>
        </>
      )}
    </div>
  );
};
// const Activity_Timeline = () => {
//   const recentActivities = [
//     {
//       id: 1,
//       type: "quotation",
//       message: "Quotation submitted for Office Furniture Supply",
//       time: "2 hours ago",
//     },

//     {
//       id: 2,
//       type: "message",
//       message: "Buyer requested clarification on pricing",
//       time: "5 hours ago",
//     },

//     {
//       id: 3,
//       type: "rfq-item",
//       message: "New RFQ posted in IT Equipment category",
//       time: "Yesterday",
//     },

//     {
//       id: 4,
//       type: "award",
//       message: "Quotation shortlisted for Cleaning Services Contract",
//       time: "Yesterday",
//     },

//     {
//       id: 5,
//       type: "upload",
//       message: "Business license uploaded successfully",
//       time: "2 days ago",
//     },
//   ];
//   return (
//     <div className="activity-timeline">
//       <h3>Activity Timeline</h3>
//       <div className="activities-container">
//         <div className="activities">
//           {recentActivities.map((activity) => (
//             <div className="activity-item" key={activity.id}>
//               <div className={`activity-icon ${activity.type}`}></div>

//               <div className="activity-content">
//                 <p>{activity.message}</p>
//                 <span>{activity.time}</span>
//               </div>
//             </div>
//           ))}
//         </div>
//       </div>
//     </div>
//   );
// };
const Overview = ({
  open_RFQs,
  submitted_quotations,
  pending_reviews,
  awarded_quotations,
}) => {
  const supplier_overview_data = {
    open_RFQs,
    submitted_quotations,
    pending_reviews,
    awarded_quotations,
  };

  return <Overview_Cards cards={supplier_overview_data} />;
};
const S_Dashboard = () => {
  const { user } = useAuth();
  const supplier_rfqs = useRfqs();
  const supplier_quotations = useSupplierQuotations();
  const supplier_orders = useSupplierOrders();

  if (
    supplier_orders.isLoading ||
    supplier_quotations.isLoading ||
    supplier_rfqs.isLoading
  )
    return <Loader />;

  const rfqs = supplier_rfqs.data?.results || [];
  const rfqs_count = supplier_rfqs.data?.count || [];

  const quotes = supplier_quotations.data?.results || [];
  const accepted_quotations =
    supplier_quotations.data?.accepted_quotations_count ?? 0;
  return (
    <div>
      <h2>Welcome {user?.username}</h2>
      <Overview
        open_RFQs={rfqs.length}
        pending_reviews={0}
        awarded_quotations={accepted_quotations}
        submitted_quotations={quotes.length}
      />
      <RFQs rfqs={rfqs} count={rfqs_count} />
      {/* <Recent_Quotations quotations={quotes} count={quotes.length} /> */}
      <Recent_Orders orders={supplier_orders} count={supplier_orders} />
      {/* <Activity_Timeline /> */}
    </div>
  );
};

export default S_Dashboard;

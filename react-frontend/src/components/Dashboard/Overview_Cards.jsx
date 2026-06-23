import "./css/overview_cards.css";
import { useAuth } from "../../context/useAuth";

export const Overview_Cards = ({ cards }) => {
  const { user } = useAuth();
  const client_overview_cards = [
    {
      id: 1,
      item: cards.active_requests,
      label: "active requests",
    },
    {
      id: 2,
      item: cards.pending_quotations,
      label: "pending quotations",
    },
    {
      id: 3,
      item: cards.approved_orders,
      label: "approved orders",
    },
    {
      id: 4,
      item: cards.completed_procurements,
      label: "completed procurements",
    },
  ];

  const supplier_overview_cards = [
    {
      id: 1,
      item: cards.open_RFQs,
      label: "open RFQs",
    },
    {
      id: 2,
      item: cards.submitted_quotations,
      label: "submitted quotations",
    },
    {
      id: 3,
      item: cards.pending_reviews,
      label: "pending reviews",
    },
    {
      id: 4,
      item: cards.awarded_quotations,
      label: "awarded quotations",
    },
  ];
  const _cards =
    user?.role === "client" ? client_overview_cards : supplier_overview_cards;
  return (
    <div className="overview-cards">
      {_cards.map((card) => (
        <div key={card.id}>
          <p>{card.label}</p>
          <h2>{card.item}</h2>
        </div>
      ))}
    </div>
  );
};

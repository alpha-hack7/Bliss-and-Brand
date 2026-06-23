import { useParams } from "react-router";
import { formatDate } from "../../../components/general/format";
import { useSingleRfq } from "../../../api/procurement/rfqs";

const Draft_details = () => {
  const { draft_id } = useParams();
  const { data: single } = useSingleRfq(draft_id);
  const draft = single ?? {};
  return (
    <div>
      {draft && (
        <>
          <h2>Draft_details</h2>
          <h4>{draft.index}</h4>

          <p>Deadline: {formatDate(draft.deadline)}</p>
          <p>Location: {draft.location}</p>
          {draft.contact_person && <p>Contact Person:{draft.contact_person}</p>}
          {draft?.items?.length > 0 && (
            <>
              <h3>Items:</h3>
              <table>
                <thead>
                  <tr>
                    <th>id</th>
                    <th>item name</th>
                    <th>quantity</th>
                    <th>Description</th>
                  </tr>
                </thead>
                {draft.items.map((item) => (
                  <tr key={item.id}>
                    <td>{item.id}</td>
                    <td>{item.item_name}</td>
                    <td>{item.quantity}</td>
                    <td>{item.description}</td>
                  </tr>
                ))}
              </table>
              {draft.requirements.length > 0 && (
                <ul>
                  {draft.requirements.map((req, index) => (
                    <li key={index}>{req}</li>
                  ))}
                </ul>
              )}
              {draft.attachments.length > 0 && (
                <ul>
                  {draft.attachments.map((req, index) => (
                    <li key={index}>File: {req.file}</li>
                  ))}
                </ul>
              )}
            </>
          )}
          <button>Edit</button>
        </>
      )}
    </div>
  );
};

export default Draft_details;

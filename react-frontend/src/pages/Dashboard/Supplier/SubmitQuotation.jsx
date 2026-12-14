import { Dialog, DialogPanel, DialogTitle } from "@headlessui/react";
import { useMemo, useState } from "react";
import { FiTrash2 } from "react-icons/fi";
import { useNavigate, useParams } from "react-router-dom";
import { toast } from "react-toastify";
import { submit_quotation } from "../../../api/procurement/quotations";
import { useSingleRfq } from "../../../api/procurement/rfqs";
import Loader from "../../../components/general/loader.jsx";
import { formatDate } from "../../../utils/format.js";
import "./css/submit_quotation.css";

const SubmitQuotation = () => {
  const [open, setOpen] = useState(false);
  const navigate = useNavigate();
  const { fileid } = useParams();

  const { data: rfq, isLoading, error } = useSingleRfq(fileid);

  const [loading, setLoading] = useState(false);
  const [files, setFiles] = useState([]);
  const [payment_term, setPaymentTerm] = useState("");
  const [form_data, setFormData] = useState({
    valid_until: "",
    delivery_time_days: 1,
    payment_terms: [],
    notes: "",
    vat_percentage: 16.0,
  });

  // ----------------------------
  // QUANTITY STATE (editable only)
  // ----------------------------
  const [quantities, setQuantities] = useState({});
  const [unitPrice, setUnitPrice] = useState({});

  // ----------------------------
  // DERIVED ITEMS (NO STATE)
  // ----------------------------
  const items = useMemo(() => {
    return (
      rfq?.items?.map((item) => ({
        rfq_item: item.id,
        item_name: item.item_name,
        requested_qty: item.quantity,
      })) || []
    );
  }, [rfq]);

  // ----------------------------
  // HANDLERS
  // ----------------------------
  const closeDialog = () => {
    navigate("/dashboard/supplier/");
    setOpen(false);
  };
  const handleChange = (e) => {
    setFormData((prev) => ({
      ...prev,
      [e.target.name]: e.target.value,
    }));
  };
  const handleFileChange = (e) => {
    setFiles((prev) => [...prev, ...Array.from(e.target.files)]);
  };
  const removeFile = (index) => {
    setFiles(files.filter((_, i) => i !== index));
  };
  const addPaymentTerm = () => {
    if (!payment_term.trim()) return;

    setFormData((prev) => ({
      ...prev,
      payment_terms: [...prev.payment_terms, payment_term],
    }));

    setPaymentTerm("");
  };
  const removePaymentTerm = (indexToRemove) => {
    setFormData((prev) => ({
      ...prev,
      payment_terms: prev.payment_terms.filter((_, i) => i !== indexToRemove),
    }));
  };
  const handleReset = () => {
    setFormData({
      valid_until: "",
      delivery_time_days: 0,
      payment_terms: [],
      notes: "",
      vat_percentage: 0.0,
    });
    setFiles([]);
    setQuantities([]);
    setUnitPrice([]);
  };
  // ----------------------------
  // SUBMIT
  // ----------------------------
  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    try {
      if (
        !form_data.valid_until ||
        !form_data.delivery_time_days ||
        !form_data.vat_percentage
      ) {
        toast.error("Please fill in all required fields...");
        setLoading(false);
        return;
      }

      const form = new FormData();

      const payload = {
        ...form_data,
        status: "submitted",
        title: rfq.title,
        rfq: rfq.id,
        items: rfq.items.map((item) => ({
          rfq_item: item.id,
          quantity: quantities[item.id] ?? item.quantity,
          unit_price: unitPrice[item.id] ?? 0,
        })),
      };
      console.log(payload);
      files.forEach((file) => {
        form.append("files", file);
      });
      await submit_quotation(form, payload, fileid);
      setOpen(true);
    } catch (error) {
      toast.error(error || "Could not submit quotation");
    }
    setLoading(false);
  };

  if (isLoading) return <Loader />;
  if (error) {
    navigate(-1);
    return null;
  }

  return (
    <div className="submit-quotation">
      <h3>Submit Quotation Page</h3>
      <div className="rfq-info">
        <p>
          <em>Deadline:</em> {formatDate(rfq?.deadline)}
        </p>
        <p id={rfq?.status}>
          <em>Status:</em> <span>{rfq?.status}</span>
        </p>
      </div>

      <form onSubmit={handleSubmit}>
        {/* TITLE */}
        <label>
          Title:{" "}
          <input
            type="text"
            name="title"
            value={rfq?.title}
            disabled
            id="item_-title"
          />
        </label>

        {/* ITEMS */}
        {items.map((item) => (
          <div className="row" key={item.rfq_item}>
            <select disabled>
              <option>{item.item_name}</option>
            </select>
            <div className="row-info">
              <label>
                Quantity Requested: {item.requested_qty}
                <input
                  type="number"
                  min="1"
                  max={item.requested_qty}
                  value={quantities[item.rfq_item] ?? item.requested_qty}
                  onChange={(e) => {
                    setQuantities((prev) => ({
                      ...prev,
                      [item.rfq_item]: e.target.value,
                    }));
                  }}
                />
              </label>
              <label htmlFor="unit-price">
                Unit Price:
                <input
                  type="number"
                  value={unitPrice[item.rfq_item]}
                  id="unit-price"
                  defaultValue={0}
                  onChange={(e) => {
                    setUnitPrice((prev) => ({
                      ...prev,
                      [item.rfq_item]: parseFloat(e.target.value),
                    }));
                  }}
                />
              </label>
            </div>
          </div>
        ))}

        {/* VALID UNTIL */}
        <div>
          <label>
            Valid Until:{" "}
            <input
              type="date"
              name="valid_until"
              value={form_data.valid_until}
              onChange={handleChange}
            />
          </label>
        </div>

        {/* DELIVERY TIME */}
        <div className="delivery-time">
          <label>Delivery Time: </label>
          <div>
            <input
              type="number"
              name="delivery_time_days"
              placeholder="delivery time in days"
              value={form_data.delivery_time_days}
              onChange={handleChange}
            />
            <span>Days</span>
          </div>
        </div>

        {/* VAT */}
        <label>
          VAT %{" "}
          <input
            type="number"
            name="vat_percentage"
            value={form_data.vat_percentage}
            onChange={handleChange}
          />
        </label>

        {/* PAYMENT TERMS */}
        <div className="payment-term">
          <div>
            <label htmlFor="payment-terms">Payment Terms:</label>
            <input
              id="payment-terms"
              value={payment_term}
              placeholder="e.g. 50% upfront, 50% on delivery"
              onChange={(e) => setPaymentTerm(e.target.value)}
            />
          </div>
          <button type="button" onClick={addPaymentTerm}>
            Add
          </button>

          <ul>
            {form_data.payment_terms.map((term, i) => (
              <li key={i}>
                {term} <FiTrash2 onClick={() => removePaymentTerm(i)} />
              </li>
            ))}
          </ul>
        </div>

        {/* FILES */}
        <div>
          <label htmlFor="files">Supporting files:</label>
          <input id="files" type="file" multiple onChange={handleFileChange} />

          <ul>
            {files.map((file, i) => (
              <li key={i}>
                {file.name}
                <FiTrash2 onClick={() => removeFile(i)} />
              </li>
            ))}
          </ul>
        </div>

        {/* BUTTONS */}
        <div className="buttons">
          <button type="reset" onClick={handleReset}>
            Reset
          </button>
          <button type="submit">Submit</button>
        </div>
      </form>

      <Dialog open={open} onClose={() => setOpen(false)}>
        <div className="dialog-overlay"></div>
        <div className="modal-content">
          <DialogPanel className="panel">
            <DialogTitle>Quotation Submitted</DialogTitle>
            <p>Quotation Submitted Successfully!</p>
            <button type="button" onClick={closeDialog}>
              Ok
            </button>
          </DialogPanel>
        </div>
      </Dialog>
      {loading && <Loader />}
    </div>
  );
};

export default SubmitQuotation;

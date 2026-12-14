import { useState } from "react";
import { FiTrash2 } from "react-icons/fi";
import { useNavigate } from "react-router";
import { toast } from "react-toastify";
import {
  create_rfq,
  upload_rfq_attachments,
} from "../../../api/procurement/rfqs";
import Loader from "../../../components/general/loader";
import "./css/create-rfq.css";

const Create_RFQ = () => {
  const navigate = useNavigate();
  const [loading, setLoading] = useState(false);
  const [requirement, setRequirement] = useState("");
  const [attachments, setAttachments] = useState([]);
  const [items_list, setItemsList] = useState([]);
  const [items, setItems] = useState({
    item_name: "",
    quantity: "",
    description: "",
  });
  const [form_data, setFormData] = useState({
    title: "",
    category: "",
    location: "",
    deadline: "",
    budget_min: "",
    budget_max: "",
    requirements: [],
  });
  const handleChange = (e) => {
    setFormData({
      ...form_data,
      [e.target.name]: e.target.value,
    });
  };
  const handleFileChange = (e) => {
    setAttachments((prev) => [...prev, ...Array.from(e.target.files)]);
  };
  const removeFile = (index) => {
    setAttachments(attachments.filter((value, i) => i !== index));
  };
  const removeRequirement = (indexToRemove) => {
    setFormData((prev) => ({
      ...prev,
      requirements: prev.requirements.filter(
        (value, index) => index !== indexToRemove,
      ),
    }));
  };
  const addRequirement = () => {
    if (!requirement.trim()) return;
    setFormData({
      ...form_data,
      requirements: [...form_data.requirements, requirement],
    });
    setRequirement("");
  };
  const handleReset = () => {
    setFormData({
      title: "",
      category: "",
      organization: "",
      location: "",
      deadline: "",
      budget_min: "",
      budget_max: "",
      requirements: [],
    });
    setAttachments([]);
    setItemsList([]);
  };
  const validateItems = () => {
    return items_list.every(
      (item) => item.item_name.trim() !== "" && item.quantity > 0,
    );
  };
  const handleItemChange = (e) => {
    const { name, value } = e.target;
    setItems((prev) => ({
      ...prev,
      [name]: value,
    }));
  };
  const addItem = () => {
    if (!items.item_name.trim() || !items.quantity) {
      toast.error("Please fill all item fields");
      return;
    }
    setItemsList((prev) => [
      ...prev,
      {
        item_name: items.item_name,
        description: items.description,
        quantity: items.quantity,
      },
    ]);
    setItems({ description: "", item_name: "", quantity: "" });
  };
  const removeItem = (indexToRemove) => {
    setItemsList((prev) =>
      prev.filter((value, index) => index !== indexToRemove),
    );
  };
  const requestSentSuccess = () => {
    navigate(-1);
    if (form_data.status === "open") {
      toast.success("Request for Quotation sent successfully!", {
        position: "top-right",
        autoClose: 5000,
      });
    } else if (form_data.status === "draft") {
      toast.success("Request for Quotation added to drafts!", {
        position: "top-right",
        autoClose: 5000,
      });
    }
  };
  const handleSubmit = async (e, status) => {
    e.preventDefault();
    const payload = {
      ...form_data,
      status,
    };
    if (!validateItems()) {
      toast.error("Please fill all items correctly");
      return;
    }
    if (!form_data.title || !form_data.deadline) {
      toast.error("Please fill in all required fields...", {
        position: "top-right",
        autoClose: 2000,
      });
      return;
    }

    setLoading(true);

    try {
      const rfq = await create_rfq({
        ...payload,
        items: items_list.map((item) => ({
          ...item,
          quantity: Number(item.quantity),
        })),
      });
      const data = new FormData();

      attachments.forEach((file) => {
        data.append("attachments", file);
      });
      data.append("rfq_id", rfq.id);
      await upload_rfq_attachments(data);
      requestSentSuccess();
    } catch (error) {
      console.log(error);
      toast.error("Something went wrong!", {
        position: "top-right",
        autoClose: 3000,
      });
    } finally {
      setLoading(false);
      handleReset();
    }
  };

  return (
    <div className="create-rfq">
      <h1>Create RFQ</h1>
      <form onSubmit={handleSubmit}>
        <div className="request-info">
          <input
            type="text"
            name="title"
            placeholder="e.g., Supply for 20 Office chairs"
            onChange={handleChange}
            value={form_data.title}
          />

          <input
            type="text"
            name="location"
            placeholder="Location"
            onChange={handleChange}
            value={form_data.location}
          />

          <input
            type="text"
            name="category"
            placeholder="Category"
            onChange={handleChange}
            value={form_data.category}
          />
          <div className="items">
            <h3>Items:</h3>

            <div className="item">
              <label htmlFor="item-name">Item name:</label>
              <input
                type="text"
                name="item_name"
                id="item-name"
                onChange={handleItemChange}
                value={items.item_name}
              />
              <label htmlFor="quantity">Quantity:</label>
              <input
                type="text"
                name="quantity"
                onChange={handleItemChange}
                id="quantity"
                value={items.quantity}
              />
              <label htmlFor="description">Specifications:</label>
              <textarea
                name="description"
                id="description"
                cols="30"
                rows="10"
                onChange={handleItemChange}
                value={items.description}
              ></textarea>
            </div>
            <button type="button" className="add-item" onClick={addItem}>
              Add Item
            </button>
            <ul className="requirements-container">
              {items_list.map((item, index) => (
                <li key={index}>
                  <p>
                    {item.quantity} {item.item_name}
                  </p>
                  <FiTrash2 onClick={() => removeItem(index)} />
                </li>
              ))}
            </ul>
          </div>
          <input
            placeholder="item requirements"
            name="requirements"
            onChange={(e) => setRequirement(e.target.value)}
            value={requirement}
          />
          <button
            type="button"
            className="add-requirement"
            onClick={addRequirement}
          >
            Add requirement
          </button>
          <ul className="requirements-container">
            {form_data.requirements.map((req, index) => (
              <li key={index}>
                <p>{req}</p>
                <FiTrash2 onClick={() => removeRequirement(index)} />
              </li>
            ))}
          </ul>
        </div>
        <input type="file" multiple onChange={handleFileChange} id="files" />
        <ul className="request-files-container">
          {attachments.map((file, index) => (
            <li key={index}>
              <p>{file.name}</p>
              <FiTrash2 onClick={() => removeFile(index)} />
            </li>
          ))}
        </ul>
        <label htmlFor="deadline">
          Deadline
          <input
            type="datetime-local"
            name="deadline"
            onChange={handleChange}
            value={form_data.deadline}
          />
        </label>
        <section className="budget-range">
          Budget range
          <div>
            <label htmlFor="min">
              Min
              <input
                type="text"
                name="budget_min"
                id="min"
                onChange={handleChange}
                value={form_data.budget_min}
              />
            </label>
            <label htmlFor="max">
              Max
              <input
                type="text"
                name="budget_max"
                id="max"
                onChange={handleChange}
                value={form_data.budget_max}
              />
            </label>
          </div>
        </section>
        <div className="buttons">
          <button type="submit" onClick={(e) => handleSubmit(e, "draft")}>
            Save Draft
          </button>
          <button type="submit" onClick={(e) => handleSubmit(e, "open")}>
            Publish RFQ
          </button>
        </div>
      </form>
      {loading && <Loader />}
    </div>
  );
};

export default Create_RFQ;

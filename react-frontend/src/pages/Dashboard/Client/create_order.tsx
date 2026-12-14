import { Dialog, DialogPanel, DialogTitle } from "@headlessui/react";
import { useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import { toast } from "react-toastify";
import { useCreateOrder } from "../../../api/procurement/orders";
import { useSingleQuotation } from "../../../api/procurement/quotations";
import Loader from "../../../components/general/loader";
import "./css/createorder.css";

const CreateOrder = () => {
  const createOrder = useCreateOrder();
  const [form_data, setFormData] = useState({
    delivery_address: "",
    contact_person: "",
    contact_phone: "",
    delivery_instructions: "",
    order_notes: "",
  });
  const [open, setOpen] = useState(false);
  const navigate = useNavigate();
  const [Load, setLoad] = useState(false);
  const { fileid } = useParams();
  const { data: quotation, isLoading } = useSingleQuotation(fileid);
  if (isLoading) return <Loader />;

  const handleReset = () => {
    setFormData({
      delivery_address: "",
      contact_person: "",
      contact_phone: "",
      delivery_instructions: "",
      order_notes: "",
    });
  };
  const handleChange = (e) => {
    setFormData((prev) => ({
      ...prev,
      [e.target.name]: e.target.value,
    }));
  };
  const orderSentSuccess = () => {
    navigate("/dashboard/client");
    setOpen(false);
  };
  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoad(true);
    const phone = form_data.contact_phone.trim();
    const delivery_address = form_data.delivery_address.trim();
    if (!phone || !delivery_address) {
      toast.error("Contact Phone and Delivery Address are required");
      setLoad(false);
      return;
    }
    if (phone.length !== 10) {
      toast.error("Incorrect Phone Number");
      setLoad(false);
      return;
    }
    try {
      await createOrder.mutateAsync({
        payload: {
          ...form_data,
          rfq_index: quotation.rfq_index,
          quotation_index: quotation.index,
          supplier: quotation.supplier_name,
        },
        id: fileid,
      });
      setOpen(true);
      handleReset();
    } catch (error) {
      toast.error(error?.response?.data?.detail || "Failed to create order");
    } finally {
      setLoad(false);
    }
  };
  return (
    <>
      {Load ? (
        <Loader />
      ) : (
        <div className="create-order">
          <h2>Create Order</h2>
          <p>
            Review the selected quotation and create an order to initiate
            procurement and fulfillment.
          </p>
          <form onSubmit={handleSubmit}>
            <h2>Order Form</h2>
            <div>
              <label htmlFor="">Related RFQ (index)</label>
              <input type="text" value={quotation?.rfq_index} readOnly />
            </div>
            <div>
              <label htmlFor="">Selected Quotation</label>
              <input type="text" value={quotation?.index} readOnly />
            </div>
            <div>
              <label htmlFor="">Supplier</label>
              <input type="text" value={quotation?.supplier_name} readOnly />
            </div>
            <div>
              <label htmlFor="">Delivery Location</label>
              <input
                type="text"
                name="delivery_address"
                onChange={handleChange}
                value={form_data.delivery_address}
              />
            </div>
            <div>
              <label htmlFor="">Contact Person</label>
              <input
                type="text"
                onChange={handleChange}
                value={form_data.contact_person}
                name="contact_person"
              />
            </div>
            <div>
              <label htmlFor="">Contact Phone</label>
              <input
                type="text"
                onChange={handleChange}
                value={form_data.contact_phone}
                name="contact_phone"
              />
            </div>
            <div>
              <label htmlFor="">Delivery Instructions (optional)</label>
              <textarea
                cols="30"
                rows="10"
                onChange={handleChange}
                value={form_data.delivery_instructions}
                name="delivery_instructions"
              ></textarea>
            </div>
            {quotation?.items.length > 0 && (
              <div>
                <h3>Order Items:</h3>
                <table>
                  <thead>
                    <tr>
                      <th>Item Name</th>
                      <th>Quantity</th>
                      <th>Unit Price</th>
                      <th>Total Price</th>
                    </tr>
                  </thead>
                  <tbody>
                    {quotation?.items.map((item) => (
                      <tr key={item.rfq_item}>
                        <td>{item.item_name} </td>
                        <td>{item.quantity}</td>
                        <td>{item.unit_price}</td>
                        <td>{item.total_price}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            )}
            <div>
              <label htmlFor="">Subtotal</label>
              <input
                type="text"
                value={`KES ${quotation?.subtotal}`}
                readOnly
              />
            </div>
            <div>
              <label htmlFor="">VAT</label>
              <input
                type="text"
                value={`KES ${quotation?.vat_amount}`}
                readOnly
              />
            </div>
            <div>
              <label htmlFor="">Total Amount</label>
              <input
                type="text"
                value={`KES ${quotation?.total_amount}`}
                readOnly
              />
            </div>
            <div>
              <label htmlFor="">Order Notes:</label>
              <textarea
                cols="30"
                rows="10"
                value={form_data.order_notes}
                name="order_notes"
                onChange={handleChange}
              ></textarea>
            </div>
            <div className="buttons">
              <button type="submit">Create Order</button>
              <button type="button" onClick={() => navigate(-1)}>
                Cancel
              </button>
            </div>
          </form>
        </div>
      )}
      <Dialog open={open} onClose={() => setOpen(false)}>
        <div className="dialog-overlay"></div>
        <div className="modal-content">
          <DialogPanel className="panel">
            <DialogTitle>Order Sent</DialogTitle>
            <p>Order Sent Successfully!</p>
            <button type="button" onClick={orderSentSuccess}>
              Ok
            </button>
          </DialogPanel>
        </div>
      </Dialog>
    </>
  );
};

export default CreateOrder;

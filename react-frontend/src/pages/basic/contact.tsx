import { useState } from "react";
import { toast } from "react-toastify";
import { contact_form_message } from "../../api/contact";
import Navbar from "../../components/general/Navbar";
import "./css/contact.css";

const Contact = () => {
  const [loading, setLoading] = useState(false);
  const [form_data, setFormData] = useState({
    name: "",
    email: "",
    message: "",
  });
  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>,
  ) => {
    setFormData({ ...form_data, [e.target.name]: e.target.value });
  };
  const validateForm = () => {
    const { name, email, message } = form_data;
    if (!name || !email || !message) {
      alert("Please fill in all required fields.");
      return false;
    }
    return true;
  };
  const handleSubmit = async (e: React.SubmitEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (!validateForm()) return;
    setLoading(true);
    try {
      const response = await contact_form_message(form_data);
      toast.success(response.message || "Message sent successfully!");
    } catch (error: unknown) {
      if (error instanceof Error) {
        toast.error(
          error.message || "Error submitting contact form. Please try again.",
        );
      } else {
        toast.error("An unknown error occurred");
      }
    } finally {
      setLoading(false);
      setFormData({ name: "", email: "", message: "" });
    }
  };

  return (
    <section className="contact">
      <Navbar />
      <div className="contact-flex">
        <h1>Contact Us</h1>
        <p>
          We'd love to hear from you! Whether you have questions, feedback, or
          need support, our team is here to help.
        </p>
        <h2>Get in Touch</h2>

        <p>
          Email: <i>blissandbrand@gmail.com</i>
        </p>
        <p>
          Phone: <i>+2547 2413 0580</i>
        </p>
        <h2>Support & Inquiries</h2>
        <ul className="support-inquiries">
          <li>
            Clients: Need help with RFQs, quotations, orders, invoices, or your
            account? Our team is here to ensure a seamless procurement
            experience.
          </li>
          <li>
            Suppliers: Have questions about supplier profiles, quotations, or
            communication with clients? We're ready to assist.
          </li>
          <li>
            General inquiries: For feedback, partnerships, or any other
            questions, don't hesitate to get in touch.
          </li>
        </ul>
        <p></p>
        <p>
          Our team is dedicated to delivering prompt and reliable support to
          ensure a seamless procurement experience.
        </p>
        <div>
          <h2>Message us:</h2>
          <p>
            Fill out the form below, and we'll get back to you as soon as
            possible
          </p>
          <form onSubmit={handleSubmit} className="contact-form">
            <input
              type="text"
              id="name"
              name="name"
              placeholder="Name"
              value={form_data.name}
              onChange={handleChange}
            />
            <input
              type="email"
              id="email"
              name="email"
              placeholder="Email"
              value={form_data.email}
              onChange={handleChange}
            />

            <div>
              <label htmlFor="message">Message</label>
              <textarea
                id="message"
                cols={30}
                rows={10}
                name="message"
                value={form_data.message}
                onChange={handleChange}
                placeholder="Type your message here..."
              ></textarea>
            </div>
            <button type="submit" disabled={loading}>
              {loading ? "Submitting..." : "Submit"}
            </button>
          </form>
        </div>
      </div>
    </section>
  );
};

export default Contact;
